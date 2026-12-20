import { toFixedFilter } from '@/components/admin/ui/table/table-filter-list/fixed-filter';
import { NewsTypeFilter } from '@/lib/validation/news/news-type-filter';
import { TableFilterParam } from '@/lib/validation/table/filters/table-filter-param';
import { TranslationsFilter } from '@/lib/validation/table/filters/translations-filter';

const toTypeFilterOption = ({ isActive, label, value }, translateNews) => ({
  value,
  label: isActive ? label : translateNews('typeArchived', { name: label }),
});

const getNewsFilters = ({
  translate,
  translateNews,
  translateTable,
  typeOptions,
}) => [
  {
    param: TableFilterParam.TYPE,
    label: translate('filters.type'),
    allLabel: translate('filters.allTypes'),
    options: [
      ...typeOptions.map(option => toTypeFilterOption(option, translateNews)),
      { value: NewsTypeFilter.NONE, label: translate('noType') },
    ],
  },
  toFixedFilter(
    translateTable,
    TableFilterParam.TRANSLATIONS,
    TranslationsFilter
  ),
];

export { getNewsFilters };
