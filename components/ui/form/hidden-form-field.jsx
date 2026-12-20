import { getInputProps } from '@conform-to/react';

function HiddenFormField({ field }) {
  const { key, ...inputProps } = getInputProps(field, { type: 'hidden' });

  return <input key={key} {...inputProps} />;
}

export { HiddenFormField };
