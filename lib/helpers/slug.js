import { MAX_SLUG_LENGTH } from '@/lib/validation/character-limits';

const COMBINING_MARKS = /\p{M}+/gu;
const NON_SLUG_CHARACTERS = /[^a-z0-9]+/g;
const EDGE_HYPHENS = /^-+|-+$/g;
const WORD_SEPARATOR = '-';
const NOT_FOUND = -1;

const truncateAtWord = slug => {
  if (slug.length <= MAX_SLUG_LENGTH) {
    return slug;
  }

  const lastBreak = slug.lastIndexOf(WORD_SEPARATOR, MAX_SLUG_LENGTH);

  return lastBreak === NOT_FOUND
    ? slug.slice(0, MAX_SLUG_LENGTH)
    : slug.slice(0, lastBreak);
};

const toSlug = text =>
  truncateAtWord(
    text
      .normalize('NFKD')
      .replace(COMBINING_MARKS, '')
      .toLowerCase()
      .replace(NON_SLUG_CHARACTERS, WORD_SEPARATOR)
      .replace(EDGE_HYPHENS, '')
  );

export { toSlug };
