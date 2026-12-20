const HASHTAG_PREFIX = '#';
const WORD_JOINER = '_';
const WHITESPACE_RUNS = /\s+/gu;

const toTypeHashtag = name =>
  `${HASHTAG_PREFIX}${name.trim().toLowerCase().replace(WHITESPACE_RUNS, WORD_JOINER)}`;

export { toTypeHashtag };
