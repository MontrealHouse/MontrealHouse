import { getTableHref } from '@/components/admin/ui/table/table-href';
import { FIRST_PAGE } from '@/lib/validation/table/table-limits';
import { TableQueryParam } from '@/lib/validation/table/table-query-param';

const toClearFiltersHref = ({ basePath, filters, query }) =>
  getTableHref(basePath, query, {
    ...Object.fromEntries(filters.map(filter => [filter.param, ''])),
    [TableQueryParam.PAGE]: FIRST_PAGE,
  });

const toClearOneHref = ({ basePath, param, query }) =>
  getTableHref(basePath, query, {
    [param]: '',
    [TableQueryParam.PAGE]: FIRST_PAGE,
  });

export { toClearFiltersHref, toClearOneHref };
