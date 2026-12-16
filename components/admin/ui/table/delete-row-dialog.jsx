'use client';

import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useActionState, useEffect, useId, useRef } from 'react';

import { ConfirmDialog } from '@/components/admin/ui/confirm-dialog';
import { ConfirmDialogTone } from '@/components/admin/ui/confirm-dialog-tone';
import { focusTableResultCount } from '@/components/admin/ui/table/table-result-count';
import { Alert } from '@/components/ui/alert/alert';
import { AlertVariant } from '@/components/ui/alert/alert-variant';
import { AdminMessages } from '@/lib/admin/messages';
import { ErrorCode } from '@/lib/errors/error-code';

const ERRORS_NAMESPACE = 'Errors';

function DeleteRowDialog({ action, dialog, fields, onClose }) {
  const t = useTranslations(AdminMessages.ROW_ACTIONS.namespace);
  const errorsT = useTranslations(ERRORS_NAMESPACE);
  const router = useRouter();
  const formId = useId();
  const isSubmittedRef = useRef(false);
  const [state, formAction, isPending] = useActionState(action, null);
  const errorCode = state?.ok === false ? state.code : null;
  const isConflict = errorCode === ErrorCode.CONFLICT;
  const deleteAlert = errorCode ? (
    <Alert variant={AlertVariant.WARNING}>{errorsT(errorCode)}</Alert>
  ) : null;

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
