import { useRef } from 'react';

function useMediaSource({ multiple = false, onFilesSelect }) {
  const fileInputRef = useRef(null);

  const browse = () => {
    fileInputRef.current?.click();
  };

  const handleFilesChange = event => {
    const files = [...event.currentTarget.files];

    event.currentTarget.value = '';

    if (files.length > 0) {
      onFilesSelect(files);
    }
  };

  const fileInputProps = {
    ref: fileInputRef,
    type: 'file',
    hidden: true,
    multiple,
    onChange: handleFilesChange,
  };

  return { browse, fileInputProps };
}

export { useMediaSource };
