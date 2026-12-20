import { getFieldDescription } from '@/components/ui/field-description';
import { cn } from '@/lib/cn';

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
  const errorClassName = cn(
    'mt-layout-4 flex items-center gap-layout-8 text-fine text-foreground',
    isErrorSpaceReserved && 'min-h-lh'
  );

  return (
    <>
      {helperText ? (
        <p id={helperId} className="mt-layout-8 text-fine text-muted">
          {helperText}
        </p>
      ) : null}
      {hasErrorArea ? (
        <p
          id={errorId}
          role={errorRole}
          aria-live={errorLive}
          className={errorClassName}
        >
          {errorText ? (
            <span
              aria-hidden="true"
              className="size-layout-8 shrink-0 bg-primary"
            />
          ) : null}
          {errorText}
        </p>
      ) : null}
    </>
  );
}

export { FieldMessages };
