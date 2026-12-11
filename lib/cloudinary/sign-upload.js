import 'server-only';

import { v2 as cloudinary } from 'cloudinary';

import { getApiCredentials } from '@/lib/cloudinary/api-credentials';
import { MILLISECONDS_PER_SECOND } from '@/lib/helpers/time-units';
import { IMAGE_FILE_POLICY } from '@/lib/validation/media/media-file-policy';

const SIGNATURE_ALGORITHM = 'sha256';

const signUpload = folder => {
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
    credentials.apiSecret,
    SIGNATURE_ALGORITHM
  );

  return {
    cloudName: credentials.cloudName,
    apiKey: credentials.apiKey,
    signature,
    params,
  };
};

export { signUpload };
