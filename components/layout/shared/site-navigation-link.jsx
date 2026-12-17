'use client';

import { cn } from '@/lib/cn';
import { Link, usePathname } from '@/lib/i18n/navigation';

import { NEWS_HREF } from './site-navigation-data';

const NEWS_PAGE_PREFIX = '/news/';
const CURRENT_CLASS = 'underline';

const isCurrentSection = (hash, pathname) =>
  hash === NEWS_HREF.hash && pathname.startsWith(NEWS_PAGE_PREFIX);

function SiteNavigationLink({ children, className, hash }) {
  const pathname = usePathname();
  const isCurrent = isCurrentSection(hash, pathname);
  const ariaCurrent = isCurrent ? 'page' : undefined;

  return (
    <Link
      href={{ pathname: '/', hash }}
      aria-current={ariaCurrent}
      className={cn(className, isCurrent && CURRENT_CLASS)}
    >
      {children}
    </Link>
  );
}

export { SiteNavigationLink };
