import { z } from 'zod';

import { UploadFolder } from '@/lib/media/upload-folder';
import { UploadSignatureErrorKey } from '@/lib/validation/media/upload-signature-error-key';

const uploadSignatureRequestSchema = z.object({
  folder: z.enum(Object.values(UploadFolder), {
    error: UploadSignatureErrorKey.FOLDER_INVALID,
  }),
});

export { uploadSignatureRequestSchema };
