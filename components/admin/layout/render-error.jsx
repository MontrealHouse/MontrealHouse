'use client';

import { useTranslations } from 'next-intl';

import { StatusMessage } from '@/components/admin/layout/status-message';
import { Button } from '@/components/ui/button/button';
import { ERROR_PAGE_MESSAGES, SHELL_MESSAGES } from '@/lib/admin/messages';

function RenderError({ error, retry }) {
  const t = useTranslations(ERROR_PAGE_MESSAGES.namespace);
  const shellT = useTranslations(SHELL_MESSAGES.namespace);

  const handleRetry = () => retry();

  return (
    <StatusMessage
      title={t('title')}
      description={t('description')}
      backLabel={shellT('backToAdmin')}
    >
      {error.digest ? <p>{t('digest', { digest: error.digest })}</p> : null}
      <Button className="self-start" onClick={handleRetry}>
        {t('retry')}
      </Button>
    </StatusMessage>
  );
}

export { RenderError };
