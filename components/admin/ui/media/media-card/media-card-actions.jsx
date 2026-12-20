import { MediaRemoveButton } from '@/components/admin/ui/media/media-remove-button';
import { Tooltip } from '@/components/admin/ui/tooltip';
import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';
import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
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
          <AdminIcon
            name={AdminIconName.CHEVRON_DOWN}
            size={IconSize.SIZE_18}
            className="transition-transform duration-control ease-smooth group-aria-expanded:rotate-180"
          />
        </Button>
      </Tooltip>
    </div>
  );
}

export { MediaCardActions };
