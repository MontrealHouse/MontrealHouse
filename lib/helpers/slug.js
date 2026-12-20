import { MAX_SLUG_LENGTH } from '@/lib/validation/character-limits';

const COMBINING_MARKS = /\p{M}+/gu;
const NON_SLUG_CHARACTERS = /[^a-z0-9]+/g;
const EDGE_HYPHENS = /^-+|-+$/g;
const SLUG_SEPARATOR = '-';
const NOT_FOUND = -1;

const truncateAtWord = (slug, maxLength = MAX_SLUG_LENGTH) => {
  if (slug.length <= maxLength) {
    return slug;
  }

  const lastBreak = slug.lastIndexOf(SLUG_SEPARATOR, maxLength);

  return lastBreak === NOT_FOUND
    ? slug.slice(0, maxLength)
    : slug.slice(0, lastBreak);
};

const toSlug = text =>
  truncateAtWord(
    text
      .normalize('NFKD')
      .replace(COMBINING_MARKS, '')
      .toLowerCase()
      .replace(NON_SLUG_CHARACTERS, SLUG_SEPARATOR)
      .replace(EDGE_HYPHENS, '')
  );

export { SLUG_SEPARATOR, toSlug, truncateAtWord };
