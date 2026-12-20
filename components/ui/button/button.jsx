import {
  ARROW_CLASS,
  getButtonClasses,
} from '@/components/ui/button/button-classes';
import { ButtonSize } from '@/components/ui/button/button-size';
import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';

function Button({
  children,
  className,
  disabled,
  hasArrow = false,
  isPending = false,
  size = ButtonSize.REGULAR,
  type = 'button',
  variant,
  ...props
}) {
  const isDisabled = disabled || isPending;

  return (
    <button
      {...props}
      type={type}
      disabled={isDisabled}
      aria-busy={isPending}
      className={getButtonClasses({ className, size, variant })}
    >
      {children}
      {hasArrow ? <Icon name={IconName.ARROW} className={ARROW_CLASS} /> : null}
    </button>
  );
}

export { Button };
