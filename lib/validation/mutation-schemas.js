import { z } from 'zod';

import { MutationField } from '@/lib/validation/mutation-field';

const idSchema = z.uuid();

const versionSchema = z.int().nonnegative();

const SIGNATURE_PATTERN = /^[0-9a-f]{64}$/u;

const signatureSchema = z.string().regex(SIGNATURE_PATTERN);

const mutationSchema = z.object({
  [MutationField.ID]: idSchema,
  [MutationField.VERSION]: versionSchema,
});

export { idSchema, mutationSchema, signatureSchema, versionSchema };
