import { z } from 'zod';

import { AccountErrorKey } from '@/lib/validation/accounts/account-error-key';
import { AccountField } from '@/lib/validation/accounts/account-field';
import { FieldErrorKey } from '@/lib/validation/auth/field-error-key';
import { LoginField } from '@/lib/validation/auth/login-field';
import { loginFormSchema } from '@/lib/validation/auth/login-form-schema';
import {
  MAX_PASSWORD_LENGTH,
  MIN_PASSWORD_LENGTH,
} from '@/lib/validation/auth/password-policy';

const CHECKBOX_ON_VALUE = 'on';

const isCheckedValue = value => value === true || value === CHECKBOX_ON_VALUE;

const emailSchema = loginFormSchema.shape[LoginField.EMAIL];

const passwordSchema = z
  .string({ error: FieldErrorKey.PASSWORD_REQUIRED })
  .nonempty({ error: FieldErrorKey.PASSWORD_REQUIRED })
  .min(MIN_PASSWORD_LENGTH, { error: AccountErrorKey.PASSWORD_TOO_SHORT })
  .max(MAX_PASSWORD_LENGTH, { error: FieldErrorKey.PASSWORD_TOO_LONG });

const checkboxSchema = z.preprocess(isCheckedValue, z.boolean());

const accountCreateSchema = z.object({
  [AccountField.EMAIL]: emailSchema,
  [AccountField.PASSWORD]: passwordSchema,
  [AccountField.IS_ACTIVE]: checkboxSchema,
});

const accountUpdateSchema = z.object({
  [AccountField.ID]: z.uuid(),
  [AccountField.IS_ACTIVE]: checkboxSchema,
  [AccountField.PASSWORD]: passwordSchema.optional(),
});

export { accountCreateSchema, accountUpdateSchema };
