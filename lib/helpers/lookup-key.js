import { createHash } from 'node:crypto';

const LOOKUP_KEY_ALGORITHM = 'sha256';
const LOOKUP_KEY_ENCODING = 'hex';

const toLookupKey = value =>
  createHash(LOOKUP_KEY_ALGORITHM).update(value).digest(LOOKUP_KEY_ENCODING);

export { toLookupKey };
