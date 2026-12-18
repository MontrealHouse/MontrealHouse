import { z } from 'zod';

import { mutationSchema } from '@/lib/validation/mutation-schemas';
import { UnpublishField } from '@/lib/validation/unpublish-field';
import { VersionKeptOnUnpublish } from '@/lib/validation/version-kept-on-unpublish';

const unpublishFormSchema = mutationSchema.extend({
  [UnpublishField.KEPT_VERSION]: z
    .enum(Object.values(VersionKeptOnUnpublish))
    .optional(),
});

export { unpublishFormSchema };
