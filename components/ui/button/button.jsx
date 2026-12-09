import { cn } from '@/lib/cn';

function Button({
  children,
  className,
  disabled,
  isPending = false,
  type = 'button',
  ...props
}) {
  const isDisabled = disabled || isPending;

  return (
    <button
      {...props}
      type={type}
      disabled={isDisabled}
      aria-busy={isPending}
      className={cn(
        'inline-flex min-h-11 items-center justify-center border px-4 disabled:cursor-not-allowed disabled:opacity-60',
        className
      )}
    >
      {children}
    </button>
  );
}

export { Button };
