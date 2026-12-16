import { getCollectionProps } from '@conform-to/react';

import { Chip } from '@/components/ui/chip-group/chip';
import { ChipGroup } from '@/components/ui/chip-group/chip-group';
import { useFieldErrorText } from '@/components/ui/form/use-field-error-text';

function ChipGroupFormField({ field, legend, options }) {
  const errorText = useFieldErrorText(field);
  const labels = Object.fromEntries(
    options.map(option => [option.value, option.label])
  );
  const chipProps = getCollectionProps(field, {
    type: 'radio',
    options: options.map(option => option.value),
  });

  return (
    <ChipGroup id={field.id} legend={legend} errorText={errorText}>
      {chipProps.map(({ key, ...props }) => (
        <Chip key={key ?? props.value} {...props} label={labels[props.value]} />
      ))}
    </ChipGroup>
  );
}

export { ChipGroupFormField };
