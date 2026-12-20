import { getFieldDescription } from '@/components/ui/field-description';
import { FieldFrame } from '@/components/ui/field/field-frame';
import { FieldVariant } from '@/components/ui/field/field-variant';
import { useControlId } from '@/components/ui/use-control-id';
import { cn } from '@/lib/cn';
import { requireEntry } from '@/lib/helpers/require-entry';

import styles from './input.module.css';

const INPUT_CLASSES = {
  [FieldVariant.BOXED]:
    'min-h-layout-44 w-full border border-overlay bg-white px-layout-16 text-functional text-foreground transition-colors duration-control ease-smooth placeholder:text-muted hover:border-primary focus:border-primary disabled:cursor-not-allowed disabled:opacity-45 aria-invalid:border-s-3 aria-invalid:border-primary',
  [FieldVariant.UNDERLINE]:
    'min-h-layout-44 w-full bg-transparent py-layout-6 text-input text-foreground outline-none placeholder:text-muted',
};

function Input({
  'aria-describedby': describedBy,
  className,
  errorText,
  helperText,
  id,
  isErrorSpaceReserved,
  label,
  requirementLabel,
  variant = FieldVariant.BOXED,
  ...props
}) {
  const controlId = useControlId(id);
  const isUnderline = variant === FieldVariant.UNDERLINE;
  const supportedHelperText = isUnderline ? undefined : helperText;
  const { descriptionIds } = getFieldDescription({
    describedBy,
    errorText,
    helperText: supportedHelperText,
    id: controlId,
  });
  const isInvalid = errorText ? true : undefined;
  const inputClassName = cn(
    requireEntry(INPUT_CLASSES, variant, 'field variant'),
    isUnderline && styles.underline,
    isUnderline && isInvalid && styles.invalid
  );

  return (
    <FieldFrame
      className={className}
      id={controlId}
      errorText={errorText}
      helperText={supportedHelperText}
      isErrorSpaceReserved={isErrorSpaceReserved}
      label={label}
      requirementLabel={requirementLabel}
      variant={variant}
    >
      <input
        {...props}
        id={controlId}
        aria-invalid={isInvalid}
        aria-describedby={descriptionIds}
        className={inputClassName}
      />
    </FieldFrame>
  );
}

export { Input };
