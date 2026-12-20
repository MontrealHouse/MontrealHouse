import 'server-only';

import { Prisma } from '@/lib/db';

const NEWS_ORDER = [
  {
    publishedOn: {
      sort: Prisma.SortOrder.desc,
      nulls: Prisma.NullsOrder.first,
    },
  },
  { createdAt: Prisma.SortOrder.desc },
  { id: Prisma.SortOrder.desc },
];

const NEWS_ORDER_OLDEST_FIRST = [
  { publishedOn: Prisma.SortOrder.asc },
  { createdAt: Prisma.SortOrder.asc },
  { id: Prisma.SortOrder.asc },
];

export { NEWS_ORDER, NEWS_ORDER_OLDEST_FIRST };
