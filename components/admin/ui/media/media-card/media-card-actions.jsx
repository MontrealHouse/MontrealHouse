import { MediaRemoveButton } from '@/components/admin/ui/media/media-remove-button';
import { Tooltip } from '@/components/admin/ui/tooltip';
import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';
import { IconSize } from '@/components/ui/icon/icon-size';

function MediaCardActions({
  isDisabled = false,
  isOpen = false,
  onRemove,
  onToggle,
  removeLabel,
  toggleLabel,
}) {
  return (
    <div className="flex h-layout-48 items-center gap-layout-16">
      <MediaRemoveButton
        disabled={isDisabled}
        label={removeLabel}
        onClick={onRemove}
      />
      <Tooltip label={toggleLabel}>
        <Button
          variant={ButtonVariant.ICON}
          className="group"
          disabled={isDisabled}
          aria-expanded={isOpen}
          aria-label={toggleLabel}
          onClick={onToggle}
        >
          <Icon
            name={IconName.CHEVRON_DOWN}
            size={IconSize.SIZE_18}
            className="transition-transform duration-control ease-smooth group-aria-expanded:rotate-180"
          />
        </Button>
      </Tooltip>
    </div>
  );
}

export { MediaCardActions };
