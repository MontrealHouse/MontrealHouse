import { ButtonVariant } from '@/components/ui/button/button-variant';
import { cn } from '@/lib/cn';
import { requireEntry } from '@/lib/helpers/require-entry';

const DEFAULT_CLASS =
  'inline-flex min-h-11 items-center justify-center border px-4 disabled:cursor-not-allowed disabled:opacity-60';
const VARIANT_BASE_CLASS =
  'inline-flex min-h-layout-44 appearance-none items-center justify-center gap-layout-8 border-0 bg-transparent font-sans text-button transition-[color,background-color,border-color,box-shadow,scale] duration-control ease-smooth active:not-disabled:scale-97 disabled:cursor-not-allowed disabled:opacity-45';

const VARIANT_CLASSES = {
  [ButtonVariant.OUTLINE]:
    'border border-line px-layout-16 text-foreground hover:border-primary hover:text-primary',
  [ButtonVariant.TEXT]:
    '-mx-layout-8 px-layout-8 text-foreground hover:text-primary focus-visible:outline-offset-0',
  [ButtonVariant.ICON]:
    'size-layout-44 border border-line bg-white p-0 text-foreground hover:border-line-strong hover:bg-blush',
};

const getVariantClass = variant => {
  if (variant === undefined) {
    return DEFAULT_CLASS;
  }

  return cn(
    VARIANT_BASE_CLASS,
    requireEntry(VARIANT_CLASSES, variant, 'button variant')
  );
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
