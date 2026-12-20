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

const FIRST_CHOICE_INDEX = 0;
const DIALOG_CLASS =
  'm-auto border-0 bg-white text-foreground shadow-floating [--focus-ring-color:var(--color-primary)] backdrop:bg-overlay';
const CONTENT_CLASS = 'gap-layout-24 p-layout-32';
const HEADER_CLASS = 'gap-layout-16';
const TITLE_CLASS =
  'flex items-center gap-layout-16 text-panel-title text-foreground';
const CLOSE_CLASS =
  'shrink-0 bg-white hover:not-disabled:border-primary hover:not-disabled:bg-white hover:not-disabled:text-primary';
const CLOSE_ICON = (
  <AdminIcon name={AdminIconName.CLOSE} size={IconSize.SIZE_20} />
);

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
  choices = null,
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

  const cancelButton = (
    <Button
      variant={ButtonVariant.OUTLINE}
      size={ButtonSize.SMALL}
      className={OUTLINE_ACTION_CLASS}
      data-modal-initial-focus
      onClick={onClose}
    >
      {translateConfirm('cancel')}
    </Button>
  );
  const confirmButtons = (choices ?? [{ label: confirmLabel }]).map(
    ({ label, name, value }, index) => {
      const isFirst = index === FIRST_CHOICE_INDEX;
      const variant = isFirst ? ButtonVariant.SOLID : ButtonVariant.OUTLINE;
      const actionClass = isFirst
        ? toneStyle.confirmClassName
        : OUTLINE_ACTION_CLASS;

      return (
        <Button
          key={label}
          type={confirmType}
          form={formId}
          name={name}
          value={value}
          variant={variant}
          size={ButtonSize.SMALL}
          className={actionClass}
          disabled={isConfirmUnavailable}
          isPending={isConfirmPending}
          onClick={onConfirm}
        >
          {label}
        </Button>
      );
    }
  );

  return (
    <Modal
      className={DIALOG_CLASS}
      closeClassName={CLOSE_CLASS}
      closeIcon={CLOSE_ICON}
      closeLabel={translateShell('closeDialog')}
      contentClassName={CONTENT_CLASS}
      descriptionId={descriptionId}
      headerClassName={HEADER_CLASS}
      isOpen={isOpen}
      onClose={onClose}
      title={
        <>
          {toneIcon}
          {title}
        </>
      }
      titleClassName={TITLE_CLASS}
    >
      <div
        id={descriptionId}
        className="flex flex-col gap-layout-8 text-functional text-foreground"
      >
        <p>{entityLabel}</p>
        {children}
      </div>
      {alert}
      {choices ? (
        <div className="flex flex-col gap-layout-12">
          {confirmButtons}
          {cancelButton}
        </div>
      ) : (
        <div className="flex flex-wrap justify-end gap-layout-12">
          {cancelButton}
          {confirmButtons}
        </div>
      )}
    </Modal>
  );
}

export { ConfirmDialog };
