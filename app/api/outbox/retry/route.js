import { ErrorCode } from '@/lib/errors/error-code';
import { createFailure, createSuccess } from '@/lib/errors/result';
import { retrySubmissions } from '@/lib/outbox/retry-submissions';
import { isCronRequest } from '@/lib/server/cron-request';
import { withRoute } from '@/lib/server/with-route';

const ROUTE_NAME = 'outbox-retry-route';

export const maxDuration = 300;

const handleRetry = async request => {
  if (!isCronRequest(request)) {
    return createFailure(ErrorCode.UNAUTHENTICATED);
  }

  return createSuccess(
    await retrySubmissions({ maxDurationSeconds: maxDuration })
  );
};

const POST = withRoute(ROUTE_NAME, handleRetry);

export { POST };
