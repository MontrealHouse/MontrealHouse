import { getTranslations } from 'next-intl/server';

import { StatusMessage } from '@/components/admin/layout/status-message';
import { NOT_FOUND_PAGE_MESSAGES, SHELL_MESSAGES } from '@/lib/admin/messages';

export default async function AdminNotFound() {
  const [t, shellT] = await Promise.all([
    getTranslations(NOT_FOUND_PAGE_MESSAGES),
    getTranslations(SHELL_MESSAGES),
  ]);

  return (
    <StatusMessage
      title={t('title')}
      description={t('description')}
      backLabel={shellT('backToAdmin')}
    />
  );
}
