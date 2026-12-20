import { getTranslations } from 'next-intl/server';

import { NewsTypeForm } from '@/components/admin/news-types/news-type-form';
import { FormPageHeader } from '@/components/admin/ui/form-page-header';
import { AdminMessages } from '@/lib/admin/messages';
import { ADMIN_NEWS_TYPES_PATH } from '@/lib/admin/routes';
import { requireAdminPage } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';
import { createTypeAction } from '@/lib/news-types/create-type-action';

export async function generateMetadata() {
  const translate = await getTranslations(AdminMessages.NEWS_TYPES);

  return { title: translate('newTitle') };
}

export default async function AdminNewNewsTypePage() {
  await requireAdminPage(Permission.MANAGE_NEWS_TYPES);

  const translate = await getTranslations(AdminMessages.NEWS_TYPES);

  return (
    <div className="flex flex-col gap-layout-32">
      <FormPageHeader
        backHref={ADMIN_NEWS_TYPES_PATH}
        backLabel={translate('back')}
        title={translate('newTitle')}
      />
      <NewsTypeForm action={createTypeAction} />
    </div>
  );
}
