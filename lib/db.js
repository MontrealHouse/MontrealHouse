import 'server-only';

import { PrismaPg } from '@prisma/adapter-pg';

import { isProduction, requireEnv } from '@/lib/env';
import { LogEvent } from '@/lib/logging/log-event';
import { logger } from '@/lib/logging/logger';
import { Prisma, PrismaClient } from '@/prisma/generated/client';

const log = logger.child({ module: 'db' });

const createClient = () => {
  const adapter = new PrismaPg({
    connectionString: requireEnv('DATABASE_URL'),
  });
  const client = new PrismaClient({
    adapter,
    log: [
      { level: 'warn', emit: 'event' },
      { level: 'error', emit: 'event' },
    ],
  });

  // Only the operation name is logged: event.message can carry SQL with data.
  // A failed query is `warn` here: Prisma cannot tell an expected refusal
  // (a unique e-mail) from a crash; the wrapper that catches the thrown
  // error decides and logs `error` for a crash.
  client.$on('warn', event =>
    log.warn(
      { event: LogEvent.PRISMA_WARN, operation: event.target },
      'Prisma warning'
    )
  );
  client.$on('error', event =>
    log.warn(
      { event: LogEvent.PRISMA_ERROR, operation: event.target },
      'Prisma error'
    )
  );

  return client;
};

// One client per process outside production: hot reload re-evaluates modules.
const db = globalThis.prismaClient ?? createClient();

if (!isProduction) {
  globalThis.prismaClient = db;
}

export { db, Prisma };
