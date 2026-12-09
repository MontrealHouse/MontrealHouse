'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { getCurrentSidebarHref } from '@/lib/admin/sidebar-groups';

function SidebarLink({ children, href }) {
  const pathname = usePathname();
  const isCurrent = getCurrentSidebarHref(pathname) === href;
  const ariaCurrent = isCurrent ? 'page' : undefined;

  return (
    <Link
      href={href}
      aria-current={ariaCurrent}
      className="flex min-h-11 items-center border-s-2 border-transparent px-2 hover:underline focus-visible:outline-2 focus-visible:-outline-offset-2 aria-[current=page]:border-current"
    >
      {children}
    </Link>
  );
}

export { SidebarLink };
