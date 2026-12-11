import { MediaUploadError } from '@/components/admin/ui/media/media-upload-error';
import { IMAGE_FILE_POLICY } from '@/lib/validation/media/media-file-policy';

const SHARED_ERROR_KEYS = {
  [MediaUploadError.FAILED]: 'errors.uploadFailed',
};

const FILE_ERROR_KEYS = {
  [MediaUploadError.WRONG_TYPE]: 'image.errors.wrongType',
  [MediaUploadError.TOO_LARGE]: 'image.errors.tooLarge',
};

const getUploadErrorText = (t, uploadError) => {
  const sharedKey = SHARED_ERROR_KEYS[uploadError];

  if (sharedKey) {
    return t(sharedKey);
  }

  const fileKey = FILE_ERROR_KEYS[uploadError];

  return fileKey
    ? t(fileKey, { maxMebibytes: IMAGE_FILE_POLICY.maxMebibytes })
    : null;
};

export { getUploadErrorText };
