import { getTranslations } from 'next-intl/server';

import { Link } from '@/lib/i18n/navigation';

import { NAVIGATION_ITEMS } from './site-navigation-data';

async function SiteNavigation({
  label,
  className,
  listClassName,
  linkClassName,
}) {
  const translate = await getTranslations('Landing');

  return (
    <nav aria-label={label} className={className}>
      <ul className={listClassName}>
        {NAVIGATION_ITEMS.map(({ hash, label: labelKey }) => (
          <li key={hash}>
            <Link href={{ pathname: '/', hash }} className={linkClassName}>
              {translate(labelKey)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export { SiteNavigation };
