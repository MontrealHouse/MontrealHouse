import 'server-only';

import { db } from '@/lib/db';
import { Prisma } from '@/prisma/generated/client';

const WRITE_CONFLICT_CODE = 'P2034';
const WRITE_CONFLICT_KIND = 'TransactionWriteConflict';
const MAX_TRANSACTION_ATTEMPTS = 3;

const isWriteConflict = err =>
  err?.code === WRITE_CONFLICT_CODE || err?.cause?.kind === WRITE_CONFLICT_KIND;

const runSerializable = async (callback, attempt = 1) => {
  try {
    return await db.$transaction(callback, {
      isolationLevel: Prisma.TransactionIsolationLevel.Serializable,
    });
  } catch (err) {
    if (isWriteConflict(err) && attempt < MAX_TRANSACTION_ATTEMPTS) {
      return runSerializable(callback, attempt + 1);
    }

    throw err;
  }
};

export { runSerializable };
