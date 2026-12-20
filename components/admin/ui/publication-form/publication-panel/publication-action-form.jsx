import { UNAVAILABLE_ACTION_CLASS } from '@/components/admin/ui/action-classes';
import { Button } from '@/components/ui/button/button';
import { ButtonSize } from '@/components/ui/button/button-size';
import { cn } from '@/lib/cn';
import { MutationField } from '@/lib/validation/mutation-field';

function PublicationActionForm({
  action,
  'aria-describedby': ariaDescribedBy,
  children,
  className,
  disabled = false,
  id,
  isPending = false,
  isUnavailable = false,
  onClick,
  record,
  size = ButtonSize.SMALL,
  type = 'submit',
  variant,
}) {
  const buttonType = isUnavailable ? 'button' : type;
  const handleClick = isUnavailable ? undefined : onClick;
  const ariaDisabled = isUnavailable || undefined;

  return (
    <form id={id} action={action} className="flex flex-col">
      <input type="hidden" name={MutationField.ID} value={record.id} />
      <input
        type="hidden"
        name={MutationField.VERSION}
        value={record.version}
      />
      <Button
        type={buttonType}
        variant={variant}
        size={size}
        className={cn(className, UNAVAILABLE_ACTION_CLASS)}
        disabled={disabled}
        isPending={isPending}
        aria-disabled={ariaDisabled}
        aria-describedby={ariaDescribedBy}
        onClick={handleClick}
      >
        {children}
      </Button>
    </form>
  );
}

export { PublicationActionForm };
