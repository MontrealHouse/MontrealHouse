'use client';

import { useId } from 'react';

import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { useDialog } from '@/components/ui/modal/use-dialog';
import { cn } from '@/lib/cn';

const DEFAULT_CLOSE_ICON = <span aria-hidden="true">×</span>;

function Modal({
  children,
  className,
  closeClassName,
  closeIcon = DEFAULT_CLOSE_ICON,
  closeLabel,
  contentClassName,
  descriptionId,
  headerClassName,
  isOpen,
  onClose,
  onClosed,
  opener,
  shouldLockScroll,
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
  } = useDialog({ isOpen, onClose, opener, shouldLockScroll });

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
            {closeIcon}
          </Button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

export { Modal };
