import { useEffect, useRef, useState } from 'react';

import { MediaUploadError } from '@/components/admin/ui/media/media-upload-error';
import { uploadFile } from '@/lib/cloudinary/direct-upload';
import { ErrorCode } from '@/lib/errors/error-code';
import { MediaFileErrorKey } from '@/lib/validation/media/media-file-error-key';
import { imageFileSchema } from '@/lib/validation/media/media-file-schemas';

const IDLE_STATE = {
  upload: null,
  uploadError: null,
  errorCode: null,
  failedFileName: null,
};

const UPLOAD_FAILURE = { uploadError: MediaUploadError.FAILED };

const FILE_ERRORS = {
  [MediaFileErrorKey.WRONG_TYPE]: MediaUploadError.WRONG_TYPE,
  [MediaFileErrorKey.TOO_LARGE]: MediaUploadError.TOO_LARGE,
};

const toFileFailure = error => ({
  uploadError: FILE_ERRORS[error.issues[0]?.message] ?? MediaUploadError.FAILED,
});

const toUploadFailure = result =>
  result.code === ErrorCode.UNAUTHENTICATED
    ? { errorCode: result.code }
    : UPLOAD_FAILURE;

const toFailedState = (fileName, failure) => ({
  ...IDLE_STATE,
  ...failure,
  failedFileName: fileName,
});

function useMediaUpload({
  initialFile = null,
  folder,
  onComplete,
  onError,
  onUploadingChange,
}) {
  const [state, setState] = useState(IDLE_STATE);
  const controllerRef = useRef(null);
  const callbacksRef = useRef({ onComplete, onError, onUploadingChange });

  useEffect(() => {
    callbacksRef.current = { onComplete, onError, onUploadingChange };
  });

  useEffect(
    () => () => {
      if (!controllerRef.current) {
        return;
      }

      controllerRef.current.abort();
      controllerRef.current = null;
      callbacksRef.current.onUploadingChange?.(false);
    },
    []
  );

  const finish = nextState => {
    controllerRef.current = null;
    setState(nextState);
    callbacksRef.current.onUploadingChange?.(false);
  };

  const reset = () => {
    finish(IDLE_STATE);
  };

  const failWith = (fileName, failure) => {
    finish(toFailedState(fileName, failure));
    callbacksRef.current.onError?.(failure);
  };

  const cancel = () => {
    controllerRef.current?.abort();
    reset();
  };

  const start = async file => {
    const fileResult = imageFileSchema.safeParse(file);

    controllerRef.current?.abort();

    if (!fileResult.success) {
      failWith(file.name, toFileFailure(fileResult.error));
      return;
    }

    const controller = new AbortController();
    const isCurrent = () => controllerRef.current === controller;
    const handleProgress = progress => {
      if (isCurrent()) {
        setState(current => ({
          ...current,
          upload: { ...current.upload, progress },
        }));
      }
    };

    controllerRef.current = controller;
    callbacksRef.current.onUploadingChange?.(true);
    setState({
      ...IDLE_STATE,
      upload: { fileName: file.name, fileSize: file.size, progress: 0 },
    });

    try {
      const result = await uploadFile({
        file,
        folder,
        signal: controller.signal,
        onProgress: handleProgress,
      });

      if (!isCurrent()) {
        return;
      }

      if (!result.ok) {
        failWith(file.name, toUploadFailure(result));
        return;
      }

      finish(IDLE_STATE);
      callbacksRef.current.onComplete(result.data);
    } catch {
      if (isCurrent()) {
        failWith(file.name, UPLOAD_FAILURE);
      }
    }
  };

  const startRef = useRef(start);

  useEffect(() => {
    startRef.current = start;
  });

  useEffect(() => {
    if (initialFile) {
      startRef.current(initialFile);
    }
  }, [initialFile]);

  return { ...state, start, cancel, reset };
}

export { useMediaUpload };
