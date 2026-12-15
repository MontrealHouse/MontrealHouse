import { Tooltip } from '@/components/admin/ui/tooltip';
import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';
import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { IconSize } from '@/components/ui/icon/icon-size';

function MediaRemoveButton({ disabled = false, label, onClick }) {
  return (
    <Tooltip label={label}>
      <Button
        variant={ButtonVariant.ICON}
        aria-label={label}
        className="text-error hover:not-disabled:border-error hover:not-disabled:bg-error hover:not-disabled:text-white"
        disabled={disabled}
        onClick={onClick}
      >
        <AdminIcon name={AdminIconName.TRASH} size={IconSize.SIZE_18} />
      </Button>
    </Tooltip>
  );
}

export { MediaRemoveButton };
