import { getTranslations } from 'next-intl/server';

import { NewsForm } from '@/components/admin/news/news-form';
import { FormPageHeader } from '@/components/admin/ui/form-page-header';
import { AdminMessages } from '@/lib/admin/messages';
import { ADMIN_NEWS_PATH } from '@/lib/admin/routes';
import { requireAdminPage } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';
import { createNewsAction } from '@/lib/news/create-news-action';

export async function generateMetadata() {
  const translate = await getTranslations(AdminMessages.NEWS);

  return { title: translate('newTitle') };
}

export default async function AdminNewNewsPage() {
  await requireAdminPage(Permission.MANAGE_NEWS);

  const translate = await getTranslations(AdminMessages.NEWS);

  return (
    <div className="flex flex-col gap-layout-32">
      <FormPageHeader
        backHref={ADMIN_NEWS_PATH}
        backLabel={translate('back')}
        title={translate('newTitle')}
      />
      <NewsForm action={createNewsAction} />
    </div>
  );
}
