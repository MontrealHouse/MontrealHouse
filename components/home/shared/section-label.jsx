import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';
import { IconSize } from '@/components/ui/icon/icon-size';
import { cn } from '@/lib/cn';

import { RevealBlock } from './reveal-block';

function SectionLabel({ children, className }) {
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
      {children}
    </RevealBlock>
  );
}

export { SectionLabel };
