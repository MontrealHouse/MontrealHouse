import { z } from 'zod';

import { BYTES_PER_MEBIBYTE } from '@/lib/helpers/byte-units';
import { MediaFileErrorKey } from '@/lib/validation/media/media-file-error-key';
import { IMAGE_FILE_POLICY } from '@/lib/validation/media/media-file-policy';

const imageFileSchema = z
  .file()
  .mime(IMAGE_FILE_POLICY.fileTypes, { error: MediaFileErrorKey.WRONG_TYPE })
  .max(IMAGE_FILE_POLICY.maxMebibytes * BYTES_PER_MEBIBYTE, {
    error: MediaFileErrorKey.TOO_LARGE,
  });

export { imageFileSchema };
