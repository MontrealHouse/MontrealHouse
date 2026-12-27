import { getFormatter, getTranslations } from 'next-intl/server';

import { getAccountColumns } from '@/components/admin/accounts/account-columns';
import { ListPageHeader } from '@/components/admin/ui/list-page-header';
import { DataTable } from '@/components/admin/ui/table/data-table';
import { TableResultCount } from '@/components/admin/ui/table/table-result-count';
import { listAccounts } from '@/lib/accounts/queries';
import { AdminMessages } from '@/lib/admin/messages';
import { getPageMetadata } from '@/lib/admin/page-metadata';
import { ADMIN_NEW_ACCOUNT_PATH } from '@/lib/admin/routes';
import { requireAdminPage } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';

export async function generateMetadata() {
  return getPageMetadata(AdminMessages.ACCOUNTS, 'title');
}

export default async function AdminAccountsPage() {
  await requireAdminPage(Permission.MANAGE_ACCOUNTS);

  const [translate, format, accounts] = await Promise.all([
    getTranslations(AdminMessages.ACCOUNTS),
    getFormatter({ locale: AdminMessages.ACCOUNTS.locale }),
    listAccounts(),
  ]);

  return (
    <div className="flex flex-col gap-layout-32">
      <ListPageHeader
        title={translate('title')}
        description={translate('description')}
        createHref={ADMIN_NEW_ACCOUNT_PATH}
        createLabel={translate('newAccount')}
      />
      <TableResultCount>
        {translate('count', { count: accounts.length })}
      </TableResultCount>
      <DataTable
        caption={translate('title')}
        columns={getAccountColumns({ format, translate })}
        rows={accounts}
      />
    </div>
  );
}
