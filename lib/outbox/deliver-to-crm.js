import 'server-only';

import { readConfig } from '@/lib/crm/config';
import { createLead, REQUEST_TIMEOUT_SECONDS } from '@/lib/crm/create-lead';
import { toLeadPayload } from '@/lib/crm/lead-payload';
import { db } from '@/lib/db';
import { LogEvent } from '@/lib/logging/log-event';
import { logger } from '@/lib/logging/logger';
import {
  canAttempt,
  DeliveryOutcome,
  finishAttempt,
  startAttempt,
} from '@/lib/outbox/delivery-attempt';

const FINISH_MARGIN_SECONDS = 10;
const ATTEMPT_TIME_RESERVE_SECONDS =
  REQUEST_TIMEOUT_SECONDS + FINISH_MARGIN_SECONDS;

const CRM_COLUMNS = {
  status: 'crmStatus',
  attempts: 'crmAttempts',
  attemptedAt: 'crmAttemptedAt',
  lastError: 'crmLastError',
};

const LEAD_SELECT = {
  id: true,
  firstName: true,
  lastName: true,
  phone: true,
  callTime: true,
  purpose: true,
  interest: true,
  locale: true,
  pageUrl: true,
  utmSource: true,
  utmMedium: true,
  utmCampaign: true,
  utmTerm: true,
  utmContent: true,
  crmStatus: true,
  crmAttempts: true,
};

const log = logger.child({ module: 'deliver-to-crm' });

const CRM_CHANNEL = {
  columns: CRM_COLUMNS,
  log,
  logEntries: {
    reclaimed: {
      event: LogEvent.CRM_ATTEMPT_RECLAIMED,
      message: 'abandoned CRM attempt taken again',
    },
    stateFailed: {
      event: LogEvent.CRM_DELIVERY_STATE_FAILED,
      message: 'CRM delivery result not stored',
    },
    discarded: {
      event: LogEvent.CRM_RESULT_DISCARDED,
      message: 'stale CRM result not stored',
    },
    delivered: { event: LogEvent.CRM_DELIVERED, message: 'lead delivered' },
    failed: {
      event: LogEvent.CRM_DELIVERY_FAILED,
      message: 'lead not delivered',
    },
  },
};

let hasReportedMissingConfig = false;

const reportMissingConfig = () => {
  if (hasReportedMissingConfig) {
    return;
  }

  hasReportedMissingConfig = true;
  log.warn(
    { event: LogEvent.CRM_NOT_CONFIGURED },
    'CRM delivery is not configured'
  );
};

const readConfigOnce = () => {
  const config = readConfig();

  if (config) {
    hasReportedMissingConfig = false;
  } else {
    reportMissingConfig();
  }

  return config;
};

const findLead = id =>
  db.lead.findUnique({ where: { id }, select: LEAD_SELECT });

const deliverToCrm = async ({ leadId, expectedAttempts }) => {
  const config = readConfigOnce();

  if (!config) {
    return DeliveryOutcome.SKIPPED;
  }

  const lead = await findLead(leadId);

  if (!canAttempt(CRM_CHANNEL, lead, expectedAttempts)) {
    return DeliveryOutcome.SKIPPED;
  }

  const payload = await toLeadPayload(lead, config);

  if (!payload) {
    return DeliveryOutcome.SKIPPED;
  }

  if (!(await startAttempt(CRM_CHANNEL, lead))) {
    return DeliveryOutcome.SKIPPED;
  }

  const result = await createLead({ apiUrl: config.apiUrl, payload });

  return finishAttempt(CRM_CHANNEL, lead, result);
};

export { ATTEMPT_TIME_RESERVE_SECONDS, CRM_COLUMNS, deliverToCrm };
