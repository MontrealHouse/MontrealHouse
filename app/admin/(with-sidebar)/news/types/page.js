import { getFormatter, getTranslations } from 'next-intl/server';

import { getNewsTypeColumns } from '@/components/admin/news-types/news-type-columns';
import { getNewsTypeFilters } from '@/components/admin/news-types/news-type-filters';
import { ListPageHeader } from '@/components/admin/ui/list-page-header';
import { TableSection } from '@/components/admin/ui/table/table-section';
import { AdminMessages } from '@/lib/admin/messages';
import {
  ADMIN_NEW_NEWS_TYPE_PATH,
  ADMIN_NEWS_TYPES_PATH,
} from '@/lib/admin/routes';
import { requireAdminPage } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';
import { getTypeRows } from '@/lib/news-types/type-queries';
import { catalogListQuerySchema } from '@/lib/validation/catalog/catalog-schemas';

export async function generateMetadata() {
  const t = await getTranslations(AdminMessages.NEWS_TYPES);

  return { title: t('title') };
}

export default async function AdminNewsTypesPage({ searchParams }) {
  await requireAdminPage(Permission.MANAGE_NEWS_TYPES);

  const requestedQuery = catalogListQuerySchema.parse(await searchParams);
  const [t, tableT, format, { pageCount, positions, query, rows, total }] =
    await Promise.all([
      getTranslations(AdminMessages.NEWS_TYPES),
      getTranslations(AdminMessages.TABLE),
      getFormatter({ locale: AdminMessages.NEWS_TYPES.locale }),
      getTypeRows(requestedQuery),
    ]);

  return (
    <div className="flex flex-col gap-layout-32">
      <ListPageHeader
        title={t('title')}
        description={t('description')}
        createHref={ADMIN_NEW_NEWS_TYPE_PATH}
        createLabel={t('newType')}
      />
      <TableSection
        basePath={ADMIN_NEWS_TYPES_PATH}
        columns={getNewsTypeColumns({ format, positions, tableT, t })}
        filters={getNewsTypeFilters(tableT)}
        pageCount={pageCount}
        query={query}
        rows={rows}
        t={t}
        total={total}
      />
    </div>
  );
}
