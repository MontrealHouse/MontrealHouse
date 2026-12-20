import {
  FOLDER_SEPARATOR,
  PUBLIC_ID_ILLEGAL_PATTERN,
} from '@/lib/validation/media/image-pointer-schemas';

const UNIQUE_SUFFIX_PATTERN = /_[a-z0-9]{6}$/u;
const EXTENSION_PATTERN = /\.[^.]+$/u;
const ILLEGAL_CHARACTER = PUBLIC_ID_ILLEGAL_PATTERN.source;
const ILLEGAL_CHARACTERS_PATTERN = new RegExp(ILLEGAL_CHARACTER, 'gu');
const ILLEGAL_EDGES_PATTERN = new RegExp(
  `^${ILLEGAL_CHARACTER}+|${ILLEGAL_CHARACTER}+$`,
  'gu'
);
const ILLEGAL_REPLACEMENT = '_';

const toMediaName = publicId =>
  publicId.split(FOLDER_SEPARATOR).at(-1).replace(UNIQUE_SUFFIX_PATTERN, '');

const toFileMediaName = file =>
  file.name
    .replace(EXTENSION_PATTERN, '')
    .replace(ILLEGAL_EDGES_PATTERN, '')
    .replace(ILLEGAL_CHARACTERS_PATTERN, ILLEGAL_REPLACEMENT);

export { toFileMediaName, toMediaName };
