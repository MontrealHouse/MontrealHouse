import { getInputProps } from '@conform-to/react';

import { Checkbox } from '@/components/ui/checkbox/checkbox';
import { CheckboxVariant } from '@/components/ui/checkbox/checkbox-variant';
import { getFieldDescription } from '@/components/ui/field-description';
import { FieldInlineError } from '@/components/ui/field/field-inline-error';
import { FieldMessages } from '@/components/ui/field/field-messages';
import { useFieldErrorText } from '@/components/ui/form/use-field-error-text';

function CheckboxFormField({
  description,
  field,
  label,
  variant = CheckboxVariant.NATIVE,
}) {
  const errorText = useFieldErrorText(field);
  const { key, ...inputProps } = getInputProps(field, { type: 'checkbox' });

  if (variant === CheckboxVariant.SQUARE) {
    const { errorId } = getFieldDescription({ id: field.id });

    return (
      <div key={key} className="flex flex-wrap items-baseline gap-x-layout-6">
        <Checkbox {...inputProps} label={label} variant={variant} />
        <FieldInlineError id={errorId} errorText={errorText} />
      </div>
    );
  }

  return (
    <div key={key} className="flex flex-col gap-1">
      <Checkbox {...inputProps} description={description} label={label} />
      <FieldMessages id={field.id} errorText={errorText} isErrorSpaceReserved />
    </div>
  );
}

export { CheckboxFormField };
