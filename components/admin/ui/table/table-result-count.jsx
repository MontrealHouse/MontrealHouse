const RESULT_COUNT_SELECTOR = '[data-table-result-count]';

const focusTableResultCount = () => {
  document.querySelector(RESULT_COUNT_SELECTOR)?.focus();
};

function TableResultCount({ children }) {
  return (
    <p
      data-table-result-count
      role="status"
      tabIndex={-1}
      className="text-functional text-foreground"
    >
      {children}
    </p>
  );
}

export { focusTableResultCount, TableResultCount };
