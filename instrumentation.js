import { LogEvent } from '@/lib/logging/log-event';
import { logger } from '@/lib/logging/logger';

const log = logger.child({ module: 'instrumentation' });

const toPath = path => {
  const [pathname] = path.split('?');

  return pathname;
};

const onRequestError = (error, request, context) => {
  log.error(
    {
      event: LogEvent.REQUEST_ERROR,
      path: toPath(request.path),
      routerKind: context.routerKind,
      routePath: context.routePath,
      routeType: context.routeType,
      digest: error?.digest,
      err: error,
    },
    'error captured by next'
  );
};

export { onRequestError };
