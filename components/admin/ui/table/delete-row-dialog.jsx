'use client';

import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useActionState, useEffect, useId, useRef } from 'react';

import { TEXT_ACTION_CLASS } from '@/components/admin/ui/action-classes';
import { ConfirmDialog } from '@/components/admin/ui/confirm-dialog';
import { ConfirmDialogTone } from '@/components/admin/ui/confirm-dialog-tone';
import { useTableFocus } from '@/components/admin/ui/table/table-focus/use-table-focus';
import { Alert } from '@/components/ui/alert/alert';
import { AlertVariant } from '@/components/ui/alert/alert-variant';
import { AdminMessages } from '@/lib/admin/messages';
import { cn } from '@/lib/cn';
import { ErrorCode } from '@/lib/errors/error-code';
import { isFailure } from '@/lib/errors/result';
import { ERROR_MESSAGES_NAMESPACE } from '@/lib/i18n/error-messages';

const renderDeleteAlert = (
  errorCode,
  { translateErrors, onReload, translate }
) => {
  if (errorCode === ErrorCode.CONFLICT) {
    return (
      <Alert variant={AlertVariant.WARNING}>
        <p>{translate('deleteConflictTitle')}</p>
        <p>{translate('deleteConflictText')}</p>
        <button
          type="button"
          className={cn(TEXT_ACTION_CLASS, 'self-start')}
          onClick={onReload}
        >
          {translate('reloadList')}
        </button>
      </Alert>
    );
  }

  return errorCode ? (
    <Alert variant={AlertVariant.WARNING}>{translateErrors(errorCode)}</Alert>
  ) : null;
};

function DeleteRowDialog({ action, dialog, fields, onClose }) {
  const translate = useTranslations(AdminMessages.ROW_ACTIONS.namespace);
  const translateErrors = useTranslations(ERROR_MESSAGES_NAMESPACE);
  const router = useRouter();
  const { focusResultCount } = useTableFocus();
  const formId = useId();
  const isSubmittedRef = useRef(false);
  const [state, formAction, isPending] = useActionState(action, null);
  const errorCode = isFailure(state) ? state.code : null;
  const isConflict = errorCode === ErrorCode.CONFLICT;

  useEffect(() => {
    const submittedRef = isSubmittedRef;

    return () => {
      if (submittedRef.current) {
        focusResultCount();
      }
    };
  }, [focusResultCount]);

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
    translateErrors,
    onReload: handleReload,
    translate,
  });

  return (
    <>
      <form id={formId} action={formAction} onSubmit={handleSubmit}>
        {fields}
      </form>
      <ConfirmDialog
        alert={deleteAlert}
        confirmLabel={translate('delete')}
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
