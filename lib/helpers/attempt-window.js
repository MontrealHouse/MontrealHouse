import 'server-only';

import { db } from '@/lib/db';
import { addMinutes } from '@/lib/helpers/add-minutes';

const ONE_ATTEMPT = 1;

const reserveAttempt = async (key, windowMinutes) => {
  const now = new Date();
  const resetAt = addMinutes(now, windowMinutes);

  const [row] = await db.$queryRaw`
    INSERT INTO "AttemptWindow" ("key", "count", "resetAt")
    VALUES (${key}, ${ONE_ATTEMPT}, ${resetAt})
    ON CONFLICT ("key") DO UPDATE SET
      "count" = CASE
        WHEN "AttemptWindow"."resetAt" <= ${now} THEN ${ONE_ATTEMPT}
        ELSE "AttemptWindow"."count" + ${ONE_ATTEMPT}
      END,
      "resetAt" = CASE
        WHEN "AttemptWindow"."resetAt" <= ${now} THEN EXCLUDED."resetAt"
        ELSE "AttemptWindow"."resetAt"
      END
    RETURNING "count"
  `;

  return row.count;
};

const deleteExpiredAttemptWindows = (transaction, now) =>
  transaction.attemptWindow.deleteMany({ where: { resetAt: { lte: now } } });

export { deleteExpiredAttemptWindows, reserveAttempt };
