import { z } from 'zod';

import { FieldErrorKey } from './auth/field-error-key.js';

const emailSchema = z
  .string({ error: FieldErrorKey.EMAIL_REQUIRED })
  .trim()
  .toLowerCase()
  .nonempty({ error: FieldErrorKey.EMAIL_REQUIRED })
  .pipe(z.email({ error: FieldErrorKey.EMAIL_INVALID }));

export { emailSchema };
