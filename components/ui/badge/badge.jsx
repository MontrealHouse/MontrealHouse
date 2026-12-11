import { BadgeVariant } from '@/components/ui/badge/badge-variant';
import { cn } from '@/lib/cn';

const VARIANT_CLASSES = {
  [BadgeVariant.NEUTRAL]: 'bg-brand-light text-ink',
  [BadgeVariant.BRAND]: 'bg-info-surface text-indigo',
  [BadgeVariant.SUCCESS]: 'bg-success-surface text-success',
  [BadgeVariant.WARNING]: 'bg-warning-surface text-warning',
  [BadgeVariant.ERROR]: 'bg-error-surface text-error',
  [BadgeVariant.MEDIA_IMAGE]: 'bg-brand-light text-ink',
};

const pickVariantClasses = variant => {
  if (!Object.hasOwn(VARIANT_CLASSES, variant)) {
    throw new Error(`Unknown badge variant: ${variant}`);
  }

  return VARIANT_CLASSES[variant];
};

function Badge({
  children,
  className,
  ref,
  variant = BadgeVariant.NEUTRAL,
  ...props
}) {
  return (
    <span
      {...props}
      ref={ref}
      className={cn(
        'inline-flex items-center rounded-full px-brand-8 text-admin-badge whitespace-nowrap',
        pickVariantClasses(variant),
        className
      )}
    >
      {children}
    </span>
  );
}

export { Badge };
