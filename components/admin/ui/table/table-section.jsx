import { getTranslations } from 'next-intl/server';
import Link from 'next/link';

import { OUTLINE_ACTION_LINK_CLASSES } from '@/components/admin/ui/action-classes';
import { DataTable } from '@/components/admin/ui/table/data-table';
import {
  toClearFiltersHref,
  toClearOneHref,
} from '@/components/admin/ui/table/table-filter-list/clear-filters-href';
import { TableFocusProvider } from '@/components/admin/ui/table/table-focus/table-focus-provider';
import { getTableHref } from '@/components/admin/ui/table/table-href';
import { TablePagination } from '@/components/admin/ui/table/table-pagination/table-pagination';
import { TableResultCount } from '@/components/admin/ui/table/table-result-count';
import { TableToolbar } from '@/components/admin/ui/table/table-toolbar/table-toolbar';
import { AdminMessages } from '@/lib/admin/messages';
import { FIRST_PAGE } from '@/lib/validation/table/table-limits';
import { TableQueryParam } from '@/lib/validation/table/table-query-param';

const toAppliedFilters = ({ basePath, filters, query, translateTable }) =>
  filters.map(filter =>
    query[filter.param]
      ? {
          ...filter,
          clearHref: toClearOneHref({ basePath, param: filter.param, query }),
          clearLabel: translateTable('filters.clearOne', {
            label: filter.label,
          }),
        }
      : filter
  );

const toNarrowedEmptyState = ({
  clearFiltersHref,
  clearSearchHref,
  hasFilters,
  translate,
  translateTable,
}) =>
  hasFilters
    ? {
        title: translate('noFilterResultsTitle'),
        text: translateTable('filters.noResultsText'),
        actionHref: clearFiltersHref,
        actionLabel: translateTable('filters.clear'),
      }
    : {
        title: translate('noResultsTitle'),
        text: translateTable('noResultsText'),
        actionHref: clearSearchHref,
        actionLabel: translateTable('clearSearch'),
      };

async function TableSection({
  basePath,
  columns,
  emptyAction,
  filters = [],
  pageCount,
  query,
  rows,
  translate,
  total,
}) {
  const translateTable = await getTranslations(AdminMessages.TABLE);
  const search = query[TableQueryParam.SEARCH];
  const clearSearchHref = search
    ? getTableHref(basePath, query, {
        [TableQueryParam.SEARCH]: '',
        [TableQueryParam.PAGE]: FIRST_PAGE,
      })
    : null;
  const count = search
    ? translate('countMatching', { count: total, query: search })
    : translate('count', { count: total });
  const resultCount =
    pageCount > FIRST_PAGE
      ? translateTable('countWithPage', {
          count,
          page: query[TableQueryParam.PAGE],
          pageCount,
        })
      : count;
  const hasFilters = filters.some(filter => query[filter.param]);
  const clearFiltersHref = hasFilters
    ? toClearFiltersHref({ basePath, filters, query })
    : null;
  const narrowedEmptyState =
    search || hasFilters
      ? toNarrowedEmptyState({
          clearFiltersHref,
          clearSearchHref,
          hasFilters,
          translate,
          translateTable,
        })
      : null;
  const tableEmptyAction = narrowedEmptyState ? (
    <Link
      href={narrowedEmptyState.actionHref}
      className={OUTLINE_ACTION_LINK_CLASSES}
    >
      {narrowedEmptyState.actionLabel}
    </Link>
  ) : (
    emptyAction
  );

  return (
    <TableFocusProvider>
      <TableToolbar
        key={getTableHref(basePath, query, {
          [TableQueryParam.PAGE]: FIRST_PAGE,
        })}
        basePath={basePath}
        clearFiltersHref={clearFiltersHref}
        clearFiltersLabel={translateTable('filters.clear')}
        clearHref={clearSearchHref}
        clearLabel={translateTable('clearSearch')}
        filterAllLabel={translateTable('filters.all')}
        filters={toAppliedFilters({ basePath, filters, query, translateTable })}
        query={query}
        searchLabel={translate('search')}
        searchPlaceholder={translate('searchPlaceholder')}
        submitLabel={translateTable('searchSubmit')}
      />
      <TableResultCount>{resultCount}</TableResultCount>
      <DataTable
        caption={translate('title')}
        columns={columns}
        emptyAction={tableEmptyAction}
        emptyText={narrowedEmptyState?.text ?? translate('emptyText')}
        emptyTitle={narrowedEmptyState?.title ?? translate('emptyTitle')}
        rows={rows}
      />
      <TablePagination
        basePath={basePath}
        pageCount={pageCount}
        query={query}
      />
    </TableFocusProvider>
  );
}

export { TableSection };
