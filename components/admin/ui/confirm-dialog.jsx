import { useTranslations } from 'next-intl';
import { useId } from 'react';

import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Modal } from '@/components/ui/modal/modal';
import { AdminMessages } from '@/lib/admin/messages';

function ConfirmDialog({
  alert,
  children,
  confirmLabel,
  confirmVariant = ButtonVariant.OUTLINE,
  entityLabel,
  formId,
  isConfirmPending = false,
  isConfirmUnavailable = false,
  isOpen,
  onClose,
  onConfirm,
  title,
}) {
  const translateConfirm = useTranslations(AdminMessages.CONFIRM.namespace);
  const translateShell = useTranslations(AdminMessages.SHELL.namespace);
  const descriptionId = useId();
  const confirmType = formId ? 'submit' : 'button';

  return (
    <Modal
      closeLabel={translateShell('closeDialog')}
      descriptionId={descriptionId}
      isOpen={isOpen}
      onClose={onClose}
      title={title}
    >
      <div id={descriptionId} className="flex flex-col gap-2">
        <p>{entityLabel}</p>
        {children}
      </div>
      {alert}
      <div className="flex flex-wrap justify-end gap-3">
        <Button
          variant={ButtonVariant.OUTLINE}
          data-modal-initial-focus
          onClick={onClose}
        >
          {translateConfirm('cancel')}
        </Button>
        <Button
          type={confirmType}
          form={formId}
          variant={confirmVariant}
          disabled={isConfirmUnavailable}
          isPending={isConfirmPending}
          onClick={onConfirm}
        >
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  );
}

export { ConfirmDialog };
