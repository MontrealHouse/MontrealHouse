import { z } from 'zod';

import { MAX_CATALOG_NAME_LENGTH } from '../character-limits.js';
import { CatalogErrorKey } from './catalog-error-key.js';

const requiredNameSchema = z
  .string({ error: CatalogErrorKey.NAME_REQUIRED })
  .trim()
  .nonempty({ error: CatalogErrorKey.NAME_REQUIRED })
  .max(MAX_CATALOG_NAME_LENGTH, { error: CatalogErrorKey.NAME_TOO_LONG });

const catalogTranslationPublishSchema = z.object({
  name: requiredNameSchema,
});

export { catalogTranslationPublishSchema, requiredNameSchema };
