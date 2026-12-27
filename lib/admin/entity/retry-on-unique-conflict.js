import 'server-only';

import { ErrorCode } from '@/lib/errors/error-code';
import { createFailure } from '@/lib/errors/result';
import { isUniqueViolation } from '@/lib/errors/unique-violation';

const MAX_WRITE_ATTEMPTS = 3;
const FIRST_ATTEMPT = 1;

const noRefusal = async () => null;

const retryOnUniqueConflict = async (
  write,
  { refuse = noRefusal } = {},
  attempt = FIRST_ATTEMPT
) => {
  try {
    return await write();
  } catch (err) {
    if (!isUniqueViolation(err)) {
      throw err;
    }

    const refusal = await refuse();

    if (refusal) {
      return refusal;
    }

    if (attempt < MAX_WRITE_ATTEMPTS) {
      return retryOnUniqueConflict(write, { refuse }, attempt + 1);
    }

    return createFailure(ErrorCode.CONFLICT);
  }
};

export { retryOnUniqueConflict };
