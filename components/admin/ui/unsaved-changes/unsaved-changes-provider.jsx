'use client';

import { useTranslations } from 'next-intl';
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import { ConfirmDialog } from '@/components/admin/ui/confirm-dialog';
import { ConfirmDialogTone } from '@/components/admin/ui/confirm-dialog-tone';
import { AdminMessages } from '@/lib/admin/messages';

const BEFORE_UNLOAD_EVENT = 'beforeunload';

const UnsavedChangesContext = createContext(null);

function UnsavedChangesProvider({ children }) {
  const translate = useTranslations(AdminMessages.SHELL.namespace);
  const hasUnsavedChangesRef = useRef(false);
  const [pendingLeave, setPendingLeave] = useState(null);

  const value = useMemo(
    () => ({
      hasUnsavedChanges: () => hasUnsavedChangesRef.current,
      markUnsavedChanges: hasUnsavedChanges => {
        hasUnsavedChangesRef.current = hasUnsavedChanges;
      },
      requestLeave: leave => {
        setPendingLeave(() => leave);
      },
    }),
    []
  );

  useEffect(() => {
    const askBeforeUnload = event => {
      if (hasUnsavedChangesRef.current) {
        event.preventDefault();
      }
    };

    window.addEventListener(BEFORE_UNLOAD_EVENT, askBeforeUnload);

    return () => {
      window.removeEventListener(BEFORE_UNLOAD_EVENT, askBeforeUnload);
    };
  }, []);

  const handleStay = () => {
    setPendingLeave(null);
  };

  const handleLeave = () => {
    hasUnsavedChangesRef.current = false;
    setPendingLeave(null);
    pendingLeave();
  };

  return (
    <UnsavedChangesContext value={value}>
      {children}
      <ConfirmDialog
        confirmLabel={translate('unsavedChanges.leave')}
        entityLabel={translate('unsavedChanges.text')}
        isOpen={pendingLeave !== null}
        onClose={handleStay}
        onConfirm={handleLeave}
        title={translate('unsavedChanges.title')}
        tone={ConfirmDialogTone.WARNING}
      />
    </UnsavedChangesContext>
  );
}

const useUnsavedChangesContext = () => useContext(UnsavedChangesContext);

export { UnsavedChangesProvider, useUnsavedChangesContext };
