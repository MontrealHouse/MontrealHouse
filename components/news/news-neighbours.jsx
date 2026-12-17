import { NEWS_HREF } from '@/components/layout/shared/site-navigation-data';
import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';
import { NewsCard } from '@/components/ui/news-card/news-card';
import { cn } from '@/lib/cn';
import { Link } from '@/lib/i18n/navigation';

const CARD_SIZES = '(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 40vw';
const STEP_PADDING =
  'px-(--page-padding) pt-layout-20 pb-layout-28 md:pt-layout-24 md:pb-layout-32 lg:pt-layout-36 lg:pb-layout-48 xl:pt-layout-48 xl:pb-layout-64';

function NeighbourStep({ direction, label, locale, news }) {
  const isOlder = direction === IconName.WEST;

  return (
    <div className={cn('grid content-start gap-layout-16', STEP_PADDING)}>
      <p className="flex items-center gap-layout-8 text-button uppercase">
        {isOlder ? <Icon name={IconName.WEST} /> : null}
        <span>{label}</span>
        {isOlder ? null : <Icon name={IconName.EAST} />}
      </p>
      <NewsCard
        news={news}
        locale={locale}
        sizes={CARD_SIZES}
        className="grid-cols-[2fr_3fr] items-start gap-layout-16 md:grid-cols-1 lg:grid-cols-2 lg:gap-gutter"
      />
    </div>
  );
}

function AllNewsStep({ label }) {
  return (
    <Link
      href={NEWS_HREF}
      className={cn(
        'group flex min-h-[120px] items-end justify-between gap-layout-16 text-h2 md:min-h-[200px]',
        STEP_PADDING
      )}
    >
      <span className="decoration-1 underline-offset-8 group-hover:underline group-focus-visible:underline">
        {label}
      </span>
      <Icon name={IconName.ARROW} className="size-[1em] shrink-0" />
    </Link>
  );
}

function NewsNeighbours({ labels, locale, neighbours }) {
  return (
    <nav aria-label={labels.more} className="grid md:grid-cols-2">
      {neighbours.older ? (
        <NeighbourStep
          direction={IconName.WEST}
          label={labels.previous}
          locale={locale}
          news={neighbours.older}
        />
      ) : (
        <AllNewsStep label={labels.all} />
      )}
      {neighbours.newer ? (
        <NeighbourStep
          direction={IconName.EAST}
          label={labels.next}
          locale={locale}
          news={neighbours.newer}
        />
      ) : (
        <AllNewsStep label={labels.all} />
      )}
    </nav>
  );
}

export { NewsNeighbours };
