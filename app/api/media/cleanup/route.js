import { ErrorCode } from '@/lib/errors/error-code';
import { createFailure, createValidationFailure } from '@/lib/errors/result';
import { toDetails } from '@/lib/errors/to-details';
import { cleanupUnusedFiles } from '@/lib/media/cleanup-unused-files';
import { isCronRequest } from '@/lib/server/cron-request';
import { withRoute } from '@/lib/server/with-route';
import { cleanupRequestSchema } from '@/lib/validation/media/cleanup-request-schema';

const ROUTE_NAME = 'media-cleanup-route';

export const maxDuration = 300;

const readBody = async request => {
  const text = await request.text();

  if (!text.trim()) {
    return {};
  }

  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
};

const handleCleanup = async request => {
  if (!isCronRequest(request)) {
    return createFailure(ErrorCode.UNAUTHENTICATED);
  }

  const parsed = cleanupRequestSchema.safeParse(await readBody(request));

  if (!parsed.success) {
    return createValidationFailure(toDetails(parsed.error));
  }

  return cleanupUnusedFiles({
    apply: parsed.data.apply,
    maxDurationSeconds: maxDuration,
  });
};

const POST = withRoute(ROUTE_NAME, handleCleanup);

export { POST };
