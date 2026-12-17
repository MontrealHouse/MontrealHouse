import 'server-only';

import { audit } from '@/lib/admin/audit';
import { AuditEntity } from '@/lib/admin/audit-entity';
import { ErrorCode } from '@/lib/errors/error-code';
import { createFailure, createSuccess } from '@/lib/errors/result';
import { runSerializable } from '@/lib/helpers/run-serializable';
import {
  FIRST_POSITION,
  toOrderSignature,
  TYPE_ORDER,
} from '@/lib/news-types/type-positions';
import { AuditAction } from '@/prisma/generated/enums';

const MISSING_INDEX = -1;
const ROW_SELECT = { id: true, order: true, updatedAt: true };

const toMovedRows = (rows, from, to) =>
  rows.toSpliced(from, 1).toSpliced(to, 0, rows[from]);

const findRenumberedRows = rows =>
  rows
    .map((row, index) => ({ ...row, nextOrder: index + FIRST_POSITION }))
    .filter(({ order, nextOrder }) => order !== nextOrder);

const writeOrders = async (transaction, rows) => {
  for (const { id, nextOrder, updatedAt } of rows) {
    await transaction.newsType.update({
      where: { id },
      data: { order: nextOrder, updatedAt },
      select: { id: true },
    });
  }
};

const isStale = (rows, { orderSignature, position }) =>
  orderSignature !== toOrderSignature(rows.map(row => row.id)) ||
  position > rows.length;

const moveType = ({ id, orderSignature, position }, { userId }) =>
  runSerializable(async transaction => {
    const rows = await transaction.newsType.findMany({
      select: ROW_SELECT,
      orderBy: TYPE_ORDER,
    });
    const from = rows.findIndex(row => row.id === id);

    if (from === MISSING_INDEX) {
      return createFailure(ErrorCode.NOT_FOUND);
    }

    if (isStale(rows, { orderSignature, position })) {
      return createFailure(ErrorCode.CONFLICT);
    }

    const to = position - FIRST_POSITION;

    if (to === from) {
      return createSuccess({ hasChanges: false });
    }

    await writeOrders(
      transaction,
      findRenumberedRows(toMovedRows(rows, from, to))
    );
    await audit(transaction, {
      userId,
      entity: AuditEntity.NEWS_TYPE,
      entityId: id,
      action: AuditAction.UPDATE,
      diff: {
        order: { from: from + FIRST_POSITION, to: to + FIRST_POSITION },
      },
    });

    return createSuccess({ hasChanges: true });
  });

export { moveType };
