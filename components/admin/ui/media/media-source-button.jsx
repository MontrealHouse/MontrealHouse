import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { IconSize } from '@/components/ui/icon/icon-size';
import { cn } from '@/lib/cn';

const BUTTON_CLASS =
  'group flex min-h-layout-48 w-full items-center gap-layout-12 border border-dashed border-overlay bg-white px-layout-16 py-layout-12 text-start transition-colors duration-control ease-smooth hover:border-primary disabled:cursor-not-allowed disabled:border-line disabled:bg-grey disabled:text-muted';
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
  const iconClassName = hasError ? 'text-error' : 'text-primary';

  return (
    <button
      type="button"
      aria-describedby={describedBy}
      disabled={disabled}
      onClick={onClick}
      className={cn(BUTTON_CLASS, hasError && ERROR_CLASS, className)}
    >
      <AdminIcon
        name={icon}
        size={IconSize.SIZE_20}
        className={cn(iconClassName, 'group-disabled:text-muted')}
      />
      <span className="text-functional whitespace-nowrap">{label}</span>
      {note ? (
        <span
          id={noteId}
          aria-hidden
          className="ms-auto min-w-0 truncate text-fine text-muted"
        >
          {note}
        </span>
      ) : null}
    </button>
  );
}

export { MediaSourceButton };
