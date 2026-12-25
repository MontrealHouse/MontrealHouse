import 'server-only';

import { db, Prisma } from '@/lib/db';
import { addMinutes } from '@/lib/helpers/add-minutes';
import { MILLISECONDS_PER_SECOND } from '@/lib/helpers/time-units';
import { LogEvent } from '@/lib/logging/log-event';
import { logger } from '@/lib/logging/logger';
import { toDueFilter } from '@/lib/outbox/delivery-attempt';
import { DESTINATIONS, sendToDestination } from '@/lib/outbox/send-submission';

const BATCH_SIZE = 10;
const PENDING_AFTER_MINUTES = 5;
const RETRY_SAFETY_SECONDS = 60;

const log = logger.child({ module: 'retry-submissions' });

const findDueRows = (destination, now) =>
  db.lead.findMany({
    where: toDueFilter(destination.columns, {
      now,
      pendingBefore: addMinutes(now, -PENDING_AFTER_MINUTES),
    }),
    orderBy: [
      { createdAt: Prisma.SortOrder.asc },
      { id: Prisma.SortOrder.asc },
    ],
    take: BATCH_SIZE,
    select: { id: true, createdAt: true, [destination.columns.attempts]: true },
  });

const findDueAttempts = async now => {
  const destinations = DESTINATIONS.filter(destination =>
    destination.isConfigured()
  );
  const rowsByDestination = await Promise.all(
    destinations.map(async destination => {
      const rows = await findDueRows(destination, now);

      return rows.map(row => ({
        leadId: row.id,
        createdAt: row.createdAt,
        destination,
        expectedAttempts: row[destination.columns.attempts],
      }));
    })
  );

  return rowsByDestination.flat();
};

const compareLeads = ([first], [second]) =>
  first.createdAt.getTime() - second.createdAt.getTime() ||
  first.leadId.localeCompare(second.leadId);

const groupByLead = attempts =>
  [...Map.groupBy(attempts, ({ leadId }) => leadId).values()].toSorted(
    compareLeads
  );

const hasTimeForAttempt = ({ startedAt, budgetSeconds, reserveSeconds }) =>
  Date.now() - startedAt + reserveSeconds * MILLISECONDS_PER_SECOND <=
  budgetSeconds * MILLISECONDS_PER_SECOND;

const toCounts = () => ({ sent: 0, failed: 0, skipped: 0, deferred: 0 });

const retrySubmissions = async ({ maxDurationSeconds }) => {
  const startedAt = Date.now();
  const budgetSeconds = maxDurationSeconds - RETRY_SAFETY_SECONDS;
  const leads = groupByLead(await findDueAttempts(new Date()));
  const counts = Object.fromEntries(
    DESTINATIONS.map(({ name }) => [name, toCounts()])
  );

  for (const attempts of leads) {
    for (const { leadId, destination, expectedAttempts } of attempts) {
      const destinationCounts = counts[destination.name];
      const reserveSeconds = destination.attemptReserveSeconds;

      if (!hasTimeForAttempt({ startedAt, budgetSeconds, reserveSeconds })) {
        destinationCounts.deferred += 1;
        continue;
      }

      const outcome = await sendToDestination(destination, {
        leadId,
        expectedAttempts,
      });

      destinationCounts[outcome] += 1;
    }
  }

  const summary = { selected: leads.length, ...counts };

  log.info(
    { event: LogEvent.OUTBOX_RETRY_FINISHED, ...summary },
    'outbox retry finished'
  );

  return summary;
};

export { retrySubmissions };
