import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';
import { NewsCard } from '@/components/ui/news-card/news-card';
import { cn } from '@/lib/cn';

import { STEP_PADDING } from './step-padding';

const CARD_SIZES = '(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 40vw';

function NeighbourStep({ isOlder = false, label, news }) {
  return (
    <div className={cn('grid content-start gap-layout-16', STEP_PADDING)}>
      <p className="flex items-center gap-layout-8 text-button uppercase">
        {isOlder ? <Icon name={IconName.WEST} /> : null}
        <span>{label}</span>
        {isOlder ? null : <Icon name={IconName.EAST} />}
      </p>
      <NewsCard
        news={news}
        sizes={CARD_SIZES}
        className="grid-cols-[2fr_3fr] items-start gap-layout-16 md:grid-cols-1 lg:grid-cols-2 lg:gap-gutter"
      />
    </div>
  );
}

export { NeighbourStep };
