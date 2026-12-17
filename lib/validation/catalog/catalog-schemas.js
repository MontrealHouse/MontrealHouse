import { z } from 'zod';

import { locales } from '@/lib/i18n/locales';
import { CatalogErrorKey } from '@/lib/validation/catalog/catalog-error-key';
import { CatalogField } from '@/lib/validation/catalog/catalog-field';
import { MAX_CATALOG_NAME_LENGTH } from '@/lib/validation/character-limits';
import { checkboxSchema } from '@/lib/validation/checkbox-schemas';
import { idSchema, signatureSchema } from '@/lib/validation/mutation-schemas';
import { ActiveFilter } from '@/lib/validation/table/filters/active-filter';
import { TableFilterParam } from '@/lib/validation/table/filters/table-filter-param';
import { TranslationsFilter } from '@/lib/validation/table/filters/translations-filter';
import { UsageFilter } from '@/lib/validation/table/filters/usage-filter';
import {
  tableQuerySchema,
  toFixedFilterSchema,
} from '@/lib/validation/table/table-query-schemas';

const requiredNameSchema = z
  .string({ error: CatalogErrorKey.NAME_REQUIRED })
  .trim()
  .nonempty({ error: CatalogErrorKey.NAME_REQUIRED })
  .max(MAX_CATALOG_NAME_LENGTH, { error: CatalogErrorKey.NAME_TOO_LONG });

const optionalNameSchema = z
  .string()
  .trim()
  .max(MAX_CATALOG_NAME_LENGTH, { error: CatalogErrorKey.NAME_TOO_LONG })
  .optional();

const catalogTranslationPublishSchema = z.object({
  name: requiredNameSchema,
});

const catalogNamesSchema = z.object(
  Object.fromEntries(
    locales.map(({ code, isEnabled }) => [
      code,
      isEnabled ? requiredNameSchema : optionalNameSchema,
    ])
  )
);

const catalogCreateSchema = z.object({
  [CatalogField.NAMES]: catalogNamesSchema,
});

const catalogUpdateSchema = catalogCreateSchema.extend({
  [CatalogField.ID]: idSchema,
  [CatalogField.SIGNATURE]: signatureSchema,
  [CatalogField.IS_ACTIVE]: checkboxSchema,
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
  catalogCreateSchema,
  catalogDeleteSchema,
  catalogListQuerySchema,
  catalogTranslationPublishSchema,
  catalogUpdateSchema,
};
