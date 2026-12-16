const SEPARATOR = '· ';

function FieldInlineError({ errorText, id }) {
  return (
    <span id={id} aria-live="polite" className="text-fine">
      {errorText ? (
        <>
          <span aria-hidden="true">{SEPARATOR}</span>
          {errorText}
        </>
      ) : null}
    </span>
  );
}

export { FieldInlineError };
