'use client';

import { ButtonVariant } from '@/components/ui/button/button-variant';
import { PreviousNextControls } from '@/components/ui/previous-next-controls/previous-next-controls';
import { cn } from '@/lib/cn';

import { useNewsRail } from './use-news-rail';

function NewsRail({
  children,
  headClassName,
  heading,
  label,
  nextLabel,
  previousLabel,
}) {
  const {
    railRef,
    hasNext,
    hasPrevious,
    isDragging,
    railProps,
    scrollToNext,
    scrollToPrevious,
  } = useNewsRail();

  return (
    <>
      <div className={headClassName}>
        {heading}
        <div className="mt-layout-12 flex items-center gap-layout-6 md:mt-0 md:shrink-0">
          <PreviousNextControls
            variant={ButtonVariant.ICON}
            hasPrevious={hasPrevious}
            hasNext={hasNext}
            previousLabel={previousLabel}
            nextLabel={nextLabel}
            onPrevious={scrollToPrevious}
            onNext={scrollToNext}
          />
        </div>
      </div>
      <ul
        ref={railRef}
        role="list"
        tabIndex={0}
        aria-label={label}
        className={cn(
          '-mx-(--page-padding) grid snap-x snap-mandatory scroll-px-(--page-padding) [scrollbar-width:none] auto-cols-[82%] grid-flow-col gap-gutter overflow-x-auto overscroll-x-contain px-(--page-padding) md:mx-0 md:scroll-px-0 md:auto-cols-[calc((100%-var(--spacing-gutter)*2)/3.25)] md:px-0',
          '[@media(hover:hover)_and_(pointer:fine)]:cursor-grab [@media(hover:hover)_and_(pointer:fine)]:snap-none',
          isDragging &&
            'select-none [&_a]:pointer-events-none [@media(hover:hover)_and_(pointer:fine)]:cursor-grabbing'
        )}
        {...railProps}
      >
        {children}
      </ul>
    </>
  );
}

export { NewsRail };
