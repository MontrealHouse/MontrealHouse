import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';

function MediaThumbnailPlaceholder() {
  return (
    <span className="flex h-layout-80 w-layout-120 shrink-0 items-center justify-center bg-grey text-muted">
      <Icon name={IconName.IMAGE} />
    </span>
  );
}

export { MediaThumbnailPlaceholder };
