import { useId } from 'react';

import { Tooltip } from '@/components/admin/ui/tooltip';
import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { IconSize } from '@/components/ui/icon/icon-size';

function ToolbarButton({
  'aria-controls': ariaControls,
  'aria-disabled': ariaDisabled,
  'aria-expanded': ariaExpanded,
  'aria-haspopup': ariaHasPopup,
  iconName,
  isActive,
  isPressed,
  label,
  onClick,
  onFocus,
  tabIndex,
}) {
  const tooltipId = useId();
  const dataActive = isActive || undefined;

  return (
    <Tooltip id={tooltipId} label={label}>
      <button
        aria-controls={ariaControls}
        aria-disabled={ariaDisabled}
        aria-expanded={ariaExpanded}
        aria-haspopup={ariaHasPopup}
        aria-labelledby={tooltipId}
        aria-pressed={isPressed}
        className="inline-flex size-layout-36 items-center justify-center text-foreground transition-colors duration-control ease-smooth hover:bg-grey inert:text-muted aria-disabled:cursor-not-allowed aria-disabled:text-muted aria-disabled:hover:bg-transparent data-active:bg-grey"
        data-active={dataActive}
        data-toolbar-item
        tabIndex={tabIndex}
        type="button"
        onClick={onClick}
        onFocus={onFocus}
      >
        <AdminIcon name={iconName} size={IconSize.SIZE_18} />
      </button>
    </Tooltip>
  );
}

export { ToolbarButton };
