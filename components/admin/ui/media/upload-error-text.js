import { MediaFileErrorKey } from '@/lib/validation/media/media-file-error-key';
import { IMAGE_FILE_POLICY } from '@/lib/validation/media/media-file-policy';

const SHARED_ERROR_KEYS = {
  [MediaFileErrorKey.FAILED]: 'errors.uploadFailed',
};

const FILE_ERROR_KEYS = {
  [MediaFileErrorKey.WRONG_TYPE]: 'image.errors.wrongType',
  [MediaFileErrorKey.TOO_LARGE]: 'image.errors.tooLarge',
};

const getUploadErrorText = (translate, uploadError) => {
  const sharedKey = SHARED_ERROR_KEYS[uploadError];

  if (sharedKey) {
    return translate(sharedKey);
  }

  const fileKey = FILE_ERROR_KEYS[uploadError];

  return fileKey
    ? translate(fileKey, { maxMebibytes: IMAGE_FILE_POLICY.maxMebibytes })
    : null;
};

export { getUploadErrorText };
