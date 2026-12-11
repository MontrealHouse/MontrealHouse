const ImageFileType = {
  JPEG: 'image/jpeg',
  PNG: 'image/png',
  WEBP: 'image/webp',
};

const ImageFormat = {
  JPEG: 'jpg',
  PNG: 'png',
  WEBP: 'webp',
};

const MAX_IMAGE_MEBIBYTES = 10;

const IMAGE_FILE_POLICY = {
  fileTypes: Object.values(ImageFileType),
  formats: Object.values(ImageFormat),
  maxMebibytes: MAX_IMAGE_MEBIBYTES,
  accept: Object.values(ImageFileType).join(','),
};

export { IMAGE_FILE_POLICY };
