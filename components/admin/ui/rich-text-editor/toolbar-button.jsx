import { useId } from 'react';

import { Tooltip } from '@/components/admin/ui/tooltip';
import { Icon } from '@/components/ui/icon/icon';
import { IconSize } from '@/components/ui/icon/icon-size';

function ToolbarButton({
  'aria-controls': ariaControls,
  'aria-disabled': ariaDisabled,
  'aria-expanded': ariaExpanded,
  'aria-haspopup': ariaHasPopup,
  iconName,
  isPressed,
  label,
  onClick,
  onFocus,
  tabIndex,
}) {
  const tooltipId = useId();

  return (
    <Tooltip id={tooltipId} label={label}>
      <button
        aria-controls={ariaControls}
        aria-disabled={ariaDisabled}
        aria-expanded={ariaExpanded}
        aria-haspopup={ariaHasPopup}
        aria-labelledby={tooltipId}
        aria-pressed={isPressed}
        className="inline-flex size-layout-36 items-center justify-center rounded-8 text-ink transition-colors duration-control ease-smooth hover:bg-paper inert:text-muted aria-disabled:cursor-not-allowed aria-disabled:text-muted aria-disabled:hover:bg-transparent aria-pressed:bg-brand-light"
        data-toolbar-item
        tabIndex={tabIndex}
        type="button"
        onClick={onClick}
        onFocus={onFocus}
      >
        <Icon name={iconName} size={IconSize.SIZE_18} />
      </button>
    </Tooltip>
  );
}

export { ToolbarButton };
