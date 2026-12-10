import { getFieldDescription } from '@/components/ui/field-description';
import { useControlId } from '@/components/ui/use-control-id';

function Checkbox({
  'aria-describedby': describedBy,
  description,
  id,
  label,
  ...props
}) {
  const controlId = useControlId(id);
  const { descriptionIds, helperId } = getFieldDescription({
    describedBy,
    helperText: description,
    id: controlId,
  });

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
        {description ? <p id={helperId}>{description}</p> : null}
      </div>
    </div>
  );
}

export { Checkbox };
