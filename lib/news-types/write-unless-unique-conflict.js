import 'server-only';

import { db } from '@/lib/db';
import { ErrorCode } from '@/lib/errors/error-code';
import { createFailure } from '@/lib/errors/result';
import { refuseTakenTypeNames } from '@/lib/news-types/refuse-taken-type-names';

const UNIQUE_VIOLATION_CODE = 'P2002';
const MAX_WRITE_ATTEMPTS = 3;

const isUniqueViolation = err => err?.code === UNIQUE_VIOLATION_CODE;

const writeUnlessUniqueConflict = async (write, typeNames, attempt = 1) => {
  try {
    return await write();
  } catch (err) {
    if (!isUniqueViolation(err)) {
      throw err;
    }

    const refusal = await refuseTakenTypeNames(db, typeNames);

    if (refusal) {
      return refusal;
    }

    if (attempt < MAX_WRITE_ATTEMPTS) {
      return writeUnlessUniqueConflict(write, typeNames, attempt + 1);
    }

    return createFailure(ErrorCode.CONFLICT);
  }
};

export { writeUnlessUniqueConflict };
