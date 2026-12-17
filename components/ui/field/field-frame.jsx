import { getFieldDescription } from '@/components/ui/field-description';
import { FieldInlineError } from '@/components/ui/field/field-inline-error';
import { FieldLabel } from '@/components/ui/field/field-label';
import { FieldMessages } from '@/components/ui/field/field-messages';
import { FieldVariant } from '@/components/ui/field/field-variant';
import { cn } from '@/lib/cn';

function FieldFrame({
  children,
  className,
  errorText,
  helperText,
  id,
  isErrorSpaceReserved = false,
  isFormField = true,
  isLabelHidden = false,
  label,
  requirementLabel,
  variant = FieldVariant.BOXED,
}) {
  const { errorId, labelId } = getFieldDescription({ id });

  if (variant === FieldVariant.UNDERLINE) {
    return (
      <div className={cn('flex flex-col gap-layout-6', className)}>
        <div className="flex min-h-layout-18 flex-wrap items-baseline gap-x-layout-6">
          <FieldLabel
            id={labelId}
            htmlFor={id}
            isFormField={isFormField}
            className="text-label uppercase"
          >
            {label}
          </FieldLabel>
          <FieldInlineError id={errorId} errorText={errorText} />
        </div>
        {children}
      </div>
    );
  }

  return (
    <div className={cn('flex flex-col', className)}>
      <div
        className={cn(
          'flex flex-wrap items-baseline justify-between gap-layout-12',
          isLabelHidden ? 'sr-only' : 'mb-layout-8'
        )}
      >
        <FieldLabel
          id={labelId}
          htmlFor={id}
          isFormField={isFormField}
          className="text-label text-foreground uppercase"
        >
          {label}
        </FieldLabel>
        {requirementLabel ? (
          <span className="text-fine text-muted">{requirementLabel}</span>
        ) : null}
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
