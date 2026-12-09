import { getTranslations } from 'next-intl/server';

import { HOME_MESSAGES } from '@/lib/admin/messages';
import { requireAdminPage } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';

export async function generateMetadata() {
  const t = await getTranslations(HOME_MESSAGES);

  return { title: t('title') };
}

export default async function AdminHomePage() {
  await requireAdminPage(Permission.VIEW_OVERVIEW);
  const t = await getTranslations(HOME_MESSAGES);

  return (
    <div className="flex flex-col gap-4">
      <h1>{t('title')}</h1>
      <p>{t('description')}</p>
    </div>
  );
}
