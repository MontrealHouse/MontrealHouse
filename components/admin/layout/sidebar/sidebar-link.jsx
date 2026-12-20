'use client';

import { usePathname } from 'next/navigation';

import { getCurrentSidebarHref } from '@/components/admin/layout/sidebar/sidebar-groups';
import { LeaveGuardLink } from '@/components/admin/ui/unsaved-changes/leave-guard-link';
import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { IconSize } from '@/components/ui/icon/icon-size';

function SidebarLink({ children, href, icon }) {
  const pathname = usePathname();
  const isCurrent = getCurrentSidebarHref(pathname) === href;
  const ariaCurrent = isCurrent ? 'page' : undefined;

  return (
    <LeaveGuardLink
      href={href}
      aria-current={ariaCurrent}
      className="flex min-h-layout-44 items-center gap-layout-12 border-s-3 border-transparent px-layout-12 text-body text-foreground transition-colors duration-control ease-smooth hover:bg-foreground/10 focus-visible:outline-offset-0 aria-[current=page]:border-foreground aria-[current=page]:bg-foreground/10"
    >
      <AdminIcon name={icon} size={IconSize.SIZE_18} />
      {children}
    </LeaveGuardLink>
  );
}

export { SidebarLink };
