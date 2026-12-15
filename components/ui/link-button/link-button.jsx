import {
  ARROW_CLASS,
  getButtonClasses,
} from '@/components/ui/button/button-classes';
import { ButtonSize } from '@/components/ui/button/button-size';
import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';
import { Link } from '@/lib/i18n/navigation';

const EXTERNAL_HREF = /^https?:\/\//u;
const ANCHOR_PREFIX = '#';

function LinkButton({
  children,
  className,
  hasArrow = false,
  href,
  size = ButtonSize.REGULAR,
  variant,
  ...props
}) {
  const classes = getButtonClasses({ className, size, variant });
  const arrow = hasArrow ? (
    <Icon name={IconName.ARROW} className={ARROW_CLASS} />
  ) : null;

  if (EXTERNAL_HREF.test(href)) {
    return (
      <a
        {...props}
        href={href}
        target="_blank"
        rel="noopener"
        className={classes}
      >
        {children}
        {arrow}
      </a>
    );
  }

  if (href.startsWith(ANCHOR_PREFIX)) {
    return (
      <a {...props} href={href} className={classes}>
        {children}
        {arrow}
      </a>
    );
  }

  return (
    <Link {...props} href={href} className={classes}>
      {children}
      {arrow}
    </Link>
  );
}

export { LinkButton };
