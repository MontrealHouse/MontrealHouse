import { getFormatter, getTranslations } from 'next-intl/server';

import { getNewsTypeColumns } from '@/components/admin/news-types/news-type-columns';
import { getNewsTypeFilters } from '@/components/admin/news-types/news-type-filters';
import { ListPageHeader } from '@/components/admin/ui/list-page-header';
import { TableSection } from '@/components/admin/ui/table/table-section';
import { AdminMessages } from '@/lib/admin/messages';
import { getPageMetadata } from '@/lib/admin/page-metadata';
import {
  ADMIN_NEW_NEWS_TYPE_PATH,
  ADMIN_NEWS_TYPES_PATH,
} from '@/lib/admin/routes';
import { requireAdminPage } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';
import { getTypeRows } from '@/lib/news-types/type-queries';
import { catalogListQuerySchema } from '@/lib/validation/catalog/catalog-schemas';

export async function generateMetadata() {
  return getPageMetadata(AdminMessages.NEWS_TYPES, 'title');
}

export default async function AdminNewsTypesPage({ searchParams }) {
  await requireAdminPage(Permission.MANAGE_NEWS_TYPES);

  const requestedQuery = catalogListQuerySchema.parse(await searchParams);
  const [
    translate,
    translateTable,
    format,
    { pageCount, positions, query, rows, total },
  ] = await Promise.all([
    getTranslations(AdminMessages.NEWS_TYPES),
    getTranslations(AdminMessages.TABLE),
    getFormatter({ locale: AdminMessages.NEWS_TYPES.locale }),
    getTypeRows(requestedQuery),
  ]);

  return (
    <div className="flex flex-col gap-layout-32">
      <ListPageHeader
        title={translate('title')}
        description={translate('description')}
        createHref={ADMIN_NEW_NEWS_TYPE_PATH}
        createLabel={translate('newType')}
      />
      <TableSection
        basePath={ADMIN_NEWS_TYPES_PATH}
        columns={getNewsTypeColumns({
          format,
          positions,
          translateTable,
          translate,
        })}
        filters={getNewsTypeFilters(translateTable)}
        pageCount={pageCount}
        query={query}
        rows={rows}
        translate={translate}
        total={total}
      />
    </div>
  );
}
