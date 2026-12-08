'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';

import { locales } from '@/lib/i18n/locales';
import { Link, usePathname } from '@/lib/i18n/navigation';

const enabledLocales = locales.filter(locale => locale.isEnabled);

function LocaleSwitcher() {
  const activeLocale = useLocale();
  const translate = useTranslations('Common');
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const href = { pathname, search: searchParams.toString() };

  return (
    <nav
      aria-label={translate('languageSwitcher')}
      className="flex justify-end"
    >
      <ul className="flex flex-wrap items-center">
        {enabledLocales.map(({ code, label, shortLabel }, index) => {
          const isCurrent = code === activeLocale;
          const ariaCurrent = isCurrent ? 'page' : undefined;
          const targetLocale = isCurrent ? undefined : code;

          return (
            <li key={code} className="flex items-center">
              {index > 0 ? <span aria-hidden="true">|</span> : null}
              <Link
                href={href}
                hrefLang={code}
                lang={code}
                locale={targetLocale}
                aria-current={ariaCurrent}
                aria-label={`${shortLabel} · ${label}`}
                className="inline-flex min-h-11 items-center px-2 hover:underline focus-visible:outline-2 focus-visible:-outline-offset-2 aria-[current=page]:underline"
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

export { LocaleSwitcher };
