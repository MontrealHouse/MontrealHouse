import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';

import { AccountForm } from '@/components/admin/accounts/account-form';
import { FormPageHeader } from '@/components/admin/ui/form-page-header';
import { getAccount } from '@/lib/accounts/queries';
import { updateAccountAction } from '@/lib/accounts/update-account-action';
import { AdminMessages } from '@/lib/admin/messages';
import { ADMIN_ACCOUNTS_PATH } from '@/lib/admin/routes';
import { requireAdminPage } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';
import { AccountField } from '@/lib/validation/accounts/account-field';
import { accountUpdateSchema } from '@/lib/validation/accounts/account-form-schema';
import { AdminRole } from '@/prisma/generated/enums';

const idSchema = accountUpdateSchema.shape[AccountField.ID];

const findAccount = id =>
  idSchema.safeParse(id).success ? getAccount(id) : null;

export async function generateMetadata() {
  const translate = await getTranslations(AdminMessages.ACCOUNTS);

  return { title: translate('editTitle') };
}

export default async function AdminAccountPage({ params }) {
  await requireAdminPage(Permission.MANAGE_ACCOUNTS);

  const { id } = await params;
  const account = await findAccount(id);

  if (!account) {
    notFound();
  }

  const translate = await getTranslations(AdminMessages.ACCOUNTS);
  const isSuperadmin = account.role === AdminRole.SUPERADMIN;

  return (
    <div className="flex flex-col gap-6">
      <FormPageHeader
        backHref={ADMIN_ACCOUNTS_PATH}
        backLabel={translate('back')}
        title={translate('editTitle')}
        subtitle={account.email}
      />
      {isSuperadmin ? (
        <div className="flex flex-col gap-2">
          <dl>
            <dt>{translate('fields.role')}</dt>
            <dd>{translate('roles.superadmin')}</dd>
          </dl>
          <p>{translate('managedByServer')}</p>
        </div>
      ) : (
        <AccountForm action={updateAccountAction} record={account} />
      )}
    </div>
  );
}
