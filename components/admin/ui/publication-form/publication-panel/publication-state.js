import { PublishStatus } from '@/prisma/generated/enums';

const PublicationState = {
  NEW: 'new',
  DRAFT: 'draft',
  PUBLISHED: 'published',
  CHANGED: 'changed',
};

const getPublicationState = record => {
  if (!record) {
    return PublicationState.NEW;
  }

  if (record.status !== PublishStatus.PUBLISHED) {
    return PublicationState.DRAFT;
  }

  return record.hasDraft
    ? PublicationState.CHANGED
    : PublicationState.PUBLISHED;
};

export { getPublicationState, PublicationState };
