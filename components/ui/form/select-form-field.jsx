import { useFieldErrorText } from '@/components/ui/form/use-field-error-text';
import { Select } from '@/components/ui/select/select';

function SelectFormField({ children, field, ...props }) {
  const errorText = useFieldErrorText(field);

  return (
    <Select
      {...props}
      key={field.key}
      id={field.id}
      name={field.name}
      defaultValue={field.defaultValue}
      errorText={errorText}
    >
      {children}
    </Select>
  );
}

export { SelectFormField };
