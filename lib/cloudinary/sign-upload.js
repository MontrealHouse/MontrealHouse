import 'server-only';

import { v2 as cloudinary } from 'cloudinary';

import { getApiCredentials } from '@/lib/cloudinary/api-credentials';
import { MILLISECONDS_PER_SECOND } from '@/lib/helpers/time-units';
import { IMAGE_FILE_POLICY } from '@/lib/validation/media/media-file-policy';

const SIGNATURE_ALGORITHM = 'sha256';

function signUpload(folder) {
  const params = {
    timestamp: Math.floor(Date.now() / MILLISECONDS_PER_SECOND),
    folder,
    allowed_formats: IMAGE_FILE_POLICY.formats.join(','),
    use_filename: true,
    unique_filename: true,
  };
  const credentials = getApiCredentials();
  const signature = cloudinary.utils.api_sign_request(
    params,
    credentials.api_secret,
    SIGNATURE_ALGORITHM
  );

  return {
    cloudName: credentials.cloud_name,
    apiKey: credentials.api_key,
    signature,
    params,
  };
}

export { signUpload };
