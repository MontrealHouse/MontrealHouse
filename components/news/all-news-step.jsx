import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';
import { cn } from '@/lib/cn';
import { Link } from '@/lib/i18n/navigation';
import { NEWS_HREF } from '@/lib/site/navigation';

import { STEP_PADDING } from './step-padding';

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

export { AllNewsStep };
