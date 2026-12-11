import { BadgeVariant } from '@/components/ui/badge/badge-variant';
import { cn } from '@/lib/cn';
import { requireEntry } from '@/lib/helpers/require-entry';

const VARIANT_CLASSES = {
  [BadgeVariant.NEUTRAL]: 'bg-brand-light text-ink',
  [BadgeVariant.BRAND]: 'bg-info-surface text-indigo',
  [BadgeVariant.SUCCESS]: 'bg-success-surface text-success',
  [BadgeVariant.WARNING]: 'bg-warning-surface text-warning',
  [BadgeVariant.ERROR]: 'bg-error-surface text-error',
  [BadgeVariant.MEDIA_IMAGE]: 'bg-brand-light text-ink',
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
        'inline-flex items-center rounded-pill px-brand-8 text-admin-badge whitespace-nowrap',
        requireEntry(VARIANT_CLASSES, variant, 'badge variant'),
        className
      )}
    >
      {children}
    </span>
  );
}

export { Badge };
