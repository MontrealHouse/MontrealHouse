const getFieldDescription = ({ describedBy, errorText, helperText, id }) => {
  const labelId = `${id}-label`;
  const helperId = `${id}-helper`;
  const errorId = `${id}-error`;
  const descriptionIds = [
    describedBy,
    helperText && helperId,
    errorText && errorId,
  ]
    .filter(Boolean)
    .join(' ');

  return {
    descriptionIds: descriptionIds || undefined,
    errorId,
    helperId,
    labelId,
  };
};

export { getFieldDescription };
