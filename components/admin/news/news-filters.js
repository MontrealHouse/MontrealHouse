import { toFixedFilter } from '@/components/admin/ui/table/table-filter-list/fixed-filter';
import { NewsTypeFilter } from '@/lib/validation/news/news-type-filter';
import { TableFilterParam } from '@/lib/validation/table/filters/table-filter-param';
import { TranslationsFilter } from '@/lib/validation/table/filters/translations-filter';

const getNewsFilters = ({ t, tableT, typeOptions }) => [
  {
    param: TableFilterParam.TYPE,
    label: t('filters.type'),
    allLabel: t('filters.allTypes'),
    options: [
      ...typeOptions,
      { value: NewsTypeFilter.NONE, label: t('noType') },
    ],
  },
  toFixedFilter(tableT, TableFilterParam.TRANSLATIONS, TranslationsFilter),
];

export { getNewsFilters };
