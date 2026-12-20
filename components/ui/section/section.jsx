import { SectionSpacing } from '@/components/ui/section/section-spacing';
import { SectionSurface } from '@/components/ui/section/section-surface';
import { cn } from '@/lib/cn';
import { requireEntry } from '@/lib/helpers/require-entry';

const BASE_CLASS = 'scroll-mt-header bg-background text-foreground';

const SURFACE_CLASSES = {
  [SectionSurface.LIGHT]: '',
  [SectionSurface.BLUSH]: 'surface-blush',
  [SectionSurface.DARK]: 'surface-dark',
  [SectionSurface.PRIMARY]: 'surface-primary',
};

const SPACING_CLASSES = {
  [SectionSpacing.REGULAR]: 'px-(--page-padding) py-section',
  [SectionSpacing.MEDIA]: 'md:px-(--page-padding) md:pb-(--page-padding)',
  [SectionSpacing.NONE]: '',
};

function Section({
  children,
  className,
  id,
  isContained = false,
  spacing = SectionSpacing.REGULAR,
  surface = SectionSurface.LIGHT,
  titleId,
}) {
  const surfaceClass = requireEntry(
    SURFACE_CLASSES,
    surface,
    'section surface'
  );
  const spacingClass = requireEntry(
    SPACING_CLASSES,
    spacing,
    'section spacing'
  );

  const contentClass = cn(spacingClass, className);
  const sectionClass = cn(
    BASE_CLASS,
    surfaceClass,
    !isContained && contentClass
  );

  return (
    <section id={id} aria-labelledby={titleId} className={sectionClass}>
      {isContained ? (
        <div className={cn('site-container', contentClass)}>{children}</div>
      ) : (
        children
      )}
    </section>
  );
}

export { Section };
