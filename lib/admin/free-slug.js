import 'server-only';

import { MAX_SLUG_LENGTH } from '@/lib/validation/character-limits';

const FIRST_SLUG_SUFFIX = 2;
const SLUG_SEPARATOR = '-';
const TRAILING_SEPARATORS = /-+$/u;

const toNumberedSlug = (slug, suffix) => {
  const ending = `${SLUG_SEPARATOR}${suffix}`;
  const base = slug
    .slice(0, MAX_SLUG_LENGTH - ending.length)
    .replace(TRAILING_SEPARATORS, '');

  return `${base}${ending}`;
};

const isSlugTaken = async (client, model, slug) =>
  (await client[model].count({ where: { slug } })) > 0;

const findFreeSlug = async (client, model, slug) => {
  if (!(await isSlugTaken(client, model, slug))) {
    return slug;
  }

  for (let suffix = FIRST_SLUG_SUFFIX; ; suffix += 1) {
    const candidate = toNumberedSlug(slug, suffix);

    if (!(await isSlugTaken(client, model, candidate))) {
      return candidate;
    }
  }
};

export { findFreeSlug };
