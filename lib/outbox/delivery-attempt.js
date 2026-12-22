import 'server-only';

import { db } from '@/lib/db';
import { addMinutes } from '@/lib/helpers/add-minutes';
import { DeliveryStatus } from '@/prisma/generated/enums';

const MAX_ATTEMPTS = 8;
const ABANDONED_AFTER_MINUTES = 10;

const DeliveryOutcome = {
  SENT: 'sent',
  FAILED: 'failed',
  SKIPPED: 'skipped',
};

const RESERVABLE_STATUSES = [DeliveryStatus.PENDING, DeliveryStatus.FAILED];

const LEAD_CONTENT_SELECT = {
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
  createdAt: true,
};

const findLead = ({ columns }, id) =>
  db.lead.findUnique({
    where: { id },
    select: {
      ...LEAD_CONTENT_SELECT,
      [columns.status]: true,
      [columns.attempts]: true,
    },
  });

const toAbandonedFilter = (columns, now) => ({
  [columns.status]: DeliveryStatus.SENDING,
  [columns.attemptedAt]: { lt: addMinutes(now, -ABANDONED_AFTER_MINUTES) },
});

const toDueFilter = (columns, { now, pendingBefore }) => ({
  [columns.attempts]: { lt: MAX_ATTEMPTS },
  OR: [
    { [columns.status]: DeliveryStatus.FAILED },
    {
      [columns.status]: DeliveryStatus.PENDING,
      createdAt: { lt: pendingBefore },
    },
    toAbandonedFilter(columns, now),
  ],
});

const canAttempt = ({ columns }, lead, expectedAttempts) =>
  Boolean(lead) &&
  lead[columns.status] !== DeliveryStatus.SENT &&
  lead[columns.attempts] === expectedAttempts &&
  expectedAttempts < MAX_ATTEMPTS;

const reserveAttempt = async ({ columns }, lead, attemptedAt) => {
  const { count } = await db.lead.updateMany({
    where: {
      id: lead.id,
      [columns.attempts]: lead[columns.attempts],
      OR: [
        { [columns.status]: { in: RESERVABLE_STATUSES } },
        toAbandonedFilter(columns, attemptedAt),
      ],
    },
    data: {
      [columns.status]: DeliveryStatus.SENDING,
      [columns.attempts]: { increment: 1 },
      [columns.attemptedAt]: attemptedAt,
    },
  });

  return count === 1;
};

const startAttempt = async (channel, lead) => {
  const { columns, log, logEntries } = channel;

  if (!(await reserveAttempt(channel, lead, new Date()))) {
    return false;
  }

  if (lead[columns.status] === DeliveryStatus.SENDING) {
    log.warn(
      { event: logEntries.reclaimed.event, leadId: lead.id },
      logEntries.reclaimed.message
    );
  }

  return true;
};

const toLastError = ({ isSent, code, status, attemptId }) =>
  isSent ? null : JSON.stringify({ code, status, attemptId });

const storeResult = async ({ columns, log, logEntries }, lead, result) => {
  try {
    const { count } = await db.lead.updateMany({
      where: {
        id: lead.id,
        [columns.status]: DeliveryStatus.SENDING,
        [columns.attempts]: lead[columns.attempts] + 1,
      },
      data: {
        [columns.status]: result.isSent
          ? DeliveryStatus.SENT
          : DeliveryStatus.FAILED,
        [columns.lastError]: toLastError(result),
      },
    });

    return count;
  } catch (err) {
    log.error(
      {
        event: logEntries.stateFailed.event,
        leadId: lead.id,
        attemptId: result.attemptId,
        err,
      },
      logEntries.stateFailed.message
    );

    return null;
  }
};

const finishAttempt = async (channel, lead, result) => {
  const { log, logEntries } = channel;
  const fields = { leadId: lead.id, attemptId: result.attemptId };
  const count = await storeResult(channel, lead, result);

  if (count === null) {
    return DeliveryOutcome.FAILED;
  }

  if (count === 0) {
    log.warn(
      { event: logEntries.discarded.event, ...fields },
      logEntries.discarded.message
    );

    return DeliveryOutcome.SKIPPED;
  }

  if (result.isSent) {
    log.info(
      { event: logEntries.delivered.event, ...fields },
      logEntries.delivered.message
    );

    return DeliveryOutcome.SENT;
  }

  log.warn(
    {
      event: logEntries.failed.event,
      ...fields,
      code: result.code,
      statusCode: result.status,
    },
    logEntries.failed.message
  );

  return DeliveryOutcome.FAILED;
};

export {
  canAttempt,
  DeliveryOutcome,
  findLead,
  finishAttempt,
  startAttempt,
  toDueFilter,
};
