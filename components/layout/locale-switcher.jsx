'use client';

import { useSearchParams } from 'next/navigation';

import { LocaleSwitcherLinks } from '@/components/layout/locale-switcher-links';
import { usePathname } from '@/lib/i18n/navigation';

function LocaleSwitcher(props) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const href = { pathname, search: searchParams.toString() };

  return <LocaleSwitcherLinks {...props} href={href} />;
}

export { LocaleSwitcher };
