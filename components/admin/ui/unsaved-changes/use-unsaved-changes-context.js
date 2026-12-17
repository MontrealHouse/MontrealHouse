import { useContext } from 'react';

import { UnsavedChangesContext } from '@/components/admin/ui/unsaved-changes/unsaved-changes-context';

const useUnsavedChangesContext = () => useContext(UnsavedChangesContext);

export { useUnsavedChangesContext };
