import { unstable_rethrow } from 'next/navigation';

import { ErrorCode } from '@/lib/errors/error-code';
import { HTTPError } from '@/lib/errors/http-error';
import { createFailure, isFailure } from '@/lib/errors/result';
import { createRequestId } from '@/lib/helpers/request-id';
import { runWithLogContext } from '@/lib/logging/context';
import { LogEvent } from '@/lib/logging/log-event';
import { logger } from '@/lib/logging/logger';

const withAction =
  (action, handler) =>
  async (...args) => {
    const requestId = createRequestId();

    return runWithLogContext({ requestId }, async () => {
      const log = logger.child({ module: action });

      try {
        const result = await handler(...args);

        if (isFailure(result)) {
          log.debug(
            { event: LogEvent.ACTION_REFUSED, code: result.code },
            'action returned a failure'
          );
        }

        return result;
      } catch (err) {
        unstable_rethrow(err);

        if (err instanceof HTTPError) {
          log.warn(
            { event: LogEvent.ACTION_FAILED, code: err.code, err },
            'domain error from a deeper layer'
          );

          return { ...createFailure(err.code, err.details), requestId };
        }

        log.error({ event: LogEvent.ACTION_CRASHED, err }, 'unexpected error');

        return { ...createFailure(ErrorCode.INTERNAL_SERVER_ERROR), requestId };
      }
    });
  };

export { withAction };
