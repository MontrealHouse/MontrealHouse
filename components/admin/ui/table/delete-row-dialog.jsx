'use client';

import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useActionState, useEffect, useId, useRef } from 'react';

import { TEXT_ACTION_CLASSES } from '@/components/admin/ui/action-classes';
import { ConfirmDialog } from '@/components/admin/ui/confirm-dialog';
import { ConfirmDialogTone } from '@/components/admin/ui/confirm-dialog-tone';
import { focusTableResultCount } from '@/components/admin/ui/table/table-result-count';
import { Alert } from '@/components/ui/alert/alert';
import { AlertVariant } from '@/components/ui/alert/alert-variant';
import { AdminMessages } from '@/lib/admin/messages';
import { cn } from '@/lib/cn';
import { ErrorCode } from '@/lib/errors/error-code';

const ERRORS_NAMESPACE = 'Errors';

const renderDeleteAlert = (errorCode, { errorsT, onReload, t }) => {
  if (errorCode === ErrorCode.CONFLICT) {
    return (
      <Alert variant={AlertVariant.WARNING}>
        <p>{t('deleteConflictTitle')}</p>
        <p>{t('deleteConflictText')}</p>
        <button
          type="button"
          className={cn(TEXT_ACTION_CLASSES, 'self-start')}
          onClick={onReload}
        >
          {t('reloadList')}
        </button>
      </Alert>
    );
  }

  return errorCode ? (
    <Alert variant={AlertVariant.WARNING}>{errorsT(errorCode)}</Alert>
  ) : null;
};

function DeleteRowDialog({ action, dialog, fields, onClose }) {
  const t = useTranslations(AdminMessages.ROW_ACTIONS.namespace);
  const errorsT = useTranslations(ERRORS_NAMESPACE);
  const router = useRouter();
  const formId = useId();
  const isSubmittedRef = useRef(false);
  const [state, formAction, isPending] = useActionState(action, null);
  const errorCode = state?.ok === false ? state.code : null;
  const isConflict = errorCode === ErrorCode.CONFLICT;

  useEffect(() => {
    const submittedRef = isSubmittedRef;

    return () => {
      if (submittedRef.current) {
        focusTableResultCount();
      }
    };
  }, []);

  const handleSubmit = () => {
    isSubmittedRef.current = true;
  };

  const handleClose = () => {
    isSubmittedRef.current = false;
    onClose();

    if (isConflict) {
      router.refresh();
    }
  };

  const handleReload = () => {
    onClose();
    router.refresh();
  };

  const deleteAlert = renderDeleteAlert(errorCode, {
    errorsT,
    onReload: handleReload,
    t,
  });

  return (
    <>
      <form id={formId} action={formAction} onSubmit={handleSubmit}>
        {fields}
      </form>
      <ConfirmDialog
        alert={deleteAlert}
        confirmLabel={t('delete')}
        tone={ConfirmDialogTone.ERROR}
        entityLabel={dialog.entityLabel}
        formId={formId}
        isConfirmPending={isPending}
        isConfirmUnavailable={isConflict}
        isOpen
        onClose={handleClose}
        title={dialog.title}
      >
        <p>{dialog.consequence}</p>
      </ConfirmDialog>
    </>
  );
}

export { DeleteRowDialog };
