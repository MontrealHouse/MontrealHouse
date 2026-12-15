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

const isExternalHref = href =>
  typeof href === 'string' && EXTERNAL_HREF.test(href);

const isAnchorHref = href =>
  typeof href === 'string' && href.startsWith(ANCHOR_PREFIX);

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

  if (isExternalHref(href)) {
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

  if (isAnchorHref(href)) {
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
