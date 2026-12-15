import { getTranslations } from 'next-intl/server';
import { Suspense } from 'react';

import { LocaleSwitcher } from '@/components/layout/locale-switcher';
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
import { getButtonClasses } from '@/components/ui/button/button-classes';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';
import { IconSize } from '@/components/ui/icon/icon-size';
import { LinkButton } from '@/components/ui/link-button/link-button';
import { Link } from '@/lib/i18n/navigation';

import { MobileMenuDialog } from './mobile-menu-dialog';

async function MobileMenu() {
  const translate = await getTranslations();
  const brand = (
    <Link
      href={HOME_HREF}
      aria-label={translate('Common.brandHome')}
      className="inline-flex min-h-layout-44 shrink-0 items-center"
    >
      <SiteLogo className={SITE_BAR_LOGO_CLASS} />
    </Link>
  );
  const phone = (
    <SitePhone
      className={getButtonClasses({ variant: ButtonVariant.ICON_LIGHT })}
      numberClassName="sr-only"
    >
      <Icon name={IconName.PHONE} size={IconSize.SIZE_16} />
    </SitePhone>
  );

  return (
    <MobileMenuDialog
      brand={brand}
      phone={phone}
      label={translate('Common.mobileMenu')}
      openLabel={translate('Common.openMenu')}
      closeLabel={translate('Common.closeMenu')}
    >
      <SiteNavigation
        label={translate('Common.mainNavigation')}
        isNumbered
        className="mb-layout-24 shrink-0 px-(--page-padding) pt-layout-24 lg:pt-layout-36"
        listClassName="grid"
        linkClassName="flex items-baseline gap-layout-16 border-be border-blush/20 py-layout-12 text-menu-item underline-offset-4 hover:underline focus-visible:underline"
      />
      <div className="mt-auto flex shrink-0 flex-wrap items-center justify-between gap-layout-16 px-(--page-padding) pt-layout-8 pb-layout-32 lg:pb-layout-48">
        <Suspense>
          <LocaleSwitcher
            className="nav-language:hidden"
            linkClassName="ps-0 pe-layout-12 text-button"
          />
        </Suspense>
        <SitePhone className="text-menu-phone whitespace-nowrap tabular-nums underline-offset-4 hover:underline focus-visible:underline" />
        <LinkButton
          href={APARTMENTS_HREF}
          variant={ButtonVariant.LIGHT}
          hasArrow
        >
          {translate('Landing.apartments.label')}
        </LinkButton>
      </div>
    </MobileMenuDialog>
  );
}

export { MobileMenu };
