import Link from 'next/link';

import { OUTLINE_ACTION_LINK_CLASSES } from '@/components/admin/ui/action-classes';
import { ListPageHeader } from '@/components/admin/ui/list-page-header';
import { ADMIN_ROOT } from '@/lib/admin/routes';

function StatusMessage({ backLabel, children, description, title }) {
  return (
    <div className="flex flex-col items-start gap-layout-24">
      <ListPageHeader title={title} description={description} />
      {children}
      <Link href={ADMIN_ROOT} className={OUTLINE_ACTION_LINK_CLASSES}>
        {backLabel}
      </Link>
    </div>
  );
}

export { StatusMessage };
