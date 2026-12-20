import 'server-only';

import { readConfig } from '@/lib/crm/config';
import { createLead, REQUEST_TIMEOUT_SECONDS } from '@/lib/crm/create-lead';
import { toLeadPayload } from '@/lib/crm/lead-payload';
import { db } from '@/lib/db';
import { addMinutes } from '@/lib/helpers/add-minutes';
import { LogEvent } from '@/lib/logging/log-event';
import { logger } from '@/lib/logging/logger';
import { DeliveryStatus } from '@/prisma/generated/enums';

const MAX_ATTEMPTS = 8;
const ABANDONED_AFTER_MINUTES = 10;
const FINISH_MARGIN_SECONDS = 10;
const ATTEMPT_TIME_RESERVE_SECONDS =
  REQUEST_TIMEOUT_SECONDS + FINISH_MARGIN_SECONDS;

const DeliveryOutcome = {
  SENT: 'sent',
  FAILED: 'failed',
  SKIPPED: 'skipped',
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

const toReservableFilter = (expectedAttempts, attemptedAt) => ({
  crmAttempts: expectedAttempts,
  OR: [
    { crmStatus: { in: [DeliveryStatus.PENDING, DeliveryStatus.FAILED] } },
    {
      crmStatus: DeliveryStatus.SENDING,
      crmAttemptedAt: { lt: addMinutes(attemptedAt, -ABANDONED_AFTER_MINUTES) },
    },
  ],
});

const reserveAttempt = async (lead, attemptedAt) => {
  const { count } = await db.lead.updateMany({
    where: {
      id: lead.id,
      ...toReservableFilter(lead.crmAttempts, attemptedAt),
    },
    data: {
      crmStatus: DeliveryStatus.SENDING,
      crmAttempts: { increment: 1 },
      crmAttemptedAt: attemptedAt,
    },
  });

  return count === 1;
};

const toLastError = ({ isSent, code, status, attemptId }) =>
  isSent ? null : JSON.stringify({ code, status, attemptId });

const storeResult = async (lead, result, fields) => {
  try {
    const { count } = await db.lead.updateMany({
      where: {
        id: lead.id,
        crmStatus: DeliveryStatus.SENDING,
        crmAttempts: lead.crmAttempts + 1,
      },
      data: {
        crmStatus: result.isSent ? DeliveryStatus.SENT : DeliveryStatus.FAILED,
        crmLastError: toLastError(result),
      },
    });

    return count;
  } catch (err) {
    log.error(
      { event: LogEvent.CRM_DELIVERY_STATE_FAILED, ...fields, err },
      'CRM delivery result not stored'
    );

    return null;
  }
};

const writeResult = async (lead, result) => {
  const fields = { leadId: lead.id, attemptId: result.attemptId };
  const count = await storeResult(lead, result, fields);

  if (count === null) {
    return DeliveryOutcome.FAILED;
  }

  if (count === 0) {
    log.warn(
      { event: LogEvent.CRM_RESULT_DISCARDED, ...fields },
      'stale CRM result not stored'
    );

    return DeliveryOutcome.SKIPPED;
  }

  if (result.isSent) {
    log.info({ event: LogEvent.CRM_DELIVERED, ...fields }, 'lead delivered');

    return DeliveryOutcome.SENT;
  }

  log.warn(
    {
      event: LogEvent.CRM_DELIVERY_FAILED,
      ...fields,
      code: result.code,
      statusCode: result.status,
    },
    'lead not delivered'
  );

  return DeliveryOutcome.FAILED;
};

const findLead = id =>
  db.lead.findUnique({ where: { id }, select: LEAD_SELECT });

const canAttempt = (lead, expectedAttempts) =>
  Boolean(lead) &&
  lead.crmStatus !== DeliveryStatus.SENT &&
  lead.crmAttempts === expectedAttempts &&
  expectedAttempts < MAX_ATTEMPTS;

const deliverToCrm = async ({ leadId, expectedAttempts }) => {
  const config = readConfigOnce();

  if (!config) {
    return DeliveryOutcome.SKIPPED;
  }

  const lead = await findLead(leadId);

  if (!canAttempt(lead, expectedAttempts)) {
    return DeliveryOutcome.SKIPPED;
  }

  const payload = await toLeadPayload(lead, config);

  if (!payload) {
    return DeliveryOutcome.SKIPPED;
  }

  const attemptedAt = new Date();

  if (!(await reserveAttempt(lead, attemptedAt))) {
    return DeliveryOutcome.SKIPPED;
  }

  if (lead.crmStatus === DeliveryStatus.SENDING) {
    log.warn(
      { event: LogEvent.CRM_ATTEMPT_RECLAIMED, leadId },
      'abandoned CRM attempt taken again'
    );
  }

  const result = await createLead({ apiUrl: config.apiUrl, payload });

  return writeResult(lead, result);
};

export {
  ABANDONED_AFTER_MINUTES,
  ATTEMPT_TIME_RESERVE_SECONDS,
  deliverToCrm,
  DeliveryOutcome,
  MAX_ATTEMPTS,
};
