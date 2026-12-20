import Image from 'next/image';

import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';
import { AnalyticsEvent } from '@/lib/analytics/events';
import { cn } from '@/lib/cn';

import { ApartmentFacts } from './apartment-facts';

import styles from './apartments.module.css';

const CARD_IMAGE_SIZES = '(min-width: 760px) 25vw, 50vw';

function ApartmentCard({ plan, labels, onOpen }) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      className={cn(
        styles.card,
        'group relative grid w-full min-w-0 grid-rows-[auto_1fr_auto] text-start',
        plan.isLight
          ? 'border border-line bg-grey text-brown'
          : 'bg-brown text-grey'
      )}
      data-track={AnalyticsEvent.OPEN_LAYOUT_CARD}
      data-layout={plan.key}
      onClick={onOpen}
    >
      <span
        className={cn(
          styles.cardHeading,
          'flex items-center text-layout-meta-narrow uppercase md:text-label'
        )}
      >
        <span className="tabular-nums">{plan.number}</span>
        <span>{plan.room}</span>
      </span>
      <span
        className={cn(
          styles.cardArrow,
          'absolute grid place-items-center border border-current/40 transition-colors duration-control ease-smooth',
          plan.isLight
            ? 'group-hover:bg-brown group-hover:text-grey group-focus-visible:bg-brown group-focus-visible:text-grey'
            : 'group-hover:bg-grey group-hover:text-brown group-focus-visible:bg-grey group-focus-visible:text-brown'
        )}
      >
        <Icon name={IconName.ARROW} />
      </span>
      <span className="relative block min-h-0">
        <Image
          src={plan.image.src}
          alt={plan.imageAlt}
          fill
          sizes={CARD_IMAGE_SIZES}
          className="object-contain"
        />
      </span>
      <span className="grid gap-layout-6">
        <span className="text-layout-area-narrow whitespace-nowrap md:text-layout-area">
          {plan.area} <span className="text-[0.5em]">{labels.areaUnit}</span>
        </span>
        <ApartmentFacts
          section={plan.section}
          facts={labels.facts}
          className={cn(
            styles.cardFacts,
            'text-layout-meta-narrow md:text-fine'
          )}
        />
      </span>
    </button>
  );
}

export { ApartmentCard };
