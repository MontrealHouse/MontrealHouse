import 'server-only';

const DRAFT_TYPE_KEY = 'typeId';

const USAGE_SELECT = { id: true, typeId: true, draft: true };

const toTypeUsageFilter = id => ({
  OR: [{ typeId: id }, { draft: { path: [DRAFT_TYPE_KEY], equals: id } }],
});

const readReferencedTypeIds = ({ typeId, draft }) => [
  typeId,
  draft?.[DRAFT_TYPE_KEY],
];

const countTypeUsage = async (client, typeIds) => {
  const news = await client.news.findMany({ select: USAGE_SELECT });
  const newsByType = new Map(typeIds.map(id => [id, new Set()]));

  for (const item of news) {
    for (const typeId of readReferencedTypeIds(item)) {
      newsByType.get(typeId)?.add(item.id);
    }
  }

  return new Map(
    [...newsByType].map(([typeId, newsIds]) => [typeId, newsIds.size])
  );
};

export { countTypeUsage, toTypeUsageFilter };
