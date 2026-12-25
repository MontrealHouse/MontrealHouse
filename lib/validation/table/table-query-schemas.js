import { z } from 'zod';

import { MAX_TABLE_SEARCH_LENGTH } from '@/lib/validation/character-limits';
import { FIRST_PAGE } from '@/lib/validation/table/table-limits';
import { TableQueryParam } from '@/lib/validation/table/table-query-param';

const ALL_VALUES = '';

const tableQuerySchema = z.object({
  [TableQueryParam.SEARCH]: z
    .string()
    .trim()
    .max(MAX_TABLE_SEARCH_LENGTH)
    .catch(ALL_VALUES),
  [TableQueryParam.PAGE]: z.coerce.number().int().positive().catch(FIRST_PAGE),
});

const toFixedFilterSchema = values => z.enum(values).catch(ALL_VALUES);

export { ALL_VALUES, tableQuerySchema, toFixedFilterSchema };
