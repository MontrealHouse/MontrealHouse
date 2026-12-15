import { Tooltip } from '@/components/admin/ui/tooltip';
import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';
import { IconSize } from '@/components/ui/icon/icon-size';

function MediaCardPreview({
  areActionsShown = true,
  isDisabled = false,
  onUpload,
  thumbnail,
  uploadLabel,
  uploadTooltip,
}) {
  const hasActions = areActionsShown && Boolean(onUpload);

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
            <Icon name={IconName.UPLOAD} size={IconSize.SIZE_20} />
          </Button>
        </Tooltip>
      ) : null}
    </div>
  );
}

export { MediaCardPreview };
