import { z } from 'zod';

import { UploadFolder } from '@/lib/media/upload-folder';

const UploadSignatureErrorMessageKey = {
  FOLDER_INVALID: 'fields.uploadFolderInvalid',
};

const uploadSignatureRequestSchema = z.object({
  folder: z.enum(Object.values(UploadFolder), {
    error: UploadSignatureErrorMessageKey.FOLDER_INVALID,
  }),
});

export { uploadSignatureRequestSchema };
