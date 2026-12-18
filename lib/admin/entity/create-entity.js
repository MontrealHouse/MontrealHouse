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
const NO_LISTS = {};

const isRefusal = decision => decision?.ok === false;

const writeEntity = (entity, content, userId) =>
  runSerializable(async transaction => {
    const preparation =
      (await entity.prepareCreate?.(transaction, content)) ?? NO_PREPARATION;

    if (isRefusal(preparation)) {
      return preparation;
    }

    const fields = { ...entity.toData(content), ...preparation };
    const auditFields = entity.toAuditFields?.(content) ?? fields;
    const translations = entity.toTranslations(content);
    const lists = entity.toLists?.(content) ?? NO_LISTS;
    const record = await transaction[entity.model].create({
      data: {
        ...fields,
        createdById: userId,
        updatedById: userId,
        translations: {
          create: toTranslationRows(
            translations,
            entity.translationRows.toData
          ),
        },
      },
      select: { id: true },
    });

    await entity.writeLists?.(transaction, record.id, lists);

    await audit(transaction, {
      userId,
      entity: entity.auditEntity,
      entityId: record.id,
      action: AuditAction.CREATE,
      diff: toCreateDiff({ ...auditFields, ...lists, translations }),
    });

    return createSuccess({ id: record.id });
  });

const createEntity = async (entity, content, { userId }) => {
  const result = await writeEntity(entity, content, userId);

  if (result.ok) {
    revalidatePath(entity.adminPath);
  }

  return result;
};

const redirectAfterCreate = (entity, result) => {
  if (result.ok) {
    redirect(entity.getPathAfterCreate(result.data.id), RedirectType.replace);
  }

  return result;
};

export { createEntity, redirectAfterCreate };
