'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';

import { TEXT_ACTION_CLASSES } from '@/components/admin/ui/action-classes';
import { Alert } from '@/components/ui/alert/alert';
import { AlertVariant } from '@/components/ui/alert/alert-variant';
import { AdminMessages } from '@/lib/admin/messages';
import { cn } from '@/lib/cn';

const ACTION_CLASS = cn(TEXT_ACTION_CLASSES, 'self-start');

const reloadPage = () => {
  window.location.reload();
};

function SaveConflict({ currentHref, hasUnsavedChanges }) {
  const translate = useTranslations(AdminMessages.FORM.namespace);

  return (
    <Alert variant={AlertVariant.WARNING}>
      <p>{translate('conflict.title')}</p>
      {hasUnsavedChanges ? (
        <>
          <p>{translate('conflict.textUnsaved')}</p>
          <Link
            href={currentHref}
            target="_blank"
            rel="noopener noreferrer"
            className={ACTION_CLASS}
          >
            {translate('conflict.openCurrent')}
            <span className="sr-only"> {translate('conflict.newTab')}</span>
          </Link>
        </>
      ) : (
        <>
          <p>{translate('conflict.text')}</p>
          <button type="button" className={ACTION_CLASS} onClick={reloadPage}>
            {translate('conflict.reload')}
          </button>
        </>
      )}
    </Alert>
  );
}

export { SaveConflict };
