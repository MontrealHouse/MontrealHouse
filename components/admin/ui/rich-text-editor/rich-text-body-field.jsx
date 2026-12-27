import { RichTextEditor } from '@/components/admin/ui/rich-text-editor/rich-text-editor';
import { useFieldErrorText } from '@/components/ui/form/use-field-error-text';
import {
  richTextBodySchema,
  toBodyBlocks,
} from '@/lib/validation/rich-text/rich-text-body-schemas';

const toEditorValue = fieldValue => {
  const result = richTextBodySchema.safeParse(toBodyBlocks(fieldValue));

  return result.success ? result.data : null;
};

function RichTextBodyField({
  field,
  form,
  helperText,
  label,
  lang,
  requirementLabel,
  resetKey,
}) {
  const errorText = useFieldErrorText(field);

  const handleChange = body => {
    form.update({ name: field.name, value: JSON.stringify(body) });
  };

  return (
    <>
      <input
        key={field.name}
        type="hidden"
        name={field.name}
        defaultValue={field.defaultValue}
      />
      <RichTextEditor
        key={resetKey}
        errorText={errorText}
        helperText={helperText}
        id={field.id}
        label={label}
        lang={lang}
        requirementLabel={requirementLabel}
        value={toEditorValue(field.value)}
        onChange={handleChange}
      />
    </>
  );
}

export { RichTextBodyField };
