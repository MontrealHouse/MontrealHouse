import { z } from 'zod';

import { CatalogField } from '@/lib/validation/catalog/catalog-field';
import { MAX_CATALOG_NAME_LENGTH } from '@/lib/validation/character-limits';
import { idSchema } from '@/lib/validation/mutation-schemas';
import { ActiveFilter } from '@/lib/validation/table/filters/active-filter';
import { TableFilterParam } from '@/lib/validation/table/filters/table-filter-param';
import { TranslationsFilter } from '@/lib/validation/table/filters/translations-filter';
import { UsageFilter } from '@/lib/validation/table/filters/usage-filter';
import {
  tableQuerySchema,
  toFixedFilterSchema,
} from '@/lib/validation/table/table-query';

const CatalogErrorKey = {
  NAME_REQUIRED: 'fields.catalogNameRequired',
  NAME_TOO_LONG: 'fields.catalogNameTooLong',
};

const requiredNameSchema = z
  .string({ error: CatalogErrorKey.NAME_REQUIRED })
  .trim()
  .nonempty({ error: CatalogErrorKey.NAME_REQUIRED })
  .max(MAX_CATALOG_NAME_LENGTH, { error: CatalogErrorKey.NAME_TOO_LONG });

const catalogTranslationPublishSchema = z.object({
  name: requiredNameSchema,
});

const catalogDeleteSchema = z.object({
  [CatalogField.ID]: idSchema,
});

const catalogListQuerySchema = tableQuerySchema.extend({
  [TableFilterParam.TRANSLATIONS]: toFixedFilterSchema(TranslationsFilter),
  [TableFilterParam.ACTIVE]: toFixedFilterSchema(ActiveFilter),
  [TableFilterParam.USAGE]: toFixedFilterSchema(UsageFilter),
});

export {
  catalogDeleteSchema,
  catalogListQuerySchema,
  catalogTranslationPublishSchema,
};
