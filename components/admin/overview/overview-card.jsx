import Link from 'next/link';

import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { IconSize } from '@/components/ui/icon/icon-size';

function OverviewCard({ accessibleName, caption, detail, href, icon, value }) {
  return (
    <Link
      href={href}
      aria-label={accessibleName}
      className="flex h-full flex-col gap-layout-24 border border-line bg-white p-layout-24 text-foreground transition-colors duration-control ease-smooth hover:border-primary focus-visible:border-primary"
    >
      <AdminIcon name={icon} size={IconSize.SIZE_22} />
      <span className="flex flex-col gap-layout-8">
        <span className="text-number tabular-nums">{value}</span>
        <span className="text-functional">{caption}</span>
        <span className="text-fine text-muted">{detail}</span>
      </span>
    </Link>
  );
}

export { OverviewCard };
