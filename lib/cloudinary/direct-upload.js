import { ADMIN_CLOUDINARY_SIGN_PATH } from '@/lib/admin/routes';
import { Origin } from '@/lib/cloudinary/origin';
import { createSuccess } from '@/lib/errors/result';
import { ImagePointerField } from '@/lib/validation/media/image-pointer-field';
import { imagePointerSchema } from '@/lib/validation/media/image-pointer-schemas';

const getUploadUrl = cloudName =>
  `${Origin.API}/v1_1/${cloudName}/image/upload`;

const requestSignature = async ({ folder, signal }) => {
  const response = await fetch(ADMIN_CLOUDINARY_SIGN_PATH, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ folder }),
    signal,
  });

  return response.json();
};

const toUploadBody = (file, { apiKey, signature, params }) => {
  const body = new FormData();

  body.append('file', file);
  body.append('api_key', apiKey);
  body.append('signature', signature);
  for (const [name, value] of Object.entries(params)) {
    body.append(name, value);
  }

  return body;
};

const sendFile = ({ url, body, signal, onProgress }) =>
  new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();
    const handleAbort = () => request.abort();
    const handleProgressEvent = event => {
      if (event.lengthComputable) {
        onProgress(event.loaded / event.total);
      }
    };

    request.upload.addEventListener('progress', handleProgressEvent);
    request.addEventListener('load', () => resolve(request.response));
    request.addEventListener('error', () =>
      reject(new Error('The file transfer failed'))
    );
    request.addEventListener('abort', () =>
      reject(new Error('The file transfer was cancelled'))
    );
    request.addEventListener('loadend', () =>
      signal.removeEventListener('abort', handleAbort)
    );
    signal.addEventListener('abort', handleAbort, { once: true });
    request.responseType = 'json';
    request.open('POST', url);
    request.send(body);
  });

const toImagePointer = response => {
  const result = imagePointerSchema.safeParse({
    [ImagePointerField.PUBLIC_ID]: response?.public_id,
    [ImagePointerField.WIDTH]: response?.width,
    [ImagePointerField.HEIGHT]: response?.height,
  });

  return result.success ? result.data : null;
};

const uploadFile = async ({ file, folder, signal, onProgress }) => {
  const signing = await requestSignature({ folder, signal });

  if (!signing.ok) {
    return signing;
  }

  signal.throwIfAborted();

  const response = await sendFile({
    url: getUploadUrl(signing.data.cloudName),
    body: toUploadBody(file, signing.data),
    signal,
    onProgress,
  });
  const pointer = toImagePointer(response);

  if (!pointer) {
    throw new Error('The file service returned no usable file');
  }

  return createSuccess(pointer);
};

export { uploadFile };
