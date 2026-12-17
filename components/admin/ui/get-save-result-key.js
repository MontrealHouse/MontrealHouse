const SaveResultKey = {
  SAVED: 'panel.saved',
  NO_CHANGES: 'panel.noChanges',
};

const getSaveResultKey = ({ isDirty, isEditing, state }) => {
  const hasResult = isEditing && Boolean(state?.ok) && !isDirty;

  if (!hasResult) {
    return null;
  }

  return state.data?.hasChanges
    ? SaveResultKey.SAVED
    : SaveResultKey.NO_CHANGES;
};

export { getSaveResultKey };
