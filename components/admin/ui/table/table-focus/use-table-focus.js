import { useContext } from 'react';

import { TableFocusContext } from '@/components/admin/ui/table/table-focus/table-focus-context';

const useTableFocus = () => useContext(TableFocusContext);

export { useTableFocus };
