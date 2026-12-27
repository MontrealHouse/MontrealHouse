import { z } from 'zod';

import { NewsTypeFilter } from '@/lib/validation/news/news-type-filter';
import { TableFilterParam } from '@/lib/validation/table/filters/table-filter-param';
import { TranslationsFilter } from '@/lib/validation/table/filters/translations-filter';
import {
  ALL_VALUES,
  tableQuerySchema,
  toFixedFilterSchema,
} from '@/lib/validation/table/table-query-schemas';

const typeFilterSchema = z
  .union([z.uuid(), z.literal(NewsTypeFilter.NONE)])
  .catch(ALL_VALUES);

const newsListQuerySchema = tableQuerySchema.extend({
  [TableFilterParam.TYPE]: typeFilterSchema,
  [TableFilterParam.TRANSLATIONS]: toFixedFilterSchema(TranslationsFilter),
});

export { newsListQuerySchema };
