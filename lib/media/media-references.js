import 'server-only';

import { db, Prisma } from '@/lib/db';
import { ImagePointerField } from '@/lib/validation/media/image-pointer-field';

const DRAFT_COLUMN = 'draft';
const POINTER_COLUMN_SUFFIX = 'PublicId';

const KNOWN_POINTER_COLUMNS = [
  { table: 'News', model: 'news', column: DRAFT_COLUMN },
  {
    table: 'NewsMedia',
    model: 'newsMedia',
    column: ImagePointerField.PUBLIC_ID,
  },
];

const collectDraftPointers = (value, pointers) => {
  if (value === null || typeof value !== 'object') {
    return;
  }

  if (typeof value[ImagePointerField.PUBLIC_ID] === 'string') {
    pointers.add(value[ImagePointerField.PUBLIC_ID]);
  }

  for (const nested of Object.values(value)) {
    collectDraftPointers(nested, pointers);
  }
};

const collectPointers = (value, pointers) => {
  if (typeof value === 'string') {
    pointers.add(value);
    return;
  }

  collectDraftPointers(value, pointers);
};

const readModelPointers = async (transaction, { model, columns }, pointers) => {
  const rows = await transaction[model].findMany({
    select: Object.fromEntries(columns.map(column => [column, true])),
  });

  for (const row of rows) {
    for (const column of columns) {
      collectPointers(row[column], pointers);
    }
  }
};

const readMediaReferences = () =>
  db.$transaction(
    async transaction => {
      const pointers = new Set();

      const columnsByModel = Map.groupBy(
        KNOWN_POINTER_COLUMNS,
        known => known.model
      );

      for (const [model, knownColumns] of columnsByModel) {
        const columns = knownColumns.map(known => known.column);

        await readModelPointers(transaction, { model, columns }, pointers);
      }

      return pointers;
    },
    { isolationLevel: Prisma.TransactionIsolationLevel.RepeatableRead }
  );

const isKnownPointerColumn = ({ table, column }) =>
  KNOWN_POINTER_COLUMNS.some(
    known => known.table === table && known.column === column
  );

const findUnknownPointerColumns = async () => {
  const columns = await db.$queryRaw`
    SELECT table_name AS "table", column_name AS "column"
    FROM information_schema.columns
    WHERE table_schema = current_schema()
      AND (
        column_name = ${ImagePointerField.PUBLIC_ID}
        OR column_name LIKE ${`%${POINTER_COLUMN_SUFFIX}`}
        OR column_name = ${DRAFT_COLUMN}
      )
  `;

  return columns.filter(column => !isKnownPointerColumn(column));
};

export { findUnknownPointerColumns, readMediaReferences };
