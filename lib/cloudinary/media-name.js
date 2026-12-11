const FOLDER_SEPARATOR = '/';
const UNIQUE_SUFFIX_PATTERN = /_[a-z0-9]{6}$/u;
const EXTENSION_PATTERN = /\.[^.]+$/u;
const PUBLIC_ID_ILLEGAL_PATTERN = /[?&#\\%<>+]/gu;
const PUBLIC_ID_ILLEGAL_EDGES_PATTERN = /^[?&#\\%<>+]+|[?&#\\%<>+]+$/gu;
const ILLEGAL_REPLACEMENT = '_';

const toMediaName = publicId =>
  publicId.split(FOLDER_SEPARATOR).at(-1).replace(UNIQUE_SUFFIX_PATTERN, '');

const toFileMediaName = file =>
  file.name
    .replace(EXTENSION_PATTERN, '')
    .replace(PUBLIC_ID_ILLEGAL_EDGES_PATTERN, '')
    .replace(PUBLIC_ID_ILLEGAL_PATTERN, ILLEGAL_REPLACEMENT);

export { toFileMediaName, toMediaName };
