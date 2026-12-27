import 'server-only';

import { v2 as cloudinary } from 'cloudinary';

import { getSdkCredentials } from '@/lib/cloudinary/api-credentials';
import { ErrorCode } from '@/lib/errors/error-code';
import { HTTPError } from '@/lib/errors/http-error';
import { withDeadline } from '@/lib/helpers/with-deadline';
import { LogEvent } from '@/lib/logging/log-event';
import { logger } from '@/lib/logging/logger';
import { FOLDER_SEPARATOR } from '@/lib/validation/media/image-pointer-schemas';

const SEARCH_DEADLINE_SECONDS = 15;
const RESOURCE_TYPE = 'image';
const DELIVERY_TYPE = 'upload';
const RATE_LIMITED_STATUS = 420;

const log = logger.child({ module: 'library-search' });

const toLibraryFile = resource => ({
  publicId: resource.public_id,
  createdAt: resource.created_at,
  bytes: resource.bytes,
});

const toSearchError = err => {
  const statusCode = err?.http_code ?? err?.error?.http_code;
  const code =
    statusCode === RATE_LIMITED_STATUS
      ? ErrorCode.RATE_LIMITED
      : ErrorCode.UPSTREAM_FAILED;

  log.error(
    { event: LogEvent.MEDIA_LIBRARY_SEARCH_FAILED, code, statusCode },
    'library search failed'
  );

  return new HTTPError({ code, details: { statusCode } });
};

const toCursorOption = cursor => (cursor ? { next_cursor: cursor } : {});

const searchLibrary = async ({ folder, cursor, pageSize }) => {
  const options = {
    ...getSdkCredentials(),
    type: DELIVERY_TYPE,
    resource_type: RESOURCE_TYPE,
    prefix: `${folder}${FOLDER_SEPARATOR}`,
    max_results: pageSize,
    ...toCursorOption(cursor),
  };

  let result;

  try {
    result = await withDeadline(
      cloudinary.api.resources(options),
      SEARCH_DEADLINE_SECONDS
    );
  } catch (err) {
    throw toSearchError(err);
  }

  return {
    files: result.resources.map(toLibraryFile),
    nextCursor: result.next_cursor ?? null,
  };
};

export { SEARCH_DEADLINE_SECONDS, searchLibrary };
