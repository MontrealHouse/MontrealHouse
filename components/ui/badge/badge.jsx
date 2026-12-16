import { BadgeVariant } from '@/components/ui/badge/badge-variant';
import { cn } from '@/lib/cn';
import { requireEntry } from '@/lib/helpers/require-entry';

const VARIANT_CLASSES = {
  [BadgeVariant.NEUTRAL]: 'bg-grey text-foreground',
  [BadgeVariant.BRAND]: 'bg-blush text-foreground',
  [BadgeVariant.OUTLINE]:
    'border border-line text-fine text-foreground normal-case',
  [BadgeVariant.SUCCESS]: 'bg-success-surface text-success',
  [BadgeVariant.WARNING]: 'bg-warning-surface text-warning',
  [BadgeVariant.ERROR]: 'bg-error-surface text-error',
  [BadgeVariant.MEDIA_IMAGE]: 'bg-grey text-foreground',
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
        'inline-flex items-center px-layout-8 text-label whitespace-nowrap uppercase',
        requireEntry(VARIANT_CLASSES, variant, 'badge variant'),
        className
      )}
    >
      {children}
    </span>
  );
}

export { Badge };
