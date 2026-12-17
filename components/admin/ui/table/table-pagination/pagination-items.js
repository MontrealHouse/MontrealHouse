import { FIRST_PAGE } from '@/lib/validation/table/table-limits';

const SLOT_COUNT = 7;
const SIBLING_COUNT = 1;
const EDGE_RUN_LENGTH = SLOT_COUNT - 2;

const PaginationGap = {
  START: 'start-gap',
  END: 'end-gap',
};

const getPageRange = (start, end) =>
  Array.from({ length: end - start + 1 }, (_, index) => start + index);

const getPaginationItems = (page, pageCount) => {
  if (pageCount <= SLOT_COUNT) {
    return getPageRange(FIRST_PAGE, pageCount);
  }

  if (page < EDGE_RUN_LENGTH) {
    return [
      ...getPageRange(FIRST_PAGE, EDGE_RUN_LENGTH),
      PaginationGap.END,
      pageCount,
    ];
  }

  if (page > pageCount - EDGE_RUN_LENGTH + 1) {
    return [
      FIRST_PAGE,
      PaginationGap.START,
      ...getPageRange(pageCount - EDGE_RUN_LENGTH + 1, pageCount),
    ];
  }

  return [
    FIRST_PAGE,
    PaginationGap.START,
    ...getPageRange(page - SIBLING_COUNT, page + SIBLING_COUNT),
    PaginationGap.END,
    pageCount,
  ];
};

export { getPaginationItems };
