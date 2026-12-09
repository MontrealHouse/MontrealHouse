import { getFieldDescription } from '@/components/ui/field/field-description';
import { FieldLabel } from '@/components/ui/field/field-label';
import { FieldMessages } from '@/components/ui/field/field-messages';
import { cn } from '@/lib/cn';

function FieldFrame({
  children,
  className,
  errorText,
  helperText,
  id,
  isErrorSpaceReserved = false,
  isFormField = true,
  label,
  requirementLabel,
}) {
  const { labelId } = getFieldDescription({ id });

  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <FieldLabel id={labelId} htmlFor={id} isFormField={isFormField}>
          {label}
        </FieldLabel>
        {requirementLabel ? <span>{requirementLabel}</span> : null}
      </div>
      {children}
      <FieldMessages
        id={id}
        errorText={errorText}
        helperText={helperText}
        isErrorSpaceReserved={isErrorSpaceReserved}
      />
    </div>
  );
}

export { FieldFrame };
