import 'server-only';

import { reserveAttempt } from '@/lib/helpers/attempt-window';
import { getClientIp } from '@/lib/helpers/client-ip';
import { toLookupKey } from '@/lib/helpers/lookup-key';
import {
  ACCOUNT_ATTEMPT_LIMIT,
  ADDRESS_ATTEMPT_LIMIT,
  ATTEMPT_WINDOW_MINUTES,
} from '@/lib/validation/auth/login-attempt-policy';

const ONE_ATTEMPT = 1;
const ACCOUNT_KEY_PREFIX = 'account:';
const ADDRESS_KEY_PREFIX = 'address:';

const toAccountKey = email => toLookupKey(`${ACCOUNT_KEY_PREFIX}${email}`);

const toAddressKey = address => toLookupKey(`${ADDRESS_KEY_PREFIX}${address}`);

const reserveLoginAttempt = async email => {
  const address = await getClientIp();
  const attemptKey = toAccountKey(email);
  const [accountCount, addressCount] = await Promise.all([
    reserveAttempt(attemptKey, ATTEMPT_WINDOW_MINUTES),
    reserveAttempt(toAddressKey(address), ATTEMPT_WINDOW_MINUTES),
  ]);

  return {
    attemptKey,
    canAttempt:
      accountCount <= ACCOUNT_ATTEMPT_LIMIT &&
      addressCount <= ADDRESS_ATTEMPT_LIMIT,
  };
};

const releaseLoginAttempt = async (transaction, email) => {
  const address = await getClientIp();

  await transaction.attemptWindow.deleteMany({
    where: { key: toAccountKey(email) },
  });
  await transaction.attemptWindow.updateMany({
    where: { key: toAddressKey(address), count: { gte: ONE_ATTEMPT } },
    data: { count: { decrement: ONE_ATTEMPT } },
  });
};

export { releaseLoginAttempt, reserveLoginAttempt };
