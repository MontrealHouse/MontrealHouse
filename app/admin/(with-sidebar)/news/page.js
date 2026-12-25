import { getFormatter, getTranslations } from 'next-intl/server';
import Link from 'next/link';

import { getNewsColumns } from '@/components/admin/news/news-columns';
import { getNewsFilters } from '@/components/admin/news/news-filters';
import { OUTLINE_ACTION_LINK_CLASS } from '@/components/admin/ui/action-classes';
import { ListPageHeader } from '@/components/admin/ui/list-page-header';
import { TableSection } from '@/components/admin/ui/table/table-section';
import { AdminMessages } from '@/lib/admin/messages';
import { getPageMetadata } from '@/lib/admin/page-metadata';
import { ADMIN_NEW_NEWS_PATH, ADMIN_NEWS_PATH } from '@/lib/admin/routes';
import { requireAdminPage } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';
import { getTypeOptions } from '@/lib/news-types/get-type-options';
import { getNewsRows } from '@/lib/news/get-news-rows';
import { newsListQuerySchema } from '@/lib/validation/news/news-list-query-schema';

export async function generateMetadata() {
  return getPageMetadata(AdminMessages.NEWS_LIST, 'title');
}

export default async function AdminNewsListPage({ searchParams }) {
  await requireAdminPage(Permission.MANAGE_NEWS);

  const requestedQuery = newsListQuerySchema.parse(await searchParams);
  const [
    translate,
    translateNews,
    translateTable,
    format,
    typeOptions,
    { pageCount, query, rows, total },
  ] = await Promise.all([
    getTranslations(AdminMessages.NEWS_LIST),
    getTranslations(AdminMessages.NEWS),
    getTranslations(AdminMessages.TABLE),
    getFormatter({ locale: AdminMessages.NEWS_LIST.locale }),
    getTypeOptions(),
    getNewsRows(requestedQuery),
  ]);

  return (
    <div className="flex flex-col gap-layout-32">
      <ListPageHeader
        title={translate('title')}
        description={translate('description')}
        createHref={ADMIN_NEW_NEWS_PATH}
        createLabel={translate('newItem')}
      />
      <TableSection
        basePath={ADMIN_NEWS_PATH}
        columns={getNewsColumns({ format, translate, translateTable })}
        emptyAction={
          <Link
            href={ADMIN_NEW_NEWS_PATH}
            className={OUTLINE_ACTION_LINK_CLASS}
          >
            {translate('newItem')}
          </Link>
        }
        filters={getNewsFilters({
          translate,
          translateNews,
          translateTable,
          typeOptions,
        })}
        pageCount={pageCount}
        query={query}
        rows={rows}
        translate={translate}
        total={total}
      />
    </div>
  );
}
