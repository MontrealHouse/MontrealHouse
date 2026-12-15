'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from 'react';

import { LeadEntry } from '@/lib/validation/leads/lead-entry';

const STANDALONE_LEAD_ENTRY = {
  entry: LeadEntry.CALLBACK,
  open: () => undefined,
  register: () => () => undefined,
};

const LeadEntryContext = createContext(null);

function LeadEntryProvider({ children }) {
  const [entry, setEntry] = useState(LeadEntry.CALLBACK);
  const handlerRef = useRef(null);

  const open = useCallback(kind => {
    setEntry(kind);
    handlerRef.current?.(kind);
  }, []);

  const register = useCallback(handler => {
    handlerRef.current = handler;

    return () => {
      handlerRef.current = null;
    };
  }, []);

  const value = useMemo(
    () => ({ entry, open, register }),
    [entry, open, register]
  );

  return (
    <LeadEntryContext.Provider value={value}>
      {children}
    </LeadEntryContext.Provider>
  );
}

const useLeadEntry = () =>
  useContext(LeadEntryContext) ?? STANDALONE_LEAD_ENTRY;

export { LeadEntryProvider, useLeadEntry };
