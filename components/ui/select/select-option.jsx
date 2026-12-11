import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';
import { IconSize } from '@/components/ui/icon/icon-size';
import { cn } from '@/lib/cn';

const OPTION_CLASS =
  'flex min-h-layout-36 cursor-pointer items-center justify-between gap-brand-8 rounded-12 px-brand-12 py-brand-8 text-control-small hover:bg-brand-light';

function SelectOption({
  id,
  index,
  isActive,
  isSelected,
  onActivate,
  onChoose,
  option,
}) {
  const handleMouseMove = () => {
    if (!isActive && !option.disabled) {
      onActivate(index);
    }
  };

  const handleMouseDown = event => {
    event.preventDefault();
  };

  const handleClick = event => {
    event.preventDefault();
    event.stopPropagation();
    onChoose(index);
  };

  const ariaDisabled = option.disabled ? true : undefined;

  return (
    <div
      id={id}
      role="option"
      aria-selected={isSelected}
      aria-disabled={ariaDisabled}
      tabIndex={-1}
      className={cn(
        OPTION_CLASS,
        isActive && 'bg-brand-light',
        isSelected && 'bg-blue text-white hover:bg-blue',
        option.disabled && 'cursor-not-allowed opacity-50'
      )}
      onMouseMove={handleMouseMove}
      onMouseDown={handleMouseDown}
      onClick={handleClick}
    >
      <span>{option.label}</span>
      {isSelected ? (
        <Icon name={IconName.CIRCLE_CHECK} size={IconSize.SIZE_16} />
      ) : null}
    </div>
  );
}

export { SelectOption };
