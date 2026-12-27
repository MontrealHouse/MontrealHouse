import { z } from 'zod';

import { CleanupRequestErrorKey } from '@/lib/validation/media/cleanup-request-error-key';

const cleanupRequestSchema = z.object(
  {
    apply: z
      .boolean({ error: CleanupRequestErrorKey.REQUEST_INVALID })
      .default(false),
  },
  { error: CleanupRequestErrorKey.REQUEST_INVALID }
);

export { cleanupRequestSchema };
