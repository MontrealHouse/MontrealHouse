import { z } from 'zod';

import { UploadFolder } from '@/lib/media/upload-folder';

const UploadSignatureErrorKey = {
  FOLDER_INVALID: 'fields.uploadFolderInvalid',
};

const uploadSignatureRequestSchema = z.object({
  folder: z.enum(Object.values(UploadFolder), {
    error: UploadSignatureErrorKey.FOLDER_INVALID,
  }),
});

export { uploadSignatureRequestSchema };
