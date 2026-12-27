import { z } from 'zod';

import { AccountField } from '@/lib/validation/accounts/account-field';
import { FieldErrorKey } from '@/lib/validation/auth/field-error-key';
import {
  MAX_PASSWORD_LENGTH,
  MIN_PASSWORD_LENGTH,
} from '@/lib/validation/auth/password-policy';
import { checkboxSchema } from '@/lib/validation/checkbox-schemas';
import { emailSchema } from '@/lib/validation/email-schemas';
import { idSchema } from '@/lib/validation/mutation-schemas';

const passwordSchema = z
  .string({ error: FieldErrorKey.PASSWORD_REQUIRED })
  .nonempty({ error: FieldErrorKey.PASSWORD_REQUIRED })
  .min(MIN_PASSWORD_LENGTH, { error: FieldErrorKey.PASSWORD_TOO_SHORT })
  .max(MAX_PASSWORD_LENGTH, { error: FieldErrorKey.PASSWORD_TOO_LONG });

const accountCreateSchema = z.object({
  [AccountField.EMAIL]: emailSchema,
  [AccountField.PASSWORD]: passwordSchema,
  [AccountField.IS_ACTIVE]: checkboxSchema,
});

const accountUpdateSchema = z.object({
  [AccountField.ID]: idSchema,
  [AccountField.IS_ACTIVE]: checkboxSchema,
  [AccountField.IS_ACTIVE_ON_LOAD]: z.stringbool(),
  [AccountField.PASSWORD]: passwordSchema.optional(),
});

export { accountCreateSchema, accountUpdateSchema };
