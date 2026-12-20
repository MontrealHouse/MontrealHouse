import { v2 as cloudinary } from 'cloudinary';

import { requireEnv } from '../env.js';
import { ApplicationError } from '../errors/application-error.js';
import { BYTES_PER_MEBIBYTE } from '../helpers/byte-units.js';
import { IMAGE_FILE_POLICY } from '../validation/media/media-file-policy.js';

const MAX_IMAGE_BYTES = IMAGE_FILE_POLICY.maxMebibytes * BYTES_PER_MEBIBYTE;
const IMAGE_RESOURCE_TYPE = 'image';
const UNKNOWN_STATUS = 'unknown';

const UploadErrorCode = {
  TOO_LARGE: 'upload_too_large',
  REJECTED: 'upload_rejected',
};

const readCredentials = () => ({
  cloud_name: requireEnv('CLOUDINARY_CLOUD_NAME'),
  api_key: requireEnv('CLOUDINARY_API_KEY'),
  api_secret: requireEnv('CLOUDINARY_API_SECRET'),
});

const toUploadError = error =>
  new ApplicationError(
    `${UploadErrorCode.REJECTED} ${error?.http_code ?? UNKNOWN_STATUS}`
  );

const sendImage = (bytes, options) =>
  new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(options, (error, result) => {
        if (error) {
          reject(toUploadError(error));

          return;
        }

        resolve(result);
      })
      .end(bytes);
  });

const uploadImage = async (bytes, { folder, fileName }) => {
  if (bytes.byteLength > MAX_IMAGE_BYTES) {
    throw new ApplicationError(UploadErrorCode.TOO_LARGE);
  }

  const result = await sendImage(bytes, {
    ...readCredentials(),
    resource_type: IMAGE_RESOURCE_TYPE,
    folder,
    filename_override: fileName,
    use_filename: true,
    unique_filename: true,
    allowed_formats: IMAGE_FILE_POLICY.formats.join(','),
  });

  return {
    publicId: result.public_id,
    width: result.width,
    height: result.height,
  };
};

export { uploadImage };
