import { getFieldDescription } from '@/components/ui/field-description';
import { FieldInlineError } from '@/components/ui/field/field-inline-error';

function ChipGroup({ children, errorText, id, legend }) {
  const { errorId } = getFieldDescription({ id });

  return (
    <fieldset className="min-w-0">
      <legend className="mb-layout-8 flex min-h-layout-18 flex-wrap items-baseline gap-x-layout-6">
        <span className="text-label uppercase">{legend}</span>
        <FieldInlineError id={errorId} errorText={errorText} />
      </legend>
      <div className="flex flex-wrap gap-layout-6">{children}</div>
    </fieldset>
  );
}

export { ChipGroup };
