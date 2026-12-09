import { getFieldDescription } from '@/components/ui/field/field-description';
import { FieldFrame } from '@/components/ui/field/field-frame';
import { useControlId } from '@/components/ui/field/use-control-id';

function Input({
  'aria-describedby': describedBy,
  className,
  errorText,
  helperText,
  id,
  isErrorSpaceReserved,
  label,
  requirementLabel,
  ...props
}) {
  const controlId = useControlId(id);
  const { descriptionIds } = getFieldDescription({
    describedBy,
    errorText,
    helperText,
    id: controlId,
  });
  const isInvalid = errorText ? true : undefined;

  return (
    <FieldFrame
      className={className}
      id={controlId}
      errorText={errorText}
      helperText={helperText}
      isErrorSpaceReserved={isErrorSpaceReserved}
      label={label}
      requirementLabel={requirementLabel}
    >
      <input
        {...props}
        id={controlId}
        aria-invalid={isInvalid}
        aria-describedby={descriptionIds}
        className="min-h-11 border px-3"
      />
    </FieldFrame>
  );
}

export { Input };
