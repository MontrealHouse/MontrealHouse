import { z } from 'zod';

import { MAX_TABLE_SEARCH_LENGTH } from '@/lib/validation/character-limits';
import { TableQueryParam } from '@/lib/validation/table/table-query-param';

const FIRST_PAGE = 1;
const ROWS_PER_PAGE = 20;
const ALL_VALUES = '';

const tableQuerySchema = z.object({
  [TableQueryParam.SEARCH]: z
    .string()
    .trim()
    .max(MAX_TABLE_SEARCH_LENGTH)
    .catch(''),
  [TableQueryParam.PAGE]: z.coerce.number().int().positive().catch(FIRST_PAGE),
});

const toFixedFilterSchema = values => z.enum(values).catch(ALL_VALUES);

export { FIRST_PAGE, ROWS_PER_PAGE, tableQuerySchema, toFixedFilterSchema };
