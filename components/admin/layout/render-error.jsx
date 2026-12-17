'use client';

import { useTranslations } from 'next-intl';

import { StatusMessage } from '@/components/admin/layout/status-message';
import { OUTLINE_ACTION_CLASS } from '@/components/admin/ui/action-classes';
import { Button } from '@/components/ui/button/button';
import { ButtonSize } from '@/components/ui/button/button-size';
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
        <p className="text-functional text-muted">
          {translate('digest', { digest: error.digest })}
        </p>
      ) : null}
      <Button
        variant={ButtonVariant.OUTLINE}
        size={ButtonSize.SMALL}
        className={OUTLINE_ACTION_CLASS}
        onClick={handleRetry}
      >
        {translate('retry')}
      </Button>
    </StatusMessage>
  );
}

export { RenderError };
