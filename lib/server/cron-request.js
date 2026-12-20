import 'server-only';

import { timingSafeEqual } from 'node:crypto';

import { toLookupKey } from '@/lib/helpers/lookup-key';

const AUTHORIZATION_HEADER = 'authorization';
const BEARER_PREFIX = 'Bearer ';

const toComparable = value => Buffer.from(toLookupKey(value));

const isCronRequest = request => {
  const secret = process.env.CRON_SECRET;

  if (!secret) {
    return false;
  }

  const header = request.headers.get(AUTHORIZATION_HEADER) ?? '';

  return timingSafeEqual(
    toComparable(header),
    toComparable(`${BEARER_PREFIX}${secret}`)
  );
};

export { isCronRequest };
