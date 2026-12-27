import { getTranslations } from 'next-intl/server';

import { NewsForm } from '@/components/admin/news/news-form';
import { FormPageHeader } from '@/components/admin/ui/form-page-header';
import { PublicationAction } from '@/components/admin/ui/publication-form/publication-action';
import { AdminMessages } from '@/lib/admin/messages';
import { getPageMetadata } from '@/lib/admin/page-metadata';
import { ADMIN_NEWS_PATH } from '@/lib/admin/routes';
import { requireAdminPage } from '@/lib/auth/guard';
import { hasPermission, Permission } from '@/lib/auth/permissions';
import { getTodayIsoDate } from '@/lib/helpers/iso-date';
import { TIME_ZONE } from '@/lib/i18n/time-zone';
import { getFormTypeOptions } from '@/lib/news-types/get-type-options';
import { createNewsAction } from '@/lib/news/create-news-action';

const NO_KEPT_TYPE = null;

export async function generateMetadata() {
  return getPageMetadata(AdminMessages.NEWS, 'newTitle');
}

export default async function AdminNewNewsPage() {
  const session = await requireAdminPage(Permission.MANAGE_NEWS);

  const [translate, typeOptions] = await Promise.all([
    getTranslations(AdminMessages.NEWS),
    getFormTypeOptions(NO_KEPT_TYPE),
  ]);

  return (
    <div className="flex flex-col gap-layout-32">
      <FormPageHeader
        backHref={ADMIN_NEWS_PATH}
        backLabel={translate('back')}
        title={translate('newTitle')}
      />
      <NewsForm
        actions={{ [PublicationAction.SAVE]: createNewsAction }}
        canManageTypes={hasPermission(
          session.user.role,
          Permission.MANAGE_NEWS_TYPES
        )}
        defaultPublishedOn={getTodayIsoDate(TIME_ZONE)}
        typeOptions={typeOptions}
      />
    </div>
  );
}
