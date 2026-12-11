import { useRef, useState } from 'react';

import { toFileMediaName } from '@/lib/cloudinary/media-name';
import { imageFileSchema } from '@/lib/validation/media/media-file-schemas';

const UploadStatus = {
  UPLOADING: 'uploading',
  READY: 'ready',
  FAILED: 'failed',
};

const NO_UPLOADS = [];

const toName = file => file.name;
const isImageFile = file => imageFileSchema.safeParse(file).success;

const toEntry = file => ({
  id: crypto.randomUUID(),
  file,
  status: UploadStatus.UPLOADING,
  pointer: null,
});

const setStatus = (entries, id, changes) =>
  entries.map(entry => (entry.id === id ? { ...entry, ...changes } : entry));

const isBlocking = entry => entry.status === UploadStatus.UPLOADING;

const takeReadyHead = entries => {
  const firstBlocking = entries.findIndex(isBlocking);
  const head = firstBlocking === -1 ? entries : entries.slice(0, firstBlocking);
  const ready = head.filter(entry => entry.status === UploadStatus.READY);

  return { ready, rest: entries.filter(entry => !ready.includes(entry)) };
};

function useMediaUploadQueue({ onInsert }) {
  const [uploads, setUploads] = useState(NO_UPLOADS);
  const uploadsRef = useRef(uploads);

  const commit = entries => {
    const { ready, rest } = takeReadyHead(entries);

    for (const entry of ready) {
      onInsert(entry.pointer);
    }
    uploadsRef.current = rest;
    setUploads(rest);
  };

  const isPresent = (file, presentNames) => {
    const name = toFileMediaName(file);
    const isQueued = uploadsRef.current.some(
      entry => toFileMediaName(entry.file) === name
    );

    return isQueued || presentNames.has(name);
  };

  const add = (files, freeSlots, presentNames) => {
    const images = files.filter(isImageFile);
    const taken = new Set(presentNames);
    const fresh = images.filter(file => {
      if (isPresent(file, taken)) {
        return false;
      }
      taken.add(toFileMediaName(file));

      return true;
    });
    const accepted = fresh.slice(0, Math.max(freeSlots, 0));

    commit([...uploadsRef.current, ...accepted.map(toEntry)]);

    return {
      rejected: files.filter(file => !images.includes(file)).map(toName),
      duplicates: images.filter(file => !fresh.includes(file)).map(toName),
      overLimit: fresh.slice(accepted.length).map(toName),
    };
  };

  const complete = (id, pointer) => {
    commit(
      setStatus(uploadsRef.current, id, { status: UploadStatus.READY, pointer })
    );
  };

  const fail = id => {
    commit(setStatus(uploadsRef.current, id, { status: UploadStatus.FAILED }));
  };

  const retry = id => {
    const entry = uploadsRef.current.find(upload => upload.id === id);
    const others = uploadsRef.current.filter(upload => upload.id !== id);

    commit([...others, { ...entry, status: UploadStatus.UPLOADING }]);
  };

  const remove = id => {
    commit(uploadsRef.current.filter(upload => upload.id !== id));
  };

  return { uploads, add, complete, fail, retry, remove };
}

export { useMediaUploadQueue, UploadStatus };
