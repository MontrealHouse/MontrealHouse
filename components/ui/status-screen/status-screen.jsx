import { useTranslations } from 'next-intl';
import { Suspense } from 'react';

import { LocaleSwitcher } from '@/components/layout/locale-switcher';
import { LocaleSwitcherLinks } from '@/components/layout/locale-switcher-links';
import {
  SITE_BAR_LOGO_CLASS,
  SiteLogo,
} from '@/components/layout/shared/site-logo';
import { SitePhone } from '@/components/layout/shared/site-phone';
import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';
import { IconSize } from '@/components/ui/icon/icon-size';
import { cn } from '@/lib/cn';
import { Link } from '@/lib/i18n/navigation';

import styles from './status-screen.module.css';

function StatusScreen({
  children,
  footer,
  isDark = false,
  media,
  title,
  languageHref,
}) {
  const translateCommon = useTranslations('Common');
  const translateLanding = useTranslations('Landing');

  return (
    <div
      data-public-status-screen=""
      className={cn('bg-background text-foreground', isDark && 'surface-dark')}
    >
      {isDark ? <meta name="robots" content="noindex" /> : null}
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:inset-s-layout-8 focus:inset-bs-layout-8 focus:z-100 focus:bg-background focus:px-layout-16 focus:py-layout-12"
        href="#main"
      >
        {translateLanding('skipToContent')}
      </a>
      <header className="sticky inset-bs-0 z-20 bg-background">
        <div
          className={cn(
            styles.header,
            'site-container flex items-center justify-between xl:justify-start'
          )}
        >
          <Link
            href="/"
            aria-label={translateCommon('brandHome')}
            className={cn(
              SITE_BAR_LOGO_CLASS,
              'inline-flex min-h-layout-44 items-center'
            )}
          >
            <Icon
              name={IconName.SIGN}
              size={IconSize.SIZE_24}
              className="fill-current stroke-none nav-language:size-layout-30"
            />
          </Link>
          <div className={cn(styles.headerTools, 'flex items-center')}>
            {languageHref ? (
              <LocaleSwitcherLinks href={languageHref} />
            ) : (
              <Suspense>
                <LocaleSwitcher />
              </Suspense>
            )}
            <SitePhone
              className="inline-flex size-layout-46 items-center justify-center gap-layout-8 border border-line text-functional tabular-nums hover:bg-foreground hover:text-background nav-phone:w-auto nav-phone:px-layout-12"
              numberClassName="sr-only nav-phone:not-sr-only"
            >
              <Icon name={IconName.PHONE} size={IconSize.SIZE_16} />
            </SitePhone>
          </div>
        </div>
      </header>
      <main
        id="main"
        tabIndex={-1}
        aria-labelledby="status-title"
        className={cn(
          styles.stage,
          'site-container grid min-w-0 lg:grid-cols-2'
        )}
      >
        <div className={cn(styles.media, 'relative min-w-0')}>
          {media}
          <Link
            href="/"
            aria-label={translateCommon('brandHome')}
            className={styles.notch}
          >
            <SiteLogo className="block h-auto w-full" />
          </Link>
        </div>
        <div className={cn(styles.copy, 'relative flex min-w-0 flex-col')}>
          <div className={cn(styles.intro, 'grid min-w-0 justify-items-start')}>
            <p
              className={cn(
                styles.label,
                'inline-flex items-center gap-layout-10 text-status-label uppercase'
              )}
            >
              <Icon
                name={IconName.SIGN}
                size={IconSize.SIZE_14}
                className="fill-current stroke-none"
              />
              {title.label}
            </p>
            <h1 id="status-title" className="text-status-title uppercase">
              <span className="block">{title.firstLine}</span>{' '}
              <span className="block">{title.secondLine}</span>
            </h1>
            <p className={cn(styles.lead, 'text-status-lead')}>{title.lead}</p>
            {children}
          </div>
          {footer}
        </div>
      </main>
    </div>
  );
}

export { StatusScreen };
