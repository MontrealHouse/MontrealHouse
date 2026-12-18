import 'server-only';

import { PublishStatus } from '@/prisma/generated/enums';

const LAST_PUBLISHED_COUNT = 1;

const isLastPublished = async (client, { status }) =>
  status === PublishStatus.PUBLISHED &&
  (await client.news.count({ where: { status: PublishStatus.PUBLISHED } })) ===
    LAST_PUBLISHED_COUNT;

export { isLastPublished };
