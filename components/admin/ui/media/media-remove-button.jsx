import { Tooltip } from '@/components/admin/ui/tooltip';
import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';
import { IconSize } from '@/components/ui/icon/icon-size';

function MediaRemoveButton({ disabled = false, label, onClick }) {
  return (
    <Tooltip label={label}>
      <Button
        variant={ButtonVariant.ICON}
        aria-label={label}
        className="text-error hover:text-button-destructive-hover"
        disabled={disabled}
        onClick={onClick}
      >
        <Icon name={IconName.TRASH} size={IconSize.SIZE_18} />
      </Button>
    </Tooltip>
  );
}

export { MediaRemoveButton };
