import { getTranslations } from 'next-intl/server';
import Link from 'next/link';

import { DataTable } from '@/components/admin/ui/table/data-table';
import {
  toClearFiltersHref,
  toClearOneHref,
} from '@/components/admin/ui/table/table-filter-list/clear-filters-href';
import { getTableHref } from '@/components/admin/ui/table/table-href';
import { TablePagination } from '@/components/admin/ui/table/table-pagination/table-pagination';
import { TableResultCount } from '@/components/admin/ui/table/table-result-count';
import { TableToolbar } from '@/components/admin/ui/table/table-toolbar/table-toolbar';
import { getButtonClasses } from '@/components/ui/button/button-classes';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { AdminMessages } from '@/lib/admin/messages';
import { FIRST_PAGE } from '@/lib/validation/table/table-query';
import { TableQueryParam } from '@/lib/validation/table/table-query-param';

const TEXT_LINK_CLASSES = getButtonClasses({ variant: ButtonVariant.TEXT });

const toAppliedFilters = ({ basePath, filters, query, tableT }) =>
  filters.map(filter =>
    query[filter.param]
      ? {
          ...filter,
          clearHref: toClearOneHref({ basePath, param: filter.param, query }),
          clearLabel: tableT('filters.clearOne', { label: filter.label }),
        }
      : filter
  );

const toNarrowedEmptyState = ({
  clearFiltersHref,
  clearSearchHref,
  hasFilters,
  t,
  tableT,
}) =>
  hasFilters
    ? {
        title: t('noFilterResultsTitle'),
        text: tableT('filters.noResultsText'),
        actionHref: clearFiltersHref,
        actionLabel: tableT('filters.clear'),
      }
    : {
        title: t('noResultsTitle'),
        text: tableT('noResultsText'),
        actionHref: clearSearchHref,
        actionLabel: tableT('clearSearch'),
      };

async function TableSection({
  basePath,
  columns,
  emptyAction,
  filters = [],
  pageCount,
  query,
  rows,
  t,
  total,
}) {
  const tableT = await getTranslations(AdminMessages.TABLE);
  const search = query[TableQueryParam.SEARCH];
  const clearSearchHref = search
    ? getTableHref(basePath, query, {
        [TableQueryParam.SEARCH]: '',
        [TableQueryParam.PAGE]: FIRST_PAGE,
      })
    : null;
  const count = search
    ? t('countMatching', { count: total, query: search })
    : t('count', { count: total });
  const resultCount =
    pageCount > FIRST_PAGE
      ? tableT('countWithPage', {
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
          t,
          tableT,
        })
      : null;
  const tableEmptyAction = narrowedEmptyState ? (
    <Link href={narrowedEmptyState.actionHref} className={TEXT_LINK_CLASSES}>
      {narrowedEmptyState.actionLabel}
    </Link>
  ) : (
    emptyAction
  );

  return (
    <>
      <TableToolbar
        key={getTableHref(basePath, query, {
          [TableQueryParam.PAGE]: FIRST_PAGE,
        })}
        basePath={basePath}
        clearFiltersHref={clearFiltersHref}
        clearFiltersLabel={tableT('filters.clear')}
        clearHref={clearSearchHref}
        clearLabel={tableT('clearSearch')}
        filterAllLabel={tableT('filters.all')}
        filters={toAppliedFilters({ basePath, filters, query, tableT })}
        query={query}
        searchLabel={t('search')}
        searchPlaceholder={t('searchPlaceholder')}
        submitLabel={tableT('searchSubmit')}
      />
      <TableResultCount>{resultCount}</TableResultCount>
      <DataTable
        caption={t('title')}
        columns={columns}
        emptyAction={tableEmptyAction}
        emptyText={narrowedEmptyState?.text ?? t('emptyText')}
        emptyTitle={narrowedEmptyState?.title ?? t('emptyTitle')}
        rows={rows}
      />
      <TablePagination
        basePath={basePath}
        pageCount={pageCount}
        query={query}
      />
    </>
  );
}

export { TableSection };
