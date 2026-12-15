'use client';

import { useTranslations } from 'next-intl';

import { StatusMessage } from '@/components/admin/layout/status-message';
import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { AdminMessages } from '@/lib/admin/messages';

function RenderError({ error, retry }) {
  const translate = useTranslations(AdminMessages.ERROR_PAGE.namespace);
  const translateShell = useTranslations(AdminMessages.SHELL.namespace);

  const handleRetry = () => retry();

  return (
    <StatusMessage
      title={translate('title')}
      description={translate('description')}
      backLabel={translateShell('backToAdmin')}
    >
      {error.digest ? (
        <p>{translate('digest', { digest: error.digest })}</p>
      ) : null}
      <Button
        variant={ButtonVariant.OUTLINE}
        className="self-start"
        onClick={handleRetry}
      >
        {translate('retry')}
      </Button>
    </StatusMessage>
  );
}

export { RenderError };
