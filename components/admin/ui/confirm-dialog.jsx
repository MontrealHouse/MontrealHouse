import { useTranslations } from 'next-intl';
import { useId } from 'react';

import {
  DESTRUCTIVE_ACTION_CLASS,
  OUTLINE_ACTION_CLASS,
  PRIMARY_ACTION_CLASS,
} from '@/components/admin/ui/action-classes';
import { ConfirmDialogTone } from '@/components/admin/ui/confirm-dialog-tone';
import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';
import { Button } from '@/components/ui/button/button';
import { ButtonSize } from '@/components/ui/button/button-size';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { IconSize } from '@/components/ui/icon/icon-size';
import { Modal } from '@/components/ui/modal/modal';
import { AdminMessages } from '@/lib/admin/messages';
import { cn } from '@/lib/cn';
import { requireEntry } from '@/lib/helpers/require-entry';

const TONE_STYLES = {
  [ConfirmDialogTone.ERROR]: {
    icon: AdminIconName.CIRCLE_ALERT,
    iconClassName: 'bg-error-surface text-error',
    confirmClassName: DESTRUCTIVE_ACTION_CLASS,
  },
  [ConfirmDialogTone.WARNING]: {
    icon: AdminIconName.TRIANGLE_ALERT,
    iconClassName: 'bg-warning-surface text-warning',
    confirmClassName: PRIMARY_ACTION_CLASS,
  },
  [ConfirmDialogTone.INFO]: {
    icon: AdminIconName.INFO,
    iconClassName: 'bg-blush text-foreground',
    confirmClassName: PRIMARY_ACTION_CLASS,
  },
};

function ConfirmDialog({
  alert,
  children,
  confirmLabel,
  entityLabel,
  formId,
  isConfirmPending = false,
  isConfirmUnavailable = false,
  isOpen,
  onClose,
  onConfirm,
  title,
  tone,
}) {
  const translateConfirm = useTranslations(AdminMessages.CONFIRM.namespace);
  const translateShell = useTranslations(AdminMessages.SHELL.namespace);
  const descriptionId = useId();
  const confirmType = formId ? 'submit' : 'button';
  const toneStyle = requireEntry(TONE_STYLES, tone, 'confirm dialog tone');

  const toneIcon = (
    <span
      aria-hidden="true"
      className={cn(
        'flex size-layout-40 shrink-0 items-center justify-center',
        toneStyle.iconClassName
      )}
    >
      <AdminIcon name={toneStyle.icon} size={IconSize.SIZE_20} />
    </span>
  );

  return (
    <Modal
      closeLabel={translateShell('closeDialog')}
      descriptionId={descriptionId}
      icon={toneIcon}
      isOpen={isOpen}
      onClose={onClose}
      title={title}
    >
      <div
        id={descriptionId}
        className="flex flex-col gap-layout-8 text-functional text-foreground"
      >
        <p>{entityLabel}</p>
        {children}
      </div>
      {alert}
      <div className="flex flex-wrap justify-end gap-layout-12">
        <Button
          variant={ButtonVariant.OUTLINE}
          size={ButtonSize.SMALL}
          className={OUTLINE_ACTION_CLASS}
          data-modal-initial-focus
          onClick={onClose}
        >
          {translateConfirm('cancel')}
        </Button>
        <Button
          type={confirmType}
          form={formId}
          variant={ButtonVariant.SOLID}
          size={ButtonSize.SMALL}
          className={toneStyle.confirmClassName}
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
