import { useState } from 'react';

function useUploadStatus() {
  const [uploadingFields, setUploadingFields] = useState(() => new Set());

  const handleUploadingChange = (name, isFieldUploading) => {
    setUploadingFields(current => {
      const next = new Set(current);

      if (isFieldUploading) {
        next.add(name);
      } else {
        next.delete(name);
      }

      return next;
    });
  };

  return { isUploading: uploadingFields.size > 0, handleUploadingChange };
}

export { useUploadStatus };
