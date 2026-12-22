import 'server-only';

import nodemailer from 'nodemailer';

import { createRequestId } from '@/lib/helpers/request-id';
import { MILLISECONDS_PER_SECOND } from '@/lib/helpers/time-units';

const IMPLICIT_TLS_PORT = 465;
const DNS_TIMEOUT_SECONDS = 10;
const CONNECTION_TIMEOUT_SECONDS = 10;
const GREETING_TIMEOUT_SECONDS = 10;
const SOCKET_TIMEOUT_SECONDS = 30;
const SEND_DEADLINE_SECONDS = 45;

const MailErrorCode = {
  AUTH_REFUSED: 'mail_auth_refused',
  TIMEOUT: 'mail_timeout',
  REJECTED: 'mail_rejected',
  UNREACHABLE: 'mail_unreachable',
  FAILED: 'mail_failed',
};

const AUTH_ERROR_CODES = new Set(['EAUTH', 'ENOAUTH']);
const TIMEOUT_ERROR_CODES = new Set(['ETIMEDOUT', 'EABORT']);
const CONNECTION_ERROR_CODES = new Set([
  'ECONNECTION',
  'ESOCKET',
  'EDNS',
  'ETLS',
]);

let transport = null;

const toMilliseconds = seconds => seconds * MILLISECONDS_PER_SECOND;

const createTransport = ({ host, port, isLocal, auth }) =>
  nodemailer.createTransport({
    host,
    port,
    secure: port === IMPLICIT_TLS_PORT,
    requireTLS: !isLocal,
    ...(auth ? { auth } : {}),
    dnsTimeout: toMilliseconds(DNS_TIMEOUT_SECONDS),
    connectionTimeout: toMilliseconds(CONNECTION_TIMEOUT_SECONDS),
    greetingTimeout: toMilliseconds(GREETING_TIMEOUT_SECONDS),
    socketTimeout: toMilliseconds(SOCKET_TIMEOUT_SECONDS),
  });

const toErrorCode = err => {
  const code = err?.code;

  if (AUTH_ERROR_CODES.has(code)) {
    return MailErrorCode.AUTH_REFUSED;
  }

  if (TIMEOUT_ERROR_CODES.has(code)) {
    return MailErrorCode.TIMEOUT;
  }

  if (err?.responseCode) {
    return MailErrorCode.REJECTED;
  }

  if (CONNECTION_ERROR_CODES.has(code)) {
    return `${MailErrorCode.UNREACHABLE} ${err.originalCode ?? code}`;
  }

  return `${MailErrorCode.FAILED} ${code ?? err?.name}`;
};

const toResult = (attemptId, code, status) => ({
  attemptId,
  isSent: code === null,
  code,
  status,
});

const sendMail = async (config, message) => {
  const attemptId = createRequestId();

  transport ??= createTransport(config);

  try {
    await transport.sendMail({
      ...message,
      signal: AbortSignal.timeout(toMilliseconds(SEND_DEADLINE_SECONDS)),
    });

    return toResult(attemptId, null, null);
  } catch (err) {
    return toResult(attemptId, toErrorCode(err), err?.responseCode ?? null);
  }
};

export { SEND_DEADLINE_SECONDS, sendMail };
