import Link from 'next/link';
import { useId } from 'react';

import { TEXT_ACTION_CLASSES } from '@/components/admin/ui/action-classes';
import { useRefreshOnReturn } from '@/components/admin/ui/catalog/use-refresh-on-return';
import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';
import { IconSize } from '@/components/ui/icon/icon-size';

function CatalogNewEntryLink({ hint, href, label }) {
  const hintId = useId();
  const { handleOpen } = useRefreshOnReturn();

  return (
    <div className="flex flex-col items-start">
      <Link
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-describedby={hintId}
        className={TEXT_ACTION_CLASSES}
        onClick={handleOpen}
      >
        <AdminIcon name={AdminIconName.PLUS} size={IconSize.SIZE_16} />
        {label}
      </Link>
      <p id={hintId} className="text-fine text-muted">
        {hint}
      </p>
    </div>
  );
}

export { CatalogNewEntryLink };
