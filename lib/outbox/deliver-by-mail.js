import 'server-only';

import { LogEvent } from '@/lib/logging/log-event';
import { logger } from '@/lib/logging/logger';
import { readConfig } from '@/lib/mail/config';
import { toLeadMessage } from '@/lib/mail/lead-message';
import { SEND_DEADLINE_SECONDS, sendMail } from '@/lib/mail/send-mail';
import {
  canAttempt,
  DeliveryOutcome,
  findLead,
  finishAttempt,
  startAttempt,
} from '@/lib/outbox/delivery-attempt';

const FINISH_MARGIN_SECONDS = 10;

const MAIL_COLUMNS = {
  status: 'mailStatus',
  attempts: 'mailAttempts',
  attemptedAt: 'mailAttemptedAt',
  lastError: 'mailLastError',
};

const log = logger.child({ module: 'deliver-by-mail' });

const MAIL_CHANNEL = {
  columns: MAIL_COLUMNS,
  log,
  logEntries: {
    reclaimed: {
      event: LogEvent.MAIL_ATTEMPT_RECLAIMED,
      message: 'abandoned mail attempt taken again',
    },
    stateFailed: {
      event: LogEvent.MAIL_DELIVERY_STATE_FAILED,
      message: 'mail delivery result not stored',
    },
    discarded: {
      event: LogEvent.MAIL_RESULT_DISCARDED,
      message: 'stale mail result not stored',
    },
    delivered: { event: LogEvent.MAIL_DELIVERED, message: 'lead mail sent' },
    failed: {
      event: LogEvent.MAIL_DELIVERY_FAILED,
      message: 'lead mail not sent',
    },
  },
};

let hasReportedMissingConfig = false;

const reportMissingConfig = missingSetting => {
  if (hasReportedMissingConfig) {
    return;
  }

  hasReportedMissingConfig = true;
  log.warn(
    { event: LogEvent.MAIL_NOT_CONFIGURED, code: missingSetting },
    'mail delivery is not configured'
  );
};

const readConfigOnce = () => {
  const { config, missingSetting } = readConfig();

  if (config) {
    hasReportedMissingConfig = false;
  } else {
    reportMissingConfig(missingSetting);
  }

  return config;
};

const deliverByMail = async ({ leadId, expectedAttempts }) => {
  const config = readConfigOnce();

  if (!config) {
    return DeliveryOutcome.SKIPPED;
  }

  const lead = await findLead(MAIL_CHANNEL, leadId);

  if (!canAttempt(MAIL_CHANNEL, lead, expectedAttempts)) {
    return DeliveryOutcome.SKIPPED;
  }

  const message = await toLeadMessage(lead, config);

  if (!(await startAttempt(MAIL_CHANNEL, lead))) {
    return DeliveryOutcome.SKIPPED;
  }

  const result = await sendMail(config, message);

  return finishAttempt(MAIL_CHANNEL, lead, result);
};

const mailDestination = {
  name: 'mail',
  columns: MAIL_COLUMNS,
  attemptReserveSeconds: SEND_DEADLINE_SECONDS + FINISH_MARGIN_SECONDS,
  isConfigured: () => readConfig().config !== null,
  deliver: deliverByMail,
  crashLogEntry: {
    event: LogEvent.MAIL_DELIVERY_CRASHED,
    message: 'mail delivery crashed',
  },
};

export { mailDestination };
