import { Prisma } from '@/prisma/generated/client';

const LIKE_WILDCARDS = /[\\%_]/g;

const escapeLikeWildcards = value => value.replace(LIKE_WILDCARDS, '\\$&');

const toContainsFilter = search => ({
  contains: escapeLikeWildcards(search),
  mode: Prisma.QueryMode.insensitive,
});

export { toContainsFilter };
