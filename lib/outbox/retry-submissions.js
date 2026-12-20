import 'server-only';

import { db } from '@/lib/db';
import { addMinutes } from '@/lib/helpers/add-minutes';
import { MILLISECONDS_PER_SECOND } from '@/lib/helpers/time-units';
import { LogEvent } from '@/lib/logging/log-event';
import { logger } from '@/lib/logging/logger';
import {
  ABANDONED_AFTER_MINUTES,
  ATTEMPT_TIME_RESERVE_SECONDS,
  MAX_ATTEMPTS,
} from '@/lib/outbox/deliver-to-crm';
import { sendSubmission } from '@/lib/outbox/send-submission';
import { DeliveryStatus } from '@/prisma/generated/enums';

const BATCH_SIZE = 10;
const PENDING_AFTER_MINUTES = 5;
const RETRY_SAFETY_SECONDS = 60;

const log = logger.child({ module: 'retry-submissions' });

const toDueFilter = now => ({
  crmAttempts: { lt: MAX_ATTEMPTS },
  OR: [
    { crmStatus: DeliveryStatus.FAILED },
    {
      crmStatus: DeliveryStatus.PENDING,
      createdAt: { lt: addMinutes(now, -PENDING_AFTER_MINUTES) },
    },
    {
      crmStatus: DeliveryStatus.SENDING,
      crmAttemptedAt: { lt: addMinutes(now, -ABANDONED_AFTER_MINUTES) },
    },
  ],
});

const findDueLeads = now =>
  db.lead.findMany({
    where: toDueFilter(now),
    orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
    take: BATCH_SIZE,
    select: { id: true, crmAttempts: true },
  });

const hasTimeForAttempt = (startedAt, budgetSeconds) =>
  Date.now() -
    startedAt +
    ATTEMPT_TIME_RESERVE_SECONDS * MILLISECONDS_PER_SECOND <=
  budgetSeconds * MILLISECONDS_PER_SECOND;

const retrySubmissions = async ({ maxDurationSeconds }) => {
  const startedAt = Date.now();
  const budgetSeconds = maxDurationSeconds - RETRY_SAFETY_SECONDS;
  const leads = await findDueLeads(new Date());
  const summary = {
    selected: leads.length,
    sent: 0,
    failed: 0,
    skipped: 0,
    deferred: 0,
  };

  for (const { id, crmAttempts } of leads) {
    if (!hasTimeForAttempt(startedAt, budgetSeconds)) {
      summary.deferred += 1;
      continue;
    }

    const outcome = await sendSubmission({
      leadId: id,
      expectedAttempts: crmAttempts,
    });

    summary[outcome] += 1;
  }

  log.info(
    { event: LogEvent.OUTBOX_RETRY_FINISHED, ...summary },
    'outbox retry finished'
  );

  return summary;
};

export { retrySubmissions };
