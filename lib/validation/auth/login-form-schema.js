import { z } from 'zod';

import { FieldErrorKey } from './field-error-key.js';
import { LoginField } from './login-field.js';
import { MAX_PASSWORD_LENGTH } from './password-policy.js';

const loginFormSchema = z.object({
  [LoginField.EMAIL]: z
    .string({ error: FieldErrorKey.EMAIL_REQUIRED })
    .trim()
    .toLowerCase()
    .nonempty({ error: FieldErrorKey.EMAIL_REQUIRED })
    .pipe(z.email({ error: FieldErrorKey.EMAIL_INVALID })),
  [LoginField.PASSWORD]: z
    .string({ error: FieldErrorKey.PASSWORD_REQUIRED })
    .nonempty({ error: FieldErrorKey.PASSWORD_REQUIRED })
    .max(MAX_PASSWORD_LENGTH, { error: FieldErrorKey.PASSWORD_TOO_LONG }),
  [LoginField.NEXT]: z.string().optional(),
});

export { loginFormSchema };
