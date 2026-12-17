'use client';

import { useEffect } from 'react';

import { restoreFilterFocus } from '@/components/admin/ui/table/table-filter-list/filter-focus';

function PaginationFocus() {
  useEffect(() => {
    restoreFilterFocus();
  }, []);

  return null;
}

export { PaginationFocus };
