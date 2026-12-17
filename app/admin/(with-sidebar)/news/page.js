import { getFormatter, getTranslations } from 'next-intl/server';
import Link from 'next/link';

import { getNewsColumns } from '@/components/admin/news/news-columns';
import { getNewsFilters } from '@/components/admin/news/news-filters';
import { OUTLINE_ACTION_LINK_CLASSES } from '@/components/admin/ui/action-classes';
import { ListPageHeader } from '@/components/admin/ui/list-page-header';
import { TableSection } from '@/components/admin/ui/table/table-section';
import { AdminMessages } from '@/lib/admin/messages';
import { ADMIN_NEW_NEWS_PATH, ADMIN_NEWS_PATH } from '@/lib/admin/routes';
import { requireAdminPage } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';
import { getTypeOptions } from '@/lib/news-types/get-type-options';
import { getNewsRows } from '@/lib/news/get-news-rows';
import { newsListQuerySchema } from '@/lib/validation/news/news-list-query-schema';

export async function generateMetadata() {
  const t = await getTranslations(AdminMessages.NEWS_LIST);

  return { title: t('title') };
}

export default async function AdminNewsListPage({ searchParams }) {
  await requireAdminPage(Permission.MANAGE_NEWS);

  const requestedQuery = newsListQuerySchema.parse(await searchParams);
  const [t, tableT, format, typeOptions, { pageCount, query, rows, total }] =
    await Promise.all([
      getTranslations(AdminMessages.NEWS_LIST),
      getTranslations(AdminMessages.TABLE),
      getFormatter({ locale: AdminMessages.NEWS_LIST.locale }),
      getTypeOptions(),
      getNewsRows(requestedQuery),
    ]);

  return (
    <div className="flex flex-col gap-layout-32">
      <ListPageHeader
        title={t('title')}
        description={t('description')}
        createHref={ADMIN_NEW_NEWS_PATH}
        createLabel={t('newItem')}
      />
      <TableSection
        basePath={ADMIN_NEWS_PATH}
        columns={getNewsColumns({ format, t, tableT })}
        emptyAction={
          <Link
            href={ADMIN_NEW_NEWS_PATH}
            className={OUTLINE_ACTION_LINK_CLASSES}
          >
            {t('newItem')}
          </Link>
        }
        filters={getNewsFilters({ t, tableT, typeOptions })}
        pageCount={pageCount}
        query={query}
        rows={rows}
        t={t}
        total={total}
      />
    </div>
  );
}
