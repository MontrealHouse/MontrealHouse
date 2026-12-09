import { getFieldDescription } from '@/components/ui/field/field-description';

function FieldMessages({
  errorText,
  helperText,
  id,
  isErrorSpaceReserved = false,
}) {
  const { errorId, helperId } = getFieldDescription({ id });
  const hasErrorArea = isErrorSpaceReserved || Boolean(errorText);
  const errorRole = isErrorSpaceReserved ? undefined : 'alert';
  const errorLive = isErrorSpaceReserved ? 'polite' : undefined;
  const errorClassName = isErrorSpaceReserved ? 'min-h-6' : undefined;

  return (
    <>
      {helperText ? <p id={helperId}>{helperText}</p> : null}
      {hasErrorArea ? (
        <p
          id={errorId}
          role={errorRole}
          aria-live={errorLive}
          className={errorClassName}
        >
          {errorText}
        </p>
      ) : null}
    </>
  );
}

export { FieldMessages };
