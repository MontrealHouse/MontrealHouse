import 'server-only';

import { revalidatePath } from 'next/cache';

import { audit } from '@/lib/admin/audit';
import { ErrorCode } from '@/lib/errors/error-code';
import { createFailure, createSuccess } from '@/lib/errors/result';
import { runSerializable } from '@/lib/helpers/run-serializable';
import { AuditAction } from '@/prisma/generated/enums';

const NO_ROWS_DELETED = 0;

const deleteEntity = async (entity, mutation, { userId }) => {
  const { id } = mutation;
  const { deleteGuard } = entity;
  const result = await runSerializable(async transaction => {
    const current = await transaction[entity.model].findUnique({
      where: { id },
      select: deleteGuard.select,
    });

    if (!current) {
      return createSuccess({ id });
    }

    if (!deleteGuard.isDeletable(current, mutation)) {
      return createFailure(ErrorCode.CONFLICT);
    }

    const { count } = await transaction[entity.model].deleteMany({
      where: deleteGuard.toWhere(mutation),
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
