'use client';

import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { NewsCard } from '@/components/ui/news-card/news-card';
import { PreviousNextControls } from '@/components/ui/previous-next-controls/previous-next-controls';
import { cn } from '@/lib/cn';

import { useLatestNews } from './use-latest-news';
import { useNewsRail } from './use-news-rail';

const CARD_SIZES = '(min-width: 768px) 30vw, 82vw';

const toStatusText = ({ hasFailed, isLoading }, labels) => {
  if (isLoading) {
    return labels.loading;
  }

  return hasFailed ? labels.error : '';
};

function NewsRail({
  headClassName,
  heading,
  initialHasMore,
  initialNews,
  labels,
  locale,
}) {
  const latest = useLatestNews({ initialHasMore, initialNews, locale });
  const {
    railRef,
    hasNext,
    hasPrevious,
    isDragging,
    railProps,
    scrollToNext,
    scrollToPrevious,
  } = useNewsRail({
    canAutoLoad: latest.hasMore && !latest.hasFailed,
    onLoadMore: latest.loadMore,
  });
  const statusText = toStatusText(latest, labels);
  const hasStatus = latest.isLoading || latest.hasFailed;
  const canGoNext = hasNext || latest.hasMore;

  return (
    <>
      <div className={headClassName}>
        {heading}
        <div className="mt-layout-12 flex items-center gap-layout-6 md:mt-0 md:shrink-0">
          <PreviousNextControls
            variant={ButtonVariant.ICON}
            hasPrevious={hasPrevious}
            hasNext={canGoNext}
            previousLabel={labels.previous}
            nextLabel={labels.next}
            onPrevious={scrollToPrevious}
            onNext={scrollToNext}
          />
        </div>
      </div>
      <ul
        ref={railRef}
        role="list"
        tabIndex={0}
        aria-label={labels.list}
        aria-busy={latest.isLoading}
        className={cn(
          '-mx-(--page-padding) grid snap-x snap-mandatory scroll-px-(--page-padding) [scrollbar-width:none] auto-cols-[82%] grid-flow-col gap-gutter overflow-x-auto overscroll-x-contain px-(--page-padding) md:mx-0 md:scroll-px-0 md:auto-cols-[calc((100%-var(--spacing-gutter)*2)/3.25)] md:px-0',
          '[@media(hover:hover)_and_(pointer:fine)]:cursor-grab [@media(hover:hover)_and_(pointer:fine)]:snap-none',
          isDragging &&
            'select-none [&_a]:pointer-events-none [@media(hover:hover)_and_(pointer:fine)]:cursor-grabbing'
        )}
        {...railProps}
      >
        {latest.news.map(news => (
          <li key={news.id} className="snap-start">
            <NewsCard news={news} locale={locale} sizes={CARD_SIZES} />
          </li>
        ))}
        {hasStatus ? (
          <li className="grid snap-start content-center justify-items-start gap-layout-12 border border-line p-layout-24">
            <p className="text-label text-muted uppercase">{statusText}</p>
            {latest.hasFailed ? (
              <Button variant={ButtonVariant.TEXT} onClick={latest.loadMore}>
                {labels.retry}
              </Button>
            ) : null}
          </li>
        ) : null}
      </ul>
      <p className="sr-only" aria-live="polite">
        {statusText}
      </p>
    </>
  );
}

export { NewsRail };
