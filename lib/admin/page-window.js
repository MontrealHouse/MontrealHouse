import { FIRST_PAGE, ROWS_PER_PAGE } from '@/lib/validation/table/table-limits';

const getPageWindow = (total, requestedPage) => {
  const pageCount = Math.max(FIRST_PAGE, Math.ceil(total / ROWS_PER_PAGE));
  const page = Math.min(requestedPage, pageCount);

  return { page, pageCount, skip: (page - FIRST_PAGE) * ROWS_PER_PAGE };
};

const getPageOfRows = (rows, requestedPage) => {
  const { page, pageCount, skip } = getPageWindow(rows.length, requestedPage);

  return {
    page,
    pageCount,
    rows: rows.slice(skip, skip + ROWS_PER_PAGE),
    total: rows.length,
  };
};

export { getPageOfRows, getPageWindow };
