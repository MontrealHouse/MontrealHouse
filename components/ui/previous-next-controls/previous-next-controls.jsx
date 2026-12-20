import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';
import { cn } from '@/lib/cn';

const LIGHT_FOCUS_CLASS = 'focus-visible:outline-blush';

function PreviousNextControls({
  buttonClassName,
  hasNext = true,
  hasPrevious = true,
  nextLabel,
  onNext,
  onPrevious,
  previousLabel,
  variant = ButtonVariant.ICON_LIGHT,
}) {
  const focusClass =
    variant === ButtonVariant.ICON_LIGHT ? LIGHT_FOCUS_CLASS : undefined;
  const className = cn(focusClass, buttonClassName);

  return (
    <>
      <Button
        variant={variant}
        className={className}
        data-floating-contact-clear=""
        aria-label={previousLabel}
        disabled={!hasPrevious}
        onClick={onPrevious}
      >
        <Icon name={IconName.WEST} />
      </Button>
      <Button
        variant={variant}
        className={className}
        data-floating-contact-clear=""
        aria-label={nextLabel}
        disabled={!hasNext}
        onClick={onNext}
      >
        <Icon name={IconName.EAST} />
      </Button>
    </>
  );
}

export { PreviousNextControls };
