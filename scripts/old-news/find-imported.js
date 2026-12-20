import { AuditEntity } from '../../lib/admin/audit-entity.js';
import { AuditAction } from '../../prisma/generated/enums.ts';

const IMPORT_MARKER_PATH = ['importedFrom', 'to', 'oldPath'];

const ImportState = {
  NEW: 'new',
  IMPORTED: 'imported',
  CONFLICT: 'conflict',
};

const ConflictReason = {
  SLUG_TAKEN: 'the address belongs to another news item',
  MARKED_ELSEWHERE: 'imported earlier under another address',
  MARKED_NEWS_MISSING: 'imported earlier, but that news item no longer exists',
};

const findMarkedNewsId = async (db, oldPath) => {
  const row = await db.auditLog.findFirst({
    where: {
      entity: AuditEntity.NEWS,
      action: AuditAction.CREATE,
      diff: { path: IMPORT_MARKER_PATH, equals: oldPath },
    },
    select: { entityId: true },
  });

  return row?.entityId ?? null;
};

const toConflict = reason => ({ state: ImportState.CONFLICT, reason });

const classifyMarked = async (db, holder, markedId) => {
  if (holder?.id === markedId) {
    return { state: ImportState.IMPORTED, newsId: markedId };
  }

  if (holder) {
    return toConflict(ConflictReason.SLUG_TAKEN);
  }

  const marked = await db.news.findUnique({
    where: { id: markedId },
    select: { id: true },
  });

  return toConflict(
    marked
      ? ConflictReason.MARKED_ELSEWHERE
      : ConflictReason.MARKED_NEWS_MISSING
  );
};

const classifyItem = async (db, { slug, oldPath }) => {
  const holder = await db.news.findUnique({
    where: { slug },
    select: { id: true },
  });
  const markedId = await findMarkedNewsId(db, oldPath);

  if (markedId) {
    return classifyMarked(db, holder, markedId);
  }

  return holder
    ? toConflict(ConflictReason.SLUG_TAKEN)
    : { state: ImportState.NEW };
};

const classifyItems = async (db, items) => {
  const classified = [];

  for (const item of items) {
    classified.push({ item, ...(await classifyItem(db, item)) });
  }

  return classified;
};

export { classifyItems, ImportState };
