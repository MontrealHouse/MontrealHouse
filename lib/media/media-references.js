import 'server-only';

import { db, Prisma } from '@/lib/db';
import { ImagePointerField } from '@/lib/validation/media/image-pointer-field';

const DRAFT_COLUMN = 'draft';
const POINTER_COLUMN_SUFFIX = 'PublicId';

const KNOWN_POINTER_COLUMNS = [
  { table: 'News', column: DRAFT_COLUMN },
  { table: 'NewsMedia', column: ImagePointerField.PUBLIC_ID },
];

const MODEL_BY_TABLE = {
  News: 'news',
  NewsMedia: 'newsMedia',
};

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

const toColumns = table =>
  KNOWN_POINTER_COLUMNS.filter(known => known.table === table).map(
    known => known.column
  );

const readTablePointers = async (transaction, table, pointers) => {
  const columns = toColumns(table);
  const rows = await transaction[MODEL_BY_TABLE[table]].findMany({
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

      for (const table of Object.keys(MODEL_BY_TABLE)) {
        await readTablePointers(transaction, table, pointers);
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
