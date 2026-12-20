'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';

import { AnalyticsEvent } from '@/lib/analytics/events';
import { cn } from '@/lib/cn';
import { locales } from '@/lib/i18n/locales';
import { Link, usePathname } from '@/lib/i18n/navigation';

const enabledLocales = locales.filter(locale => locale.isEnabled);

function LocaleSwitcherLinks({ href, className, linkClassName }) {
  const activeLocale = useLocale();
  const translate = useTranslations('Common');

  return (
    <nav
      aria-label={translate('languageSwitcher')}
      className={cn('flex', className)}
    >
      <ul className="flex flex-wrap items-center">
        {enabledLocales.map(({ code, label, shortLabel }) => {
          const isCurrent = code === activeLocale;
          const ariaCurrent = isCurrent ? 'page' : undefined;
          const targetLocale = isCurrent ? undefined : code;

          return (
            <li key={code} className="flex items-center">
              <Link
                href={href}
                hrefLang={code}
                lang={code}
                locale={targetLocale}
                aria-current={ariaCurrent}
                data-track={
                  isCurrent ? undefined : AnalyticsEvent.LANGUAGE_CHANGE
                }
                aria-label={`${shortLabel} · ${label}`}
                className={cn(
                  'inline-flex min-h-layout-44 items-center px-layout-6 text-button-small underline-offset-4 opacity-55 transition-opacity duration-control ease-smooth hover:opacity-100 focus-visible:opacity-100 aria-[current=page]:underline aria-[current=page]:opacity-100',
                  linkClassName
                )}
              >
                {shortLabel}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function LocaleSwitcher(props) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const href = { pathname, search: searchParams.toString() };

  return <LocaleSwitcherLinks {...props} href={href} />;
}

export { LocaleSwitcher, LocaleSwitcherLinks };
