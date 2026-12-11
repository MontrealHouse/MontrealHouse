import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';

function MediaThumbnailPlaceholder() {
  return (
    <span className="flex h-section-80 w-section-120 shrink-0 items-center justify-center rounded-8 bg-brand-light text-muted">
      <Icon name={IconName.IMAGE} />
    </span>
  );
}

export { MediaThumbnailPlaceholder };
