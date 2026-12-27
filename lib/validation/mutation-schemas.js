import { z } from 'zod';

import { MutationField } from './mutation-field.js';

const SIGNATURE_PATTERN = /^[0-9a-f]{64}$/u;

const idSchema = z.uuid();

const versionSchema = z.int().nonnegative();

const signatureSchema = z.string().regex(SIGNATURE_PATTERN);

const mutationSchema = z.object({
  [MutationField.ID]: idSchema,
  [MutationField.VERSION]: versionSchema,
});

export { idSchema, mutationSchema, signatureSchema, versionSchema };
