import { getTranslations } from 'next-intl/server';

import { StatusMessage } from '@/components/admin/layout/status-message';
import { AdminMessages } from '@/lib/admin/messages';

export default async function AdminForbidden() {
  const [translate, translateShell] = await Promise.all([
    getTranslations(AdminMessages.FORBIDDEN_PAGE),
    getTranslations(AdminMessages.SHELL),
  ]);

  return (
    <StatusMessage
      title={translate('title')}
      description={translate('description')}
      backLabel={translateShell('backToAdmin')}
    />
  );
}
