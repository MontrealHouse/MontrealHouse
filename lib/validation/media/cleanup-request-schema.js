import { z } from 'zod';

const CleanupRequestErrorKey = {
  REQUEST_INVALID: 'fields.cleanupRequestInvalid',
};

const cleanupRequestSchema = z.object(
  {
    apply: z
      .boolean({ error: CleanupRequestErrorKey.REQUEST_INVALID })
      .default(false),
  },
  { error: CleanupRequestErrorKey.REQUEST_INVALID }
);

export { cleanupRequestSchema };
