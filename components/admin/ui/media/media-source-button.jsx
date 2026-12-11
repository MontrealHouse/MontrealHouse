import { Icon } from '@/components/ui/icon/icon';
import { IconSize } from '@/components/ui/icon/icon-size';
import { cn } from '@/lib/cn';

const BUTTON_CLASS =
  'group flex min-h-brand-48 w-full items-center gap-brand-12 rounded-16 border border-line bg-white px-brand-16 py-brand-12 text-start transition-colors duration-control ease-smooth hover:border-muted disabled:cursor-not-allowed disabled:border-line disabled:bg-paper disabled:text-muted';
const ERROR_CLASS = 'border-error hover:border-error';

function MediaSourceButton({
  'aria-describedby': describedBy,
  className,
  disabled = false,
  hasError = false,
  icon,
  label,
  note,
  noteId,
  onClick,
}) {
  const iconClassName = hasError ? 'text-error' : 'text-blue';

  return (
    <button
      type="button"
      aria-describedby={describedBy}
      disabled={disabled}
      onClick={onClick}
      className={cn(BUTTON_CLASS, hasError && ERROR_CLASS, className)}
    >
      <Icon
        name={icon}
        size={IconSize.SIZE_20}
        className={cn(iconClassName, 'group-disabled:text-muted')}
      />
      <span className="text-functional whitespace-nowrap">{label}</span>
      {note ? (
        <span
          id={noteId}
          aria-hidden
          className="ms-auto min-w-0 truncate text-field-message text-muted"
        >
          {note}
        </span>
      ) : null}
    </button>
  );
}

export { MediaSourceButton };
