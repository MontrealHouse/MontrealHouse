import { ButtonVariant } from '@/components/ui/button/button-variant';
import { cn } from '@/lib/cn';

const DEFAULT_CLASS =
  'inline-flex min-h-11 items-center justify-center border px-4 disabled:cursor-not-allowed disabled:opacity-60';
const VARIANT_BASE_CLASS =
  'inline-flex min-h-layout-44 appearance-none items-center justify-center gap-brand-8 rounded-full border-0 bg-transparent font-sans text-button transition-[color,background-color,border-color,box-shadow,scale] duration-control ease-smooth active:not-disabled:scale-97 disabled:cursor-not-allowed disabled:opacity-45';

const VARIANT_CLASSES = {
  [ButtonVariant.OUTLINE]:
    'border border-line px-brand-16 text-ink hover:border-blue hover:text-blue',
  [ButtonVariant.TEXT]:
    '-mx-brand-8 px-brand-8 text-ink hover:text-blue focus-visible:outline-offset-0',
  [ButtonVariant.ICON]:
    'size-layout-44 border border-line bg-white p-0 text-ink hover:border-button-icon-hover-border hover:bg-info-surface',
};

const getVariantClass = variant => {
  if (variant === undefined) {
    return DEFAULT_CLASS;
  }

  if (!Object.hasOwn(VARIANT_CLASSES, variant)) {
    throw new Error(`Unknown button variant: ${variant}`);
  }

  return cn(VARIANT_BASE_CLASS, VARIANT_CLASSES[variant]);
};

function Button({
  children,
  className,
  disabled,
  isPending = false,
  type = 'button',
  variant,
  ...props
}) {
  const isDisabled = disabled || isPending;

  return (
    <button
      {...props}
      type={type}
      disabled={isDisabled}
      aria-busy={isPending}
      className={cn(getVariantClass(variant), className)}
    >
      {children}
    </button>
  );
}

export { Button };
