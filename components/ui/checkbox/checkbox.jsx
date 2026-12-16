import { CheckboxVariant } from '@/components/ui/checkbox/checkbox-variant';
import { getFieldDescription } from '@/components/ui/field-description';
import { PEER_FOCUS_RING_CLASS } from '@/components/ui/peer-focus-ring';
import { useControlId } from '@/components/ui/use-control-id';
import { cn } from '@/lib/cn';

const SQUARE_BOX_CLASS =
  'relative size-layout-18 shrink-0 self-start border border-foreground after:absolute after:inset-layout-4 after:scale-0 after:bg-foreground after:transition-transform after:duration-control after:ease-smooth peer-checked:after:scale-100';

function Checkbox({
  'aria-describedby': describedBy,
  description,
  id,
  label,
  variant = CheckboxVariant.NATIVE,
  ...props
}) {
  const controlId = useControlId(id);
  const { descriptionIds, helperId } = getFieldDescription({
    describedBy,
    helperText: description,
    id: controlId,
  });

  if (variant === CheckboxVariant.SQUARE) {
    return (
      <label
        htmlFor={controlId}
        className="flex cursor-pointer items-baseline gap-layout-12 text-functional"
      >
        <input
          {...props}
          id={controlId}
          type="checkbox"
          aria-describedby={descriptionIds}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          className={cn(SQUARE_BOX_CLASS, PEER_FOCUS_RING_CLASS)}
        />
        <span>{label}</span>
      </label>
    );
  }

  return (
    <div className="flex items-start gap-layout-12">
      <input
        {...props}
        id={controlId}
        type="checkbox"
        aria-describedby={descriptionIds}
        className="size-4 shrink-0 cursor-pointer accent-foreground"
      />
      <div className="flex flex-col gap-layout-4">
        <label
          htmlFor={controlId}
          className="cursor-pointer text-functional text-foreground"
        >
          {label}
        </label>
        {description ? (
          <p id={helperId} className="text-fine text-muted">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}

export { Checkbox };
