import { PrismaPg } from '@prisma/adapter-pg';

import { requireEnv } from '../lib/env.js';
import { PrismaClient } from './generated/client.ts';

const CONNECTION_VARIABLE = 'DATABASE_URL_UNPOOLED';
const ALLOW_REMOTE_FLAG = '--allow-remote';
const LOCAL_DATABASE_HOSTS = new Set(['', 'localhost', '127.0.0.1', '[::1]']);

function readConnectionString() {
  return requireEnv(CONNECTION_VARIABLE);
}

function readHostname(connectionString) {
  try {
    return new URL(connectionString).hostname.toLowerCase();
  } catch {
    throw new Error(
      `${CONNECTION_VARIABLE} is not a connection URL this script can read. Expected a postgresql:// string.`
    );
  }
}

function requireLocalDatabase(connectionString, action) {
  const hostname = readHostname(connectionString);

  if (
    LOCAL_DATABASE_HOSTS.has(hostname) ||
    process.argv.includes(ALLOW_REMOTE_FLAG)
  ) {
    return;
  }

  throw new Error(
    `Refusing to ${action} ${hostname}. Pass ${ALLOW_REMOTE_FLAG} to use a database that is not local.`
  );
}

function createCliClient(connectionString) {
  return new PrismaClient({ adapter: new PrismaPg({ connectionString }) });
}

export {
  createCliClient,
  readConnectionString,
  readHostname,
  requireLocalDatabase,
};
