import { getFormProps, useForm } from '@conform-to/react';
import { getZodConstraint, parseWithZod } from '@conform-to/zod/v4';
import { startTransition, useMemo } from 'react';

function useAppForm({ action, schema, ...options }) {
  const constraint = useMemo(() => getZodConstraint(schema), [schema]);

  const [form, fields] = useForm({
    shouldValidate: 'onBlur',
    shouldRevalidate: 'onInput',
    ...options,
    constraint,
    onValidate: ({ formData }) => parseWithZod(formData, { schema }),
    onSubmit: (event, { formData }) => {
      event.preventDefault();
      startTransition(() => action(formData));
    },
  });

  return [form, fields, getFormProps(form)];
}

export { useAppForm };
