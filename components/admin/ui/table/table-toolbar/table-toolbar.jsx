import Form from 'next/form';

import { TableFilterList } from '@/components/admin/ui/table/table-filter-list/table-filter-list';
import { TableSearchField } from '@/components/admin/ui/table/table-toolbar/table-search-field';
import { MAX_TABLE_SEARCH_LENGTH } from '@/lib/validation/character-limits';
import { TableQueryParam } from '@/lib/validation/table/table-query-param';

const SEARCH_FIELD_ID = 'table-search';

function TableToolbar({
  basePath,
  clearFiltersHref,
  clearFiltersLabel,
  clearHref,
  clearLabel,
  filterAllLabel,
  filters = [],
  query,
  searchLabel,
  searchPlaceholder,
  submitLabel,
}) {
  return (
    <Form
      action={basePath}
      className="flex flex-col gap-layout-16"
      role="search"
    >
      <TableSearchField
        clearHref={clearHref}
        clearLabel={clearLabel}
        defaultValue={query[TableQueryParam.SEARCH]}
        id={SEARCH_FIELD_ID}
        label={searchLabel}
        maxLength={MAX_TABLE_SEARCH_LENGTH}
        name={TableQueryParam.SEARCH}
        placeholder={searchPlaceholder}
        submitLabel={submitLabel}
      />
      {filters.length > 0 ? (
        <TableFilterList
          allLabel={filterAllLabel}
          clearHref={clearFiltersHref}
          clearLabel={clearFiltersLabel}
          filters={filters}
          query={query}
        />
      ) : null}
    </Form>
  );
}

export { TableToolbar };
