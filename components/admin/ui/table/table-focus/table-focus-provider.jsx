'use client';

import { useMemo, useRef } from 'react';

import { TableFocusContext } from '@/components/admin/ui/table/table-focus/table-focus-context';

const RESULT_COUNT_TARGET = 'result-count';

function TableFocusProvider({ children }) {
  const requestRef = useRef(null);
  const resultCountRef = useRef(null);

  const value = useMemo(() => {
    const focusResultCount = () => {
      resultCountRef.current?.focus();
    };

    return {
      focusResultCount,
      registerResultCount: element => {
        resultCountRef.current = element;
      },
      requestFieldFocus: name => {
        requestRef.current = name;
      },
      requestResultCountFocus: () => {
        requestRef.current = RESULT_COUNT_TARGET;
      },
      restoreFocus: form => {
        const target = requestRef.current;

        if (!target) {
          return;
        }

        requestRef.current = null;

        if (target === RESULT_COUNT_TARGET) {
          focusResultCount();
          return;
        }

        form?.elements.namedItem(target)?.focus();
      },
    };
  }, []);

  return <TableFocusContext value={value}>{children}</TableFocusContext>;
}

export { TableFocusProvider };
