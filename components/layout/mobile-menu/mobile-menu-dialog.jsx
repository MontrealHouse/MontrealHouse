'use client';

import { useEffect, useId, useRef, useState } from 'react';

import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';
import { IconSize } from '@/components/ui/icon/icon-size';
import { useDialog } from '@/components/ui/modal/use-dialog';
import { cn } from '@/lib/cn';

import styles from './mobile-menu-dialog.module.css';

const LOCAL_LINK_SELECTOR = 'a[href]:not([target="_blank"])';

function MobileMenuDialog({
  brand,
  children,
  closeLabel,
  label,
  openLabel,
  phone,
}) {
  const dialogId = useId();
  const triggerRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const { dialogRef, handleCancel, handleKeyDown } = useDialog({
    isOpen,
    onClose: handleClose,
  });

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const trigger = triggerRef.current;
    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width === 0) {
        setIsOpen(false);
      }
    });

    observer.observe(trigger);
    return () => observer.disconnect();
  }, [isOpen]);

  function handleOpen(event) {
    event.currentTarget.focus({ preventScroll: true });
    setIsOpen(true);
  }

  function handleClose() {
    setIsOpen(false);
  }

  function handleDialogClose() {
    const trigger = triggerRef.current;
    if (trigger?.getClientRects().length === 0) {
      trigger
        .closest('header')
        ?.querySelector('nav a')
        ?.focus({ preventScroll: true });
    }
  }

  function handleLinkClick(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    if (event.target.closest(LOCAL_LINK_SELECTOR)) {
      handleClose();
    }
  }

  return (
    <>
      <Button
        ref={triggerRef}
        className="xl:hidden"
        variant={ButtonVariant.ICON}
        aria-controls={dialogId}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-label={openLabel}
        onClick={handleOpen}
      >
        <Icon name={IconName.MENU} size={IconSize.SIZE_20} />
      </Button>
      <dialog
        id={dialogId}
        ref={dialogRef}
        aria-label={label}
        className={cn(
          styles.curtain,
          'fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none scroll-pbs-header flex-col overflow-y-auto overscroll-contain bg-background text-foreground surface-dark backdrop:overflow-hidden backdrop:overscroll-contain backdrop:bg-transparent open:flex'
        )}
        onCancel={handleCancel}
        onClick={handleLinkClick}
        onClose={handleDialogClose}
        onKeyDown={handleKeyDown}
      >
        <div className="sticky inset-bs-0 z-10 flex min-h-header shrink-0 items-center gap-layout-8 bg-background px-(--page-padding) lg:gap-layout-16">
          <div className="me-auto">{brand}</div>
          {phone}
          <Button
            variant={ButtonVariant.ICON_LIGHT}
            aria-label={closeLabel}
            data-modal-initial-focus
            onClick={handleClose}
          >
            <Icon name={IconName.CLOSE} size={IconSize.SIZE_20} />
          </Button>
        </div>
        {children}
      </dialog>
    </>
  );
}

export { MobileMenuDialog };
