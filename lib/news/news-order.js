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

export { NEWS_ORDER };
