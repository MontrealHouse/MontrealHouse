import 'server-only';

import { audit } from '@/lib/admin/audit';
import { AuditEntity } from '@/lib/admin/audit-entity';
import { ErrorCode } from '@/lib/errors/error-code';
import { createFailure, createSuccess } from '@/lib/errors/result';
import { runSerializable } from '@/lib/helpers/run-serializable';
import { toTypeUsageFilter } from '@/lib/news-types/count-type-usage';
import { AuditAction } from '@/prisma/generated/enums';

const ID_SELECT = { id: true };

const deleteType = ({ id }, { userId }) =>
  runSerializable(async transaction => {
    const current = await transaction.newsType.findUnique({
      where: { id },
      select: ID_SELECT,
    });

    if (!current) {
      return createSuccess({ id });
    }

    const newsUsingType = await transaction.news.findFirst({
      where: toTypeUsageFilter(id),
      select: ID_SELECT,
    });

    if (newsUsingType) {
      return createFailure(ErrorCode.CONFLICT);
    }

    await transaction.newsType.delete({ where: { id }, select: ID_SELECT });
    await audit(transaction, {
      userId,
      entity: AuditEntity.NEWS_TYPE,
      entityId: id,
      action: AuditAction.DELETE,
    });

    return createSuccess({ id });
  });

export { deleteType };
