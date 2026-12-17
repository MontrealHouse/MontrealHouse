import { getTranslations } from 'next-intl/server';

import { getTableHref } from '@/components/admin/ui/table/table-href';
import { PageNumberLink } from '@/components/admin/ui/table/table-pagination/page-number-link';
import { PaginationFocus } from '@/components/admin/ui/table/table-pagination/pagination-focus';
import { getPaginationItems } from '@/components/admin/ui/table/table-pagination/pagination-items';
import { PreviousNextLink } from '@/components/admin/ui/table/table-pagination/previous-next-link';
import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';
import { AdminMessages } from '@/lib/admin/messages';
import { FIRST_PAGE } from '@/lib/validation/table/table-query';
import { TableQueryParam } from '@/lib/validation/table/table-query-param';

const GAP_MARK = '…';

async function TablePagination({ basePath, pageCount, query }) {
  if (pageCount <= FIRST_PAGE) {
    return null;
  }

  const t = await getTranslations(AdminMessages.TABLE);
  const page = query[TableQueryParam.PAGE];
  const getPageHref = number =>
    getTableHref(basePath, query, { [TableQueryParam.PAGE]: number });
  const previousHref = page > FIRST_PAGE ? getPageHref(page - 1) : null;
  const nextHref = page < pageCount ? getPageHref(page + 1) : null;

  return (
    <nav aria-label={t('pagination')} className="flex justify-end">
      <PaginationFocus key={page} />
      <ul className="flex flex-wrap items-center gap-layout-8">
        <li>
          <PreviousNextLink
            href={previousHref}
            icon={AdminIconName.CHEVRON_LEFT}
            label={t('previousPage')}
          />
        </li>
        {getPaginationItems(page, pageCount).map(item =>
          typeof item === 'number' ? (
            <li key={item}>
              <PageNumberLink
                href={getPageHref(item)}
                isCurrent={item === page}
                label={t('page', { page: item })}
                number={item}
              />
            </li>
          ) : (
            <li
              key={item}
              aria-hidden="true"
              className="inline-flex min-w-layout-44 justify-center text-functional text-muted"
            >
              {GAP_MARK}
            </li>
          )
        )}
        <li>
          <PreviousNextLink
            href={nextHref}
            icon={AdminIconName.CHEVRON_RIGHT}
            label={t('nextPage')}
          />
        </li>
      </ul>
    </nav>
  );
}

export { TablePagination };
