import Link from 'next/link';

import { getButtonClasses } from '@/components/ui/button/button-classes';
import { ButtonSize } from '@/components/ui/button/button-size';
import { ButtonVariant } from '@/components/ui/button/button-variant';

const PAGE_LINK_CLASSES = 'min-w-layout-44 justify-center px-layout-8';

function PageNumberLink({ href, isCurrent, label, number }) {
  const ariaCurrent = isCurrent ? 'page' : undefined;
  const variant = isCurrent ? ButtonVariant.SOLID : ButtonVariant.OUTLINE;

  return (
    <Link
      href={href}
      aria-current={ariaCurrent}
      aria-label={label}
      className={getButtonClasses({
        className: PAGE_LINK_CLASSES,
        size: ButtonSize.SMALL,
        variant,
      })}
    >
      {number}
    </Link>
  );
}

export { PageNumberLink };
