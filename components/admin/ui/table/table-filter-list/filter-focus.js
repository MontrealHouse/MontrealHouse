import { focusTableResultCount } from '@/components/admin/ui/table/table-result-count';

const RESULT_COUNT_TARGET = 'result-count';

const focusRequest = { target: null };

const requestFieldFocus = name => {
  focusRequest.target = name;
};

const requestResultCountFocus = () => {
  focusRequest.target = RESULT_COUNT_TARGET;
};

const restoreFilterFocus = form => {
  const { target } = focusRequest;

  if (!target) {
    return;
  }

  focusRequest.target = null;

  if (target === RESULT_COUNT_TARGET) {
    focusTableResultCount();
    return;
  }

  form?.elements.namedItem(target)?.focus();
};

export { requestFieldFocus, requestResultCountFocus, restoreFilterFocus };
