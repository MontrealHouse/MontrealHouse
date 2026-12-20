'use client';

import { useTableFocus } from '@/components/admin/ui/table/table-focus/use-table-focus';

function TableResultCount({ children }) {
  const tableFocus = useTableFocus();

  return (
    <p
      ref={tableFocus?.registerResultCount}
      role="status"
      tabIndex={-1}
      className="text-functional text-muted"
    >
      {children}
    </p>
  );
}

export { TableResultCount };
