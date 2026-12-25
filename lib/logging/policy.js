const ALLOWED_FIELDS = new Set([
  'attemptId',
  'code',
  'columns',
  'crm',
  'deferred',
  'deleted',
  'digest',
  'err',
  'event',
  'failed',
  'found',
  'leadId',
  'mail',
  'method',
  'module',
  'operation',
  'path',
  'requestId',
  'routePath',
  'routeType',
  'routerKind',
  'selected',
  'skipped',
  'slug',
  'statusCode',
]);

const REDACTED_KEYS = new Set([
  'authorization',
  'cookie',
  'email',
  'password',
  'phone',
  'token',
]);

const FILTERED_VALUE = '[Filtered]';
const TRUNCATED_OBJECT_VALUE = '[Object]';
const TRUNCATED_ARRAY_VALUE = '[Array]';
const CIRCULAR_VALUE = '[Circular]';
const MAX_DEPTH = 6;

const redactValue = (value, depth, seen) => {
  if (value === null || typeof value !== 'object') {
    return value;
  }

  if (depth > MAX_DEPTH) {
    return Array.isArray(value)
      ? TRUNCATED_ARRAY_VALUE
      : TRUNCATED_OBJECT_VALUE;
  }

  if (seen.has(value)) {
    return CIRCULAR_VALUE;
  }

  seen.add(value);

  const redactChild = item => redactValue(item, depth + 1, seen);

  if (Array.isArray(value)) {
    return value.map(redactChild);
  }

  const result = {};

  for (const [key, item] of Object.entries(value)) {
    result[key] = REDACTED_KEYS.has(key.toLowerCase())
      ? FILTERED_VALUE
      : redactChild(item);
  }

  return result;
};

const redact = fields => redactValue(fields, 0, new WeakSet());

const pickAllowed = given => {
  const fields = {};
  const dropped = [];

  for (const [key, value] of Object.entries(given)) {
    if (ALLOWED_FIELDS.has(key)) {
      fields[key] = value;
    } else {
      dropped.push(key);
    }
  }

  return dropped.length > 0 ? { ...fields, droppedFields: dropped } : fields;
};

export { pickAllowed, redact };
