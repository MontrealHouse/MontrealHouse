import 'server-only';

import { revalidatePath } from 'next/cache';

import { audit } from '@/lib/admin/audit';
import { writeTranslationRows } from '@/lib/admin/entity/translation-rows';
import { ErrorCode } from '@/lib/errors/error-code';
import { createFailure, createSuccess } from '@/lib/errors/result';
import { runSerializable } from '@/lib/helpers/run-serializable';
import { AuditAction } from '@/prisma/generated/enums';

const VERSION_INCREMENT = 1;
const NO_ROWS_UPDATED = 0;

const isRefusal = decision => decision?.ok === false;

const hasVersion = ({ version }) => version !== undefined;

const isVersionStale = (current, mutation) =>
  hasVersion(mutation) && current.version !== mutation.version;

const updateRecord = async ({ transaction, entity }, mutation, data) => {
  const fields = { ...data, updatedById: mutation.userId };

  if (!hasVersion(mutation)) {
    await transaction[entity.model].update({
      where: { id: mutation.id },
      data: fields,
      select: { id: true },
    });

    return true;
  }

  const { count } = await transaction[entity.model].updateMany({
    where: { id: mutation.id, version: mutation.version },
    data: { ...fields, version: { increment: VERSION_INCREMENT } },
  });

  return count !== NO_ROWS_UPDATED;
};

const applyChange = async (context, mutation, change) => {
  const { transaction, entity } = context;
  const isWritten = await updateRecord(context, mutation, change.data);

  if (!isWritten) {
    return false;
  }

  if (change.translations) {
    await writeTranslationRows(transaction, entity.translationRows, {
      id: mutation.id,
      translations: change.translations,
    });
  }

  if (change.lists) {
    await entity.writeLists(transaction, mutation.id, change.lists);
  }

  await audit(transaction, {
    userId: mutation.userId,
    entity: entity.auditEntity,
    entityId: mutation.id,
    action: AuditAction.UPDATE,
    diff: change.diff,
  });

  return true;
};

const runMutation = async (entity, mutation, decideChange) => {
  const result = await runSerializable(async transaction => {
    const readCurrent = entity.readForUpdate ?? entity.readForEdit;
    const current = await readCurrent(transaction, mutation.id);

    if (!current) {
      return createFailure(ErrorCode.NOT_FOUND);
    }

    if (isVersionStale(current, mutation)) {
      return createFailure(ErrorCode.CONFLICT);
    }

    const change = await decideChange(current, transaction);

    if (isRefusal(change)) {
      return change;
    }

    if (
      change &&
      !(await applyChange({ transaction, entity }, mutation, change))
    ) {
      return createFailure(ErrorCode.CONFLICT);
    }

    return createSuccess({
      record: await entity.readForEdit(transaction, mutation.id),
      hasChanges: Boolean(change),
      hasPublicChanges: Boolean(change?.hasPublicChanges),
    });
  });

  if (result.ok && result.data.hasChanges) {
    revalidatePath(entity.adminPath);
    entity.revalidatePaths?.(mutation.id);
  }

  if (result.ok && result.data.hasPublicChanges) {
    entity.revalidatePublicPaths?.();
  }

  return result;
};

export { runMutation };
