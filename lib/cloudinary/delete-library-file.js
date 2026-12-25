import 'server-only';

import { v2 as cloudinary } from 'cloudinary';

import { getSdkCredentials } from '@/lib/cloudinary/api-credentials';
import { ErrorCode } from '@/lib/errors/error-code';
import { HTTPError } from '@/lib/errors/http-error';
import { MILLISECONDS_PER_SECOND } from '@/lib/helpers/time-units';
import { withDeadline } from '@/lib/helpers/with-deadline';

const DELETE_DEADLINE_SECONDS = 20;
const DELETE_TIMEOUT_SECONDS = 15;
const RESOURCE_TYPE = 'image';
const DELETED_RESULTS = new Set(['ok', 'not found']);

const toDeleteError = statusCode =>
  new HTTPError({ code: ErrorCode.UPSTREAM_FAILED, details: { statusCode } });

const deleteLibraryFile = async publicId => {
  const options = {
    ...getSdkCredentials(),
    resource_type: RESOURCE_TYPE,
    invalidate: true,
    timeout: DELETE_TIMEOUT_SECONDS * MILLISECONDS_PER_SECOND,
  };
  let response;

  try {
    response = await withDeadline(
      cloudinary.uploader.destroy(publicId, options),
      DELETE_DEADLINE_SECONDS
    );
  } catch (err) {
    throw toDeleteError(err?.http_code ?? err?.error?.http_code);
  }

  if (!DELETED_RESULTS.has(response?.result)) {
    throw toDeleteError(undefined);
  }
};

export { DELETE_DEADLINE_SECONDS, deleteLibraryFile };
