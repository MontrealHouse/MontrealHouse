const EMPTY_MARK = '—';

function EmptyValue({ label }) {
  return (
    <span className="text-muted">
      <span aria-hidden="true">{EMPTY_MARK}</span>
      <span className="sr-only">{label}</span>
    </span>
  );
}

export { EmptyValue };
