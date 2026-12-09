import { getTranslations } from 'next-intl/server';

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
    <div className="flex flex-col gap-4">
      <h1>{translate('title')}</h1>
      <p>{translate('description')}</p>
    </div>
  );
}
