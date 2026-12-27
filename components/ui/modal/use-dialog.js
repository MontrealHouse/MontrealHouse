import { useEffect, useRef } from 'react';

import { getFocusableElements, trapFocus } from '@/lib/ui/focus';

const INITIAL_FOCUS_SELECTOR = '[data-modal-initial-focus]';
const CLOSE_BUTTON_SELECTOR = '[data-modal-close]';

const focusDialog = dialog => {
  const focusable = getFocusableElements(dialog);
  const target =
    focusable.find(element => element.matches(INITIAL_FOCUS_SELECTOR)) ??
    focusable.find(element => !element.matches(CLOSE_BUTTON_SELECTOR)) ??
    focusable.at(0);

  target?.focus();
};

function useDialog({ isOpen, onClose, opener, shouldLockScroll }) {
  const dialogRef = useRef(null);
  const openerRef = useRef(null);
  const isBackdropPointerDownRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return undefined;
    }

    const pageStyle = document.documentElement.style;
    const previousOverflow = pageStyle.overflow;
    const isScrollLocked = isOpen && shouldLockScroll;
    const closeAndRestoreFocus = () => {
      if (dialog.open) {
        dialog.close();
      }

      if (isScrollLocked) {
        pageStyle.overflow = previousOverflow;
      }

      openerRef.current?.focus?.({ preventScroll: true });
      openerRef.current = null;
    };

    if (isOpen && !dialog.open) {
      openerRef.current = opener ?? document.activeElement;
      dialog.showModal();
      if (isScrollLocked) {
        pageStyle.overflow = 'hidden';
      }
      focusDialog(dialog);
    } else if (!isOpen) {
      closeAndRestoreFocus();
    }

    return closeAndRestoreFocus;
  }, [isOpen, opener, shouldLockScroll]);

  function handleCancel(event) {
    event.preventDefault();
    onClose();
  }

  function handlePointerDown(event) {
    isBackdropPointerDownRef.current = event.target === event.currentTarget;
  }

  function handlePointerCancel() {
    isBackdropPointerDownRef.current = false;
  }

  function handleBackdropClick(event) {
    const isBackdropClick =
      isBackdropPointerDownRef.current && event.target === event.currentTarget;

    isBackdropPointerDownRef.current = false;

    if (isBackdropClick) {
      onClose();
    }
  }

  function handleKeyDown(event) {
    trapFocus(event, event.currentTarget);
  }

  return {
    dialogRef,
    handleBackdropClick,
    handleCancel,
    handleKeyDown,
    handlePointerCancel,
    handlePointerDown,
  };
}

export { useDialog };
