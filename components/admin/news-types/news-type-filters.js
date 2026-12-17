import { toFixedFilter } from '@/components/admin/ui/table/table-filter-list/fixed-filter';
import { ActiveFilter } from '@/lib/validation/table/filters/active-filter';
import { TableFilterParam } from '@/lib/validation/table/filters/table-filter-param';
import { TranslationsFilter } from '@/lib/validation/table/filters/translations-filter';
import { UsageFilter } from '@/lib/validation/table/filters/usage-filter';

const getNewsTypeFilters = translateTable => [
  toFixedFilter(
    translateTable,
    TableFilterParam.TRANSLATIONS,
    TranslationsFilter
  ),
  toFixedFilter(translateTable, TableFilterParam.ACTIVE, ActiveFilter),
  toFixedFilter(translateTable, TableFilterParam.USAGE, UsageFilter),
];

export { getNewsTypeFilters };
