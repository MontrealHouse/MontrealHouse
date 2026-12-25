import 'server-only';

import { hasChanges, toUpdateDiff } from '@/lib/admin/entity/content-diff';
import { retryOnUniqueConflict } from '@/lib/admin/entity/retry-on-unique-conflict';
import { runMutation } from '@/lib/admin/entity/run-mutation';
import { findFreeSlug } from '@/lib/admin/free-slug';
import { Prisma } from '@/lib/db';
import { ErrorCode } from '@/lib/errors/error-code';
import {
  createFailure,
  createFieldFailure,
  createValidationFailure,
} from '@/lib/errors/result';
import { toSlug } from '@/lib/helpers/slug';
import { findPublicationErrors } from '@/lib/validation/publication-schemas';
import { UnpublishErrorKey } from '@/lib/validation/unpublish-error-key';
import { UnpublishField } from '@/lib/validation/unpublish-field';
import { VersionKeptOnUnpublish } from '@/lib/validation/version-kept-on-unpublish';
import { PublishStatus } from '@/prisma/generated/enums';

const NO_SLUG_CHANGE = { data: {}, diff: {} };

const toDateChange = (from, to) => ({
  from: from?.toISOString() ?? null,
  to: to.toISOString(),
});

const toRowsChange = (entity, content) => ({
  data: entity.toData(content),
  translations: entity.toTranslations(content),
  lists: entity.toLists?.(content),
});

const toDraftChange = (current, after) => {
  const isBackToLive =
    current.draftContent !== null &&
    !hasChanges(toUpdateDiff(current.liveContent, after));

  return { data: { draft: isBackToLive ? Prisma.DbNull : after } };
};

const decideUpdate = async ({ entity, transaction }, current, submitted) => {
  const refusal = await entity.checkUpdate?.(transaction, current, submitted);

  if (refusal) {
    return refusal;
  }

  const filled =
    entity.fillDefaultTexts?.(submitted, current.content) ?? submitted;
  const after = entity.toContent(filled);
  const diff = toUpdateDiff(current.content, after);

  if (!hasChanges(diff)) {
    return null;
  }

  const change =
    current.status === PublishStatus.PUBLISHED
      ? toDraftChange(current, after)
      : toRowsChange(entity, after);

  return { ...change, diff };
};

const findPublishRefusal = async ({ entity, transaction }, content) => {
  const errors = findPublicationErrors(content, entity.publishSchema);

  if (errors.length > 0) {
    return createValidationFailure(errors);
  }

  return (await entity.checkPublish?.(transaction, content)) ?? null;
};

const toSlugChange = async ({ entity, transaction }, current, content) => {
  if (!entity.toSlugSource || current.slug) {
    return NO_SLUG_CHANGE;
  }

  const slug = await findFreeSlug(
    transaction,
    entity.model,
    toSlug(entity.toSlugSource(content))
  );

  return { data: { slug }, diff: { slug: { from: null, to: slug } } };
};

const decidePublish = async (context, current) => {
  if (current.status !== PublishStatus.DRAFT) {
    return createFailure(ErrorCode.CONFLICT);
  }

  const content = current.liveContent;
  const refusal = await findPublishRefusal(context, content);

  if (refusal) {
    return refusal;
  }

  const now = new Date();
  const slugChange = await toSlugChange(context, current, content);
  const firstPublishedChange = current.firstPublishedAt
    ? {}
    : { firstPublishedAt: toDateChange(null, now) };

  return {
    hasPublicChanges: true,
    data: {
      ...slugChange.data,
      status: PublishStatus.PUBLISHED,
      firstPublishedAt: current.firstPublishedAt ?? now,
      publishedAt: now,
    },
    diff: {
      status: { from: current.status, to: PublishStatus.PUBLISHED },
      ...slugChange.diff,
      ...firstPublishedChange,
      publishedAt: toDateChange(current.publishedAt, now),
    },
  };
};

const hasSavedChanges = current =>
  current.status === PublishStatus.PUBLISHED && current.draftContent !== null;

const decidePublishChanges = async (context, current) => {
  if (!hasSavedChanges(current)) {
    return createFailure(ErrorCode.CONFLICT);
  }

  const content = current.draftContent;
  const refusal = await findPublishRefusal(context, content);

  if (refusal) {
    return refusal;
  }

  const now = new Date();
  const rowsChange = toRowsChange(context.entity, content);

  return {
    ...rowsChange,
    hasPublicChanges: true,
    data: { ...rowsChange.data, draft: Prisma.DbNull, publishedAt: now },
    diff: {
      ...toUpdateDiff(current.liveContent, content),
      publishedAt: toDateChange(current.publishedAt, now),
    },
  };
};

const decideDiscardChanges = async (context, current) => {
  if (!hasSavedChanges(current)) {
    return createFailure(ErrorCode.CONFLICT);
  }

  return {
    data: { draft: Prisma.DbNull },
    diff: toUpdateDiff(current.draftContent, current.liveContent),
  };
};

const decideUnpublish = async ({ entity }, current, { keptVersion }) => {
  if (current.status !== PublishStatus.PUBLISHED) {
    return createFailure(ErrorCode.CONFLICT);
  }

  const statusDiff = {
    status: { from: current.status, to: PublishStatus.DRAFT },
  };
  const { draftContent, liveContent } = current;

  if (!draftContent) {
    return {
      hasPublicChanges: true,
      data: { status: PublishStatus.DRAFT },
      diff: statusDiff,
    };
  }

  if (keptVersion === VersionKeptOnUnpublish.PUBLISHED_VERSION) {
    return {
      hasPublicChanges: true,
      data: { status: PublishStatus.DRAFT, draft: Prisma.DbNull },
      diff: { ...statusDiff, ...toUpdateDiff(draftContent, liveContent) },
    };
  }

  if (keptVersion !== VersionKeptOnUnpublish.SAVED_CHANGES) {
    return createFieldFailure(
      UnpublishField.KEPT_VERSION,
      UnpublishErrorKey.KEPT_VERSION_REQUIRED
    );
  }

  const rowsChange = toRowsChange(entity, draftContent);

  return {
    ...rowsChange,
    hasPublicChanges: true,
    data: {
      ...rowsChange.data,
      status: PublishStatus.DRAFT,
      draft: Prisma.DbNull,
    },
    diff: { ...statusDiff, ...toUpdateDiff(liveContent, draftContent) },
  };
};

const createMutationHandler =
  decideChange =>
  (entity, { id, version, ...submitted }, { userId }) =>
    runMutation(entity, { id, version, userId }, (current, transaction) =>
      decideChange({ entity, transaction }, current, submitted)
    );

const updateEntity = createMutationHandler(decideUpdate);
const publishEntityChanges = createMutationHandler(decidePublishChanges);
const discardEntityChanges = createMutationHandler(decideDiscardChanges);
const unpublishEntity = createMutationHandler(decideUnpublish);
const publishOnce = createMutationHandler(decidePublish);

const publishEntity = (entity, mutation, session) =>
  retryOnUniqueConflict(() => publishOnce(entity, mutation, session));

export {
  discardEntityChanges,
  publishEntity,
  publishEntityChanges,
  unpublishEntity,
  updateEntity,
};
