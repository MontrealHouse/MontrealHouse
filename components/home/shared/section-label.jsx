import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';
import { IconSize } from '@/components/ui/icon/icon-size';
import { RevealBlock } from '@/components/ui/reveal/reveal-block';
import { cn } from '@/lib/cn';

import styles from './section-label.module.css';

function SectionLabel({ children, className, number }) {
  return (
    <RevealBlock
      className={cn(
        'flex items-center gap-layout-8 text-label uppercase',
        className
      )}
    >
      <Icon
        name={IconName.SIGN}
        size={IconSize.SIZE_14}
        className="fill-current stroke-none"
      />
      {number ? (
        <span className={cn('tabular-nums', styles.number)}>{number}</span>
      ) : null}
      {children}
    </RevealBlock>
  );
}

export { SectionLabel };
