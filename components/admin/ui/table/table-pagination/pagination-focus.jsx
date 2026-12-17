'use client';

import { useEffect } from 'react';

import { useTableFocus } from '@/components/admin/ui/table/table-focus/use-table-focus';

function PaginationFocus() {
  const { restoreFocus } = useTableFocus();

  useEffect(() => {
    restoreFocus();
  }, [restoreFocus]);

  return null;
}

export { PaginationFocus };
