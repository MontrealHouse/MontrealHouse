import { getTranslations } from 'next-intl/server';

import { AccountForm } from '@/components/admin/accounts/account-form';
import { FormPageHeader } from '@/components/admin/ui/form-page-header';
import { createAccountAction } from '@/lib/accounts/create-account-action';
import { AdminMessages } from '@/lib/admin/messages';
import { getPageMetadata } from '@/lib/admin/page-metadata';
import { ADMIN_ACCOUNTS_PATH } from '@/lib/admin/routes';
import { requireAdminPage } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';

export async function generateMetadata() {
  return getPageMetadata(AdminMessages.ACCOUNTS, 'newTitle');
}

export default async function AdminNewAccountPage() {
  await requireAdminPage(Permission.MANAGE_ACCOUNTS);

  const translate = await getTranslations(AdminMessages.ACCOUNTS);

  return (
    <div className="flex flex-col gap-layout-32">
      <FormPageHeader
        backHref={ADMIN_ACCOUNTS_PATH}
        backLabel={translate('back')}
        title={translate('newTitle')}
      />
      <AccountForm action={createAccountAction} />
    </div>
  );
}
