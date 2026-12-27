import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

import { BYTES_PER_MEBIBYTE } from '../helpers/byte-units.js';

const ALGORITHM = 'scrypt';
const SCRYPT_COST_EXPONENT = 15;
const SCRYPT_COST = 2 ** SCRYPT_COST_EXPONENT;
const SCRYPT_BLOCK_SIZE = 8;
const SCRYPT_PARALLELIZATION = 3;
const SCRYPT_MAX_MEMORY_MEBIBYTES = 64;
const SCRYPT_MAX_MEMORY = SCRYPT_MAX_MEMORY_MEBIBYTES * BYTES_PER_MEBIBYTE;
const SCRYPT_MEMORY_PER_UNIT = 128;
const SCRYPT_EXTRA_BLOCKS = 2;
const SALT_BYTES = 16;
const KEY_BYTES = 64;
const MAX_UINT32 = 4_294_967_295;
const HMAC_SHA256_BYTES = 32;
const SCRYPT_MAX_PARALLELIZATION_UNITS = MAX_UINT32 * HMAC_SHA256_BYTES;
const FIELD_SEPARATOR = '$';
const FIELD_COUNT = 6;
const HEX = 'hex';

const derive = promisify(scrypt);

const toPositiveInteger = value => {
  const parsed = Number(value);

  return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
};

const fitsInLimits = (cost, blockSize, parallelization) =>
  Number.isInteger(Math.log2(cost)) &&
  SCRYPT_MEMORY_PER_UNIT *
    blockSize *
    (cost + parallelization + SCRYPT_EXTRA_BLOCKS) <=
    SCRYPT_MAX_MEMORY &&
  SCRYPT_MEMORY_PER_UNIT * blockSize * parallelization <=
    SCRYPT_MAX_PARALLELIZATION_UNITS;

const hash = async password => {
  if (typeof password !== 'string') {
    throw new TypeError('The password to hash must be a string');
  }

  const salt = randomBytes(SALT_BYTES);
  const key = await derive(password, salt, KEY_BYTES, {
    N: SCRYPT_COST,
    r: SCRYPT_BLOCK_SIZE,
    p: SCRYPT_PARALLELIZATION,
    maxmem: SCRYPT_MAX_MEMORY,
  });

  return [
    ALGORITHM,
    SCRYPT_COST,
    SCRYPT_BLOCK_SIZE,
    SCRYPT_PARALLELIZATION,
    salt.toString(HEX),
    key.toString(HEX),
  ].join(FIELD_SEPARATOR);
};

const verify = async (password, stored) => {
  if (typeof password !== 'string' || typeof stored !== 'string') {
    return false;
  }

  const parts = stored.split(FIELD_SEPARATOR);
  const [
    algorithm,
    costText,
    blockSizeText,
    parallelizationText,
    saltHex,
    keyHex,
  ] = parts;

  if (parts.length !== FIELD_COUNT || algorithm !== ALGORITHM) {
    return false;
  }

  const cost = toPositiveInteger(costText);
  const blockSize = toPositiveInteger(blockSizeText);
  const parallelization = toPositiveInteger(parallelizationText);
  const expected = Buffer.from(keyHex, HEX);

  if (
    !cost ||
    !blockSize ||
    !parallelization ||
    !fitsInLimits(cost, blockSize, parallelization) ||
    expected.length !== KEY_BYTES
  ) {
    return false;
  }

  const actual = await derive(password, Buffer.from(saltHex, HEX), KEY_BYTES, {
    N: cost,
    r: blockSize,
    p: parallelization,
    maxmem: SCRYPT_MAX_MEMORY,
  });

  return timingSafeEqual(actual, expected);
};

export { hash, verify };
