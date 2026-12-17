import 'server-only';

import { revalidatePath } from 'next/cache';

import { audit } from '@/lib/admin/audit';
import { ErrorCode } from '@/lib/errors/error-code';
import { createFailure, createSuccess } from '@/lib/errors/result';
import { runSerializable } from '@/lib/helpers/run-serializable';
import { AuditAction, PublishStatus } from '@/prisma/generated/enums';

const NO_ROWS_DELETED = 0;
const DELETE_CHECK_SELECT = { status: true, version: true };

const isDeletable = (current, version) =>
  current.version === version && current.status !== PublishStatus.PUBLISHED;

const deleteEntity = async (entity, { id, version }, { userId }) => {
  const result = await runSerializable(async transaction => {
    const current = await transaction[entity.model].findUnique({
      where: { id },
      select: DELETE_CHECK_SELECT,
    });

    if (!current) {
      return createSuccess({ id });
    }

    if (!isDeletable(current, version)) {
      return createFailure(ErrorCode.CONFLICT);
    }

    const { count } = await transaction[entity.model].deleteMany({
      where: { id, version },
    });

    if (count === NO_ROWS_DELETED) {
      return createFailure(ErrorCode.CONFLICT);
    }

    await audit(transaction, {
      userId,
      entity: entity.auditEntity,
      entityId: id,
      action: AuditAction.DELETE,
    });

    return createSuccess({ id });
  });

  if (result.ok) {
    revalidatePath(entity.adminPath);
    entity.revalidatePaths?.(id);
  }

  return result;
};

export { deleteEntity };
