import { useFieldErrorText } from '@/components/ui/form/use-field-error-text';
import { Input } from '@/components/ui/input/input';

function FormField({ field, ...props }) {
  const errorText = useFieldErrorText(field);

  return (
    <Input
      {...props}
      key={field.key}
      id={field.id}
      name={field.name}
      defaultValue={field.defaultValue}
      required={field.required}
      errorText={errorText}
      isErrorSpaceReserved
    />
  );
}

export { FormField };
