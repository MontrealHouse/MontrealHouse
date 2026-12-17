import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';
import { cn } from '@/lib/cn';

const CONTROL_BUTTON_CLASS = 'focus-visible:outline-blush';

function PreviousNextControls({
  buttonClassName,
  nextLabel,
  onNext,
  onPrevious,
  previousLabel,
}) {
  const className = cn(CONTROL_BUTTON_CLASS, buttonClassName);

  return (
    <>
      <Button
        variant={ButtonVariant.ICON_LIGHT}
        className={className}
        aria-label={previousLabel}
        onClick={onPrevious}
      >
        <Icon name={IconName.WEST} />
      </Button>
      <Button
        variant={ButtonVariant.ICON_LIGHT}
        className={className}
        aria-label={nextLabel}
        onClick={onNext}
      >
        <Icon name={IconName.EAST} />
      </Button>
    </>
  );
}

export { PreviousNextControls };
