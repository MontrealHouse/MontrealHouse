import { useControlId } from '@/components/ui/field/use-control-id';

const DESCRIPTION_ID_SUFFIX = '-description';

function Checkbox({
  'aria-describedby': describedBy,
  description,
  id,
  label,
  ...props
}) {
  const controlId = useControlId(id);
  const descriptionId = `${controlId}${DESCRIPTION_ID_SUFFIX}`;
  const descriptionIds =
    [describedBy, description && descriptionId].filter(Boolean).join(' ') ||
    undefined;

  return (
    <div className="flex items-start gap-2">
      <input
        {...props}
        id={controlId}
        type="checkbox"
        aria-describedby={descriptionIds}
        className="mt-1 size-4 shrink-0"
      />
      <div className="flex flex-col gap-1">
        <label htmlFor={controlId}>{label}</label>
        {description ? <p id={descriptionId}>{description}</p> : null}
      </div>
    </div>
  );
}

export { Checkbox };
