const PublicationBlocker = {
  UPLOADING: 'uploading',
  UNSAVED: 'unsaved',
  INCOMPLETE: 'incomplete',
  TYPE_INCOMPLETE: 'typeIncomplete',
};

const getPublicationBlocker = ({
  hasUnsavedChanges,
  isIncomplete,
  hasIncompleteType,
  isUploading,
}) => {
  if (isUploading) {
    return PublicationBlocker.UPLOADING;
  }
  if (hasUnsavedChanges) {
    return PublicationBlocker.UNSAVED;
  }
  if (isIncomplete) {
    return PublicationBlocker.INCOMPLETE;
  }

  return hasIncompleteType ? PublicationBlocker.TYPE_INCOMPLETE : null;
};

export { getPublicationBlocker, PublicationBlocker };
