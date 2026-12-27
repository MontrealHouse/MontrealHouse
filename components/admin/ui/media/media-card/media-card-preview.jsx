import { Tooltip } from '@/components/admin/ui/tooltip';
import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';
import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { IconSize } from '@/components/ui/icon/icon-size';

function MediaCardPreview({
  isDisabled = false,
  isUploadActionShown = true,
  onUpload,
  thumbnail,
  uploadLabel,
  uploadTooltip,
}) {
  const hasActions = isUploadActionShown && Boolean(onUpload);

  return (
    <div className="flex shrink-0 flex-col items-center gap-layout-8">
      {thumbnail}
      {hasActions ? (
        <Tooltip label={uploadTooltip}>
          <Button
            variant={ButtonVariant.ICON}
            aria-label={uploadLabel}
            disabled={isDisabled}
            onClick={onUpload}
          >
            <AdminIcon name={AdminIconName.UPLOAD} size={IconSize.SIZE_20} />
          </Button>
        </Tooltip>
      ) : null}
    </div>
  );
}

export { MediaCardPreview };
