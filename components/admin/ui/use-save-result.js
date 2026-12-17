import { useState } from 'react';

const SaveResultKey = {
  SAVED: 'panel.saved',
  NO_CHANGES: 'panel.noChanges',
};

function useSaveResult({ isEditing, state }) {
  const [dismissedResult, setDismissedResult] = useState(null);
  const hasResult =
    isEditing && Boolean(state?.ok) && dismissedResult !== state;
  const changeResultKey = state?.data?.hasChanges
    ? SaveResultKey.SAVED
    : SaveResultKey.NO_CHANGES;
  const resultKey = hasResult ? changeResultKey : null;

  const handleChange = () => {
    setDismissedResult(state);
  };

  return { handleChange, resultKey };
}

export { useSaveResult };
