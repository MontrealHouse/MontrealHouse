import 'server-only';

import { isProduction } from '@/lib/env';
import { getLogContext } from '@/lib/logging/context';
import { pickAllowed, redact } from '@/lib/logging/policy';

const LogLevel = {
  DEBUG: 'debug',
  INFO: 'info',
  WARN: 'warn',
  ERROR: 'error',
};

const LEVEL_WEIGHTS = {
  [LogLevel.DEBUG]: 10,
  [LogLevel.INFO]: 20,
  [LogLevel.WARN]: 30,
  [LogLevel.ERROR]: 40,
};

const LEVEL_CHANNELS = {
  [LogLevel.DEBUG]: 'log',
  [LogLevel.INFO]: 'log',
  [LogLevel.WARN]: 'warn',
  [LogLevel.ERROR]: 'error',
};

const LEVEL_COLUMN_WIDTH = Math.max(
  ...Object.values(LogLevel).map(level => level.length)
);
const MAX_CAUSE_DEPTH = 3;
const MAX_STACK_LINES = 6;
const DATABASE_ERROR_PREFIX = 'PrismaClient';
const STACK_FRAME_PATTERN = /^\s+at /;

const DEFAULT_LEVEL = isProduction ? LogLevel.INFO : LogLevel.DEBUG;
const CONFIGURED_LEVEL = process.env.LOG_LEVEL?.trim().toLowerCase();
const MIN_WEIGHT = Object.hasOwn(LEVEL_WEIGHTS, CONFIGURED_LEVEL)
  ? LEVEL_WEIGHTS[CONFIGURED_LEVEL]
  : LEVEL_WEIGHTS[DEFAULT_LEVEL];

const toStack = stack =>
  stack
    ?.split('\n')
    .filter(line => STACK_FRAME_PATTERN.test(line))
    .slice(0, MAX_STACK_LINES)
    .join('\n');

const isDatabaseError = error => error.name.startsWith(DATABASE_ERROR_PREFIX);

const toErrorFields = (error, depth) => {
  if (!(error instanceof Error)) {
    return { message: String(error) };
  }

  const fields = isDatabaseError(error)
    ? { name: error.name, code: error.code ?? error.errorCode }
    : { name: error.name, message: error.message };

  if (depth === 0) {
    fields.stack = toStack(error.stack);
  }

  if (error.cause !== undefined && depth < MAX_CAUSE_DEPTH) {
    fields.cause = toErrorFields(error.cause, depth + 1);
  }

  return fields;
};

const toClock = time =>
  new Date(time).toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    fractionalSecondDigits: 3,
    hourCycle: 'h23',
  });

const writeDevelopment = (record, channel) => {
  const { time, level, module: scope, msg, ...fields } = record;
  const clock = toClock(time);
  const head = `${clock} ${level.toUpperCase().padEnd(LEVEL_COLUMN_WIDTH)}`;
  const line = [head, scope, msg].filter(Boolean).join(' ');

  if (Object.keys(fields).length === 0) {
    console[channel](line);
    return;
  }

  console[channel](line, fields);
};

const readCall = (data, message) =>
  typeof data === 'string'
    ? { fields: {}, msg: data }
    : { fields: { ...data }, msg: message };

const write = ({ level, bindings, data, message }) => {
  if (LEVEL_WEIGHTS[level] < MIN_WEIGHT) {
    return;
  }

  const { fields, msg } = readCall(data, message);

  if (fields.err !== undefined) {
    fields.err = toErrorFields(fields.err, 0);
  }

  const record = {
    time: new Date().toISOString(),
    level,
    ...redact(pickAllowed({ ...getLogContext(), ...bindings, ...fields })),
    msg,
  };

  const channel = LEVEL_CHANNELS[level];

  if (isProduction) {
    console[channel](JSON.stringify(record));
    return;
  }

  writeDevelopment(record, channel);
};

const createLogger = (bindings = {}) => ({
  debug: (data, message) =>
    write({ level: LogLevel.DEBUG, bindings, data, message }),
  info: (data, message) =>
    write({ level: LogLevel.INFO, bindings, data, message }),
  warn: (data, message) =>
    write({ level: LogLevel.WARN, bindings, data, message }),
  error: (data, message) =>
    write({ level: LogLevel.ERROR, bindings, data, message }),
  child: extra => createLogger({ ...bindings, ...extra }),
});

const logger = createLogger();

export { logger };
