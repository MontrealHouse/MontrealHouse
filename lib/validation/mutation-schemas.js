import { z } from 'zod';

import { MutationField } from '@/lib/validation/mutation-field';

const CHECKBOX_ON_VALUE = 'on';

const isCheckedValue = value => value === true || value === CHECKBOX_ON_VALUE;

const idSchema = z.uuid();

const versionSchema = z.int().nonnegative();

const SIGNATURE_PATTERN = /^[0-9a-f]{64}$/u;

const signatureSchema = z.string().regex(SIGNATURE_PATTERN);

const checkboxSchema = z.preprocess(isCheckedValue, z.boolean());

const mutationSchema = z.object({
  [MutationField.ID]: idSchema,
  [MutationField.VERSION]: versionSchema,
});

export {
  checkboxSchema,
  idSchema,
  mutationSchema,
  signatureSchema,
  versionSchema,
};
