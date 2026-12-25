import { unstable_rethrow } from 'next/navigation';

import { ErrorCode } from '@/lib/errors/error-code';
import { toStatus } from '@/lib/errors/error-status';
import { HTTPError } from '@/lib/errors/http-error';
import { createFailure, isFailure } from '@/lib/errors/result';
import { createRequestId } from '@/lib/helpers/request-id';
import { runWithLogContext } from '@/lib/logging/context';
import { LogEvent } from '@/lib/logging/log-event';
import { logger } from '@/lib/logging/logger';

const toResponse = result => {
  if (result instanceof Response) {
    return result;
  }

  if (isFailure(result)) {
    return Response.json(result, { status: toStatus(result.code) });
  }

  return Response.json(result);
};

const withRoute =
  (route, handler) =>
  async (...args) => {
    const requestId = createRequestId();

    return runWithLogContext({ requestId }, async () => {
      const log = logger.child({ module: route });

      try {
        const result = await handler(...args);

        if (isFailure(result)) {
          log.debug(
            {
              event: LogEvent.ROUTE_REFUSED,
              code: result.code,
              statusCode: toStatus(result.code),
            },
            'route returned a failure'
          );
        }

        return toResponse(result);
      } catch (err) {
        unstable_rethrow(err);

        if (err instanceof HTTPError) {
          log.warn(
            {
              event: LogEvent.ROUTE_FAILED,
              code: err.code,
              statusCode: toStatus(err.code),
              err,
            },
            'domain error from a deeper layer'
          );

          return toResponse({
            ...createFailure(err.code, err.details),
            requestId,
          });
        }

        log.error(
          {
            event: LogEvent.ROUTE_CRASHED,
            statusCode: toStatus(ErrorCode.INTERNAL_SERVER_ERROR),
            err,
          },
          'unexpected error'
        );

        return toResponse({
          ...createFailure(ErrorCode.INTERNAL_SERVER_ERROR),
          requestId,
        });
      }
    });
  };

export { withRoute };
