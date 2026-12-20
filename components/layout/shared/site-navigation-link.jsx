'use client';

import { cn } from '@/lib/cn';
import { Link, usePathname } from '@/lib/i18n/navigation';
import { isNewsHref } from '@/lib/news/news-href';
import { NEWS_HREF } from '@/lib/site/navigation';

const CURRENT_CLASS = 'underline';

const isCurrentSection = (hash, pathname) =>
  hash === NEWS_HREF.hash && isNewsHref(pathname);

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
