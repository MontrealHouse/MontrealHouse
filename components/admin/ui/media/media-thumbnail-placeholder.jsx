import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';

function MediaThumbnailPlaceholder() {
  return (
    <span className="flex h-layout-80 w-layout-120 shrink-0 items-center justify-center bg-grey text-muted">
      <AdminIcon name={AdminIconName.IMAGE} />
    </span>
  );
}

export { MediaThumbnailPlaceholder };
