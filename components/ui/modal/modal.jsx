'use client';

import { useId } from 'react';

import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { useDialog } from '@/components/ui/modal/use-dialog';

function Modal({
  children,
  closeLabel,
  descriptionId,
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
      className="w-full max-w-lg border p-0"
      onCancel={handleCancel}
      onClick={handleBackdropClick}
      onKeyDown={handleKeyDown}
      onPointerCancel={handlePointerCancel}
      onPointerDown={handlePointerDown}
    >
      <div className="flex flex-col gap-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <h2 id={titleId}>{title}</h2>
          <Button
            variant={ButtonVariant.ICON}
            data-modal-close
            aria-label={closeLabel}
            onClick={onClose}
          >
            <span aria-hidden="true">×</span>
          </Button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

export { Modal };
