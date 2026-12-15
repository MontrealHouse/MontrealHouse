import { getTranslations } from 'next-intl/server';
import { Suspense } from 'react';

import { LocaleSwitcher } from '@/components/layout/locale-switcher';
import { MobileMenu } from '@/components/layout/mobile-menu/mobile-menu';
import {
  SITE_BAR_LOGO_CLASS,
  SiteLogo,
} from '@/components/layout/shared/site-logo';
import { SiteNavigation } from '@/components/layout/shared/site-navigation';
import {
  APARTMENTS_HREF,
  HOME_HREF,
} from '@/components/layout/shared/site-navigation-data';
import { SitePhone } from '@/components/layout/shared/site-phone';
import { ButtonSize } from '@/components/ui/button/button-size';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';
import { IconSize } from '@/components/ui/icon/icon-size';
import { LinkButton } from '@/components/ui/link-button/link-button';
import { cn } from '@/lib/cn';
import { Link } from '@/lib/i18n/navigation';

import { SiteHeaderFrame } from './site-header-frame';

import styles from './site-header.module.css';

async function SiteHeader() {
  const translate = await getTranslations();

  return (
    <SiteHeaderFrame>
      <Link
        href={HOME_HREF}
        aria-label={translate('Common.brandHome')}
        className="inline-flex min-h-layout-44 shrink-0 items-center"
      >
        <SiteLogo className={cn(styles.logo, SITE_BAR_LOGO_CLASS)} />
      </Link>
      <SiteNavigation
        label={translate('Common.mainNavigation')}
        className="hidden xl:block"
        listClassName="flex items-center gap-layout-24"
        linkClassName="inline-flex min-h-layout-44 items-center text-label whitespace-nowrap uppercase underline-offset-4 hover:underline focus-visible:underline"
      />
      <div className="flex shrink-0 items-center gap-layout-8 lg:gap-layout-16 xl:gap-layout-24">
        <Suspense>
          <LocaleSwitcher className="hidden nav-language:flex" />
        </Suspense>
        <SitePhone
          className="inline-flex h-layout-46 w-layout-46 items-center justify-center gap-layout-8 border border-line text-functional whitespace-nowrap tabular-nums transition-colors duration-control ease-smooth hover:bg-brown hover:text-grey nav-phone:w-auto nav-phone:px-layout-16"
          numberClassName="sr-only nav-phone:not-sr-only"
        >
          <Icon name={IconName.PHONE} size={IconSize.SIZE_16} />
        </SitePhone>
        <LinkButton
          href={APARTMENTS_HREF}
          size={ButtonSize.SMALL}
          variant={ButtonVariant.SOLID}
          className="hidden min-h-layout-46 px-layout-16 nav-action:inline-flex"
        >
          {translate('Landing.apartments.label')}
        </LinkButton>
        <MobileMenu />
      </div>
    </SiteHeaderFrame>
  );
}

export { SiteHeader };
