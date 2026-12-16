'use client';

import { useId } from 'react';

import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { useDialog } from '@/components/ui/modal/use-dialog';
import { cn } from '@/lib/cn';

function Modal({
  children,
  className,
  closeClassName,
  closeLabel,
  contentClassName,
  descriptionId,
  headerClassName,
  isOpen,
  lockScroll,
  onClose,
  onClosed,
  opener,
  title,
  titleClassName,
}) {
  const titleId = useId();
  const {
    dialogRef,
    handleBackdropClick,
    handleCancel,
    handleKeyDown,
    handlePointerCancel,
    handlePointerDown,
  } = useDialog({ isOpen, lockScroll, onClose, opener });

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      className={cn('w-full max-w-lg border p-0', className)}
      onCancel={handleCancel}
      onClick={handleBackdropClick}
      onClose={onClosed}
      onKeyDown={handleKeyDown}
      onPointerCancel={handlePointerCancel}
      onPointerDown={handlePointerDown}
    >
      <div className={cn('flex flex-col gap-4 p-6', contentClassName)}>
        <div
          className={cn(
            'flex items-start justify-between gap-4',
            headerClassName
          )}
        >
          <h2 id={titleId} className={titleClassName}>
            {title}
          </h2>
          <Button
            variant={ButtonVariant.ICON}
            className={closeClassName}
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
