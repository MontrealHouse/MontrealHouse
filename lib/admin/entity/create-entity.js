import 'server-only';

import { revalidatePath } from 'next/cache';
import { redirect, RedirectType } from 'next/navigation';

import { audit } from '@/lib/admin/audit';
import { toCreateDiff } from '@/lib/admin/entity/content-diff';
import { toTranslationRows } from '@/lib/admin/entity/translation-rows';
import { createSuccess } from '@/lib/errors/result';
import { runSerializable } from '@/lib/helpers/run-serializable';
import { AuditAction } from '@/prisma/generated/enums';

const NO_PREPARATION = {};

const isRefusal = decision => decision?.ok === false;

const writeEntity = (entity, content, userId) =>
  runSerializable(async transaction => {
    const preparation =
      (await entity.prepareCreate?.(transaction, content)) ?? NO_PREPARATION;

    if (isRefusal(preparation)) {
      return preparation;
    }

    const fields = { ...entity.toData(content), ...preparation };
    const translations = entity.toTranslations(content);
    const record = await transaction[entity.model].create({
      data: {
        ...fields,
        createdById: userId,
        updatedById: userId,
        translations: { create: toTranslationRows(translations) },
      },
      select: { id: true },
    });

    await audit(transaction, {
      userId,
      entity: entity.auditEntity,
      entityId: record.id,
      action: AuditAction.CREATE,
      diff: toCreateDiff({ ...fields, translations }),
    });

    return createSuccess({ id: record.id });
  });

const createEntity = async (entity, content, { userId }) => {
  const result = await writeEntity(entity, content, userId);

  if (!result.ok) {
    return result;
  }

  revalidatePath(entity.adminPath);
  redirect(entity.getPathAfterCreate(result.data.id), RedirectType.replace);
};

export { createEntity };
