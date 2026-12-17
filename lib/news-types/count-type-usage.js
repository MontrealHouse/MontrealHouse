import 'server-only';

const DRAFT_TYPE_KEY = 'typeId';

const toTypeUsageFilter = id => ({
  OR: [{ typeId: id }, { draft: { path: [DRAFT_TYPE_KEY], equals: id } }],
});

const countTypeUsage = async (client, typeIds) => {
  const counts = await Promise.all(
    typeIds.map(id => client.news.count({ where: toTypeUsageFilter(id) }))
  );

  return new Map(typeIds.map((id, index) => [id, counts[index]]));
};

export { countTypeUsage, toTypeUsageFilter };
