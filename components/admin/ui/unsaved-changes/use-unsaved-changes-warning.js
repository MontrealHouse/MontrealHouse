import { useEffect } from 'react';

import { useUnsavedChangesContext } from '@/components/admin/ui/unsaved-changes/use-unsaved-changes-context';

function useUnsavedChangesWarning(hasUnsavedChanges) {
  const { markUnsavedChanges } = useUnsavedChangesContext();

  useEffect(() => {
    markUnsavedChanges(hasUnsavedChanges);

    return () => {
      markUnsavedChanges(false);
    };
  }, [hasUnsavedChanges, markUnsavedChanges]);
}

export { useUnsavedChangesWarning };
