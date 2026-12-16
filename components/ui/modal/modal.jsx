'use client';

import { useId } from 'react';

import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';
import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { IconSize } from '@/components/ui/icon/icon-size';
import { useDialog } from '@/components/ui/modal/use-dialog';

function Modal({
  children,
  closeLabel,
  descriptionId,
  icon,
  isOpen,
  onClose,
  title,
}) {
  const titleId = useId();
  const {
    dialogRef,
    handleBackdropClick,
    handleCancel,
    handleKeyDown,
    handlePointerCancel,
    handlePointerDown,
  } = useDialog({ isOpen, onClose });

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      className="m-auto w-full max-w-lg border-0 bg-white p-0 text-foreground shadow-floating [--focus-ring-color:var(--color-primary)] backdrop:bg-backdrop"
      onCancel={handleCancel}
      onClick={handleBackdropClick}
      onKeyDown={handleKeyDown}
      onPointerCancel={handlePointerCancel}
      onPointerDown={handlePointerDown}
    >
      <div className="flex flex-col gap-layout-24 p-layout-32">
        <div className="flex items-start justify-between gap-layout-16">
          <div className="flex items-center gap-layout-16">
            {icon}
            <h2 id={titleId} className="text-panel-title text-foreground">
              {title}
            </h2>
          </div>
          <Button
            variant={ButtonVariant.ICON}
            data-modal-close
            className="shrink-0 bg-white hover:not-disabled:border-primary hover:not-disabled:bg-white hover:not-disabled:text-primary"
            aria-label={closeLabel}
            onClick={onClose}
          >
            <AdminIcon name={AdminIconName.CLOSE} size={IconSize.SIZE_20} />
          </Button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

export { Modal };
