import 'server-only';

import { toLookupKey } from '@/lib/helpers/lookup-key';
import { Prisma } from '@/prisma/generated/client';

const FIRST_POSITION = 1;
const ID_SEPARATOR = ',';

const TYPE_ORDER = [
  { order: Prisma.SortOrder.asc },
  { id: Prisma.SortOrder.asc },
];

const toOrderSignature = ids => toLookupKey(ids.join(ID_SEPARATOR));

const toTypePositions = ids => ({
  count: ids.length,
  orderSignature: toOrderSignature(ids),
  positionById: new Map(ids.map((id, index) => [id, index + FIRST_POSITION])),
});

const readTypePositions = async client => {
  const types = await client.newsType.findMany({
    select: { id: true },
    orderBy: TYPE_ORDER,
  });

  return toTypePositions(types.map(({ id }) => id));
};

export { FIRST_POSITION, readTypePositions, toOrderSignature, TYPE_ORDER };
