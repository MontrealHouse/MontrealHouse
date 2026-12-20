import 'server-only';

import { createRequestId } from '@/lib/helpers/request-id';
import { MILLISECONDS_PER_SECOND } from '@/lib/helpers/time-units';

const REQUEST_TIMEOUT_SECONDS = 15;
const TIMEOUT_ERROR_NAME = 'TimeoutError';

const CrmErrorCode = {
  REJECTED: 'crm_rejected',
  UNREADABLE: 'crm_unreadable',
  STATUS: 'crm_status',
  TIMEOUT: 'crm_timeout',
  UNREACHABLE: 'crm_unreachable',
};

const isTimeout = err => err?.name === TIMEOUT_ERROR_NAME;

const toNetworkCode = err =>
  isTimeout(err)
    ? CrmErrorCode.TIMEOUT
    : `${CrmErrorCode.UNREACHABLE} ${err?.cause?.code ?? err?.name}`;

const readAnswerCode = async response => {
  try {
    const answer = await response.json();

    return answer?.success === true ? null : CrmErrorCode.REJECTED;
  } catch (err) {
    if (isTimeout(err)) {
      throw err;
    }

    return CrmErrorCode.UNREADABLE;
  }
};

const toResult = (attemptId, code, status) => ({
  attemptId,
  isSent: code === null,
  code,
  status,
});

const createLead = async ({ apiUrl, payload }) => {
  const attemptId = createRequestId();

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      body: payload,
      redirect: 'manual',
      signal: AbortSignal.timeout(
        REQUEST_TIMEOUT_SECONDS * MILLISECONDS_PER_SECOND
      ),
    });

    if (!response.ok) {
      await response.body?.cancel();

      return toResult(attemptId, CrmErrorCode.STATUS, response.status);
    }

    return toResult(attemptId, await readAnswerCode(response), response.status);
  } catch (err) {
    return toResult(attemptId, toNetworkCode(err), null);
  }
};

export { createLead, REQUEST_TIMEOUT_SECONDS };
