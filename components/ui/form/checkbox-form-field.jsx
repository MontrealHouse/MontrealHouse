import { getInputProps } from '@conform-to/react';

import { Checkbox } from '@/components/ui/checkbox/checkbox';
import { FieldMessages } from '@/components/ui/field/field-messages';
import { useFieldErrorText } from '@/components/ui/form/use-field-error-text';

function CheckboxFormField({ description, field, label }) {
  const errorText = useFieldErrorText(field);
  const { key, ...inputProps } = getInputProps(field, { type: 'checkbox' });

  return (
    <div key={key} className="flex flex-col gap-1">
      <Checkbox {...inputProps} description={description} label={label} />
      <FieldMessages id={field.id} errorText={errorText} isErrorSpaceReserved />
    </div>
  );
}

export { CheckboxFormField };
