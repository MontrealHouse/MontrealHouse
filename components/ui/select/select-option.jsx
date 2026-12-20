import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';
import { IconSize } from '@/components/ui/icon/icon-size';
import { cn } from '@/lib/cn';

const OPTION_CLASS =
  'flex min-h-layout-36 cursor-pointer items-center justify-between gap-layout-8 px-layout-12 py-layout-8 text-functional hover:bg-grey';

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
        isActive && 'bg-grey',
        isSelected && 'bg-primary text-white hover:bg-primary',
        option.disabled && 'cursor-not-allowed opacity-50'
      )}
      onMouseMove={handleMouseMove}
      onMouseDown={handleMouseDown}
      onClick={handleClick}
    >
      <span>{option.label}</span>
      {isSelected ? (
        <AdminIcon name={AdminIconName.CIRCLE_CHECK} size={IconSize.SIZE_16} />
      ) : null}
    </div>
  );
}

export { SelectOption };
