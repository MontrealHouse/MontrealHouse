import { getTranslations } from 'next-intl/server';

import { NAVIGATION_ITEMS } from '@/lib/site/navigation';

import { SiteNavigationLink } from './site-navigation-link';

const NUMBER_WIDTH = 2;

async function SiteNavigation({
  label,
  className,
  heading,
  isNumbered = false,
  listClassName,
  linkClassName,
}) {
  const translate = await getTranslations('Landing');
  const List = isNumbered ? 'ol' : 'ul';

  return (
    <nav aria-label={label} className={className}>
      {heading}
      <List className={listClassName}>
        {NAVIGATION_ITEMS.map(({ hash, label: labelKey }, index) => (
          <li key={hash}>
            <SiteNavigationLink hash={hash} className={linkClassName}>
              {isNumbered ? (
                <span
                  aria-hidden="true"
                  className="text-label tabular-nums opacity-70"
                >
                  {String(index + 1).padStart(NUMBER_WIDTH, '0')}
                </span>
              ) : null}
              {translate(labelKey)}
            </SiteNavigationLink>
          </li>
        ))}
      </List>
    </nav>
  );
}

export { SiteNavigation };
