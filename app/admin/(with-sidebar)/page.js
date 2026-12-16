import { getTranslations } from 'next-intl/server';

import { ListPageHeader } from '@/components/admin/ui/list-page-header';
import { AdminMessages } from '@/lib/admin/messages';
import { requireAdminPage } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';

export async function generateMetadata() {
  const translate = await getTranslations(AdminMessages.HOME);

  return { title: translate('title') };
}

export default async function AdminHomePage() {
  await requireAdminPage(Permission.VIEW_OVERVIEW);
  const translate = await getTranslations(AdminMessages.HOME);

  return (
    <ListPageHeader
      title={translate('title')}
      description={translate('description')}
    />
  );
}
