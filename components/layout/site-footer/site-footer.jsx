import { getTranslations } from 'next-intl/server';

import { SiteLogo } from '@/components/layout/shared/site-logo';
import { SiteNavigation } from '@/components/layout/shared/site-navigation';
import { SitePhone } from '@/components/layout/shared/site-phone';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { LinkButton } from '@/components/ui/link-button/link-button';
import { Link } from '@/lib/i18n/navigation';
import { APARTMENTS_HREF, HOME_HREF } from '@/lib/site/navigation';
import { SOCIAL_LINKS } from '@/lib/site/social-links';

import { FooterWordmark } from './footer-wordmark';
import { LEGAL_LINKS } from './site-footer-data';

const HEADING_CLASS = 'mb-layout-16 text-label text-mauve uppercase';
const LINK_CLASS =
  'inline-block underline-offset-4 hover:underline focus-visible:underline';

async function SiteFooter() {
  const translate = await getTranslations();
  const menuLabel = translate('Landing.footer.menu');
  const socialLabel = translate('Landing.footer.social');

  return (
    <footer
      id="footer"
      className="scroll-mt-header border-bs border-line bg-grey text-brown"
    >
      <div className="site-container grid grid-cols-8 items-start gap-x-gutter gap-y-layout-32 px-(--page-padding) pt-layout-48 pb-layout-32 md:pt-layout-64 lg:gap-y-layout-48 lg:pt-layout-96 lg:pb-layout-48 xl:gap-y-layout-64 xl:pt-layout-128 xl:pb-layout-64">
        <div className="col-span-full grid justify-items-start gap-gutter lg:col-span-3">
          <Link href={HOME_HREF} aria-label={translate('Common.brandHome')}>
            <SiteLogo className="h-auto w-[220px] max-w-full" />
          </Link>
          <LinkButton
            href={APARTMENTS_HREF}
            variant={ButtonVariant.SOLID}
            hasArrow
          >
            {translate('Landing.apartments.label')}
          </LinkButton>
        </div>
        <SiteNavigation
          label={menuLabel}
          heading={<h2 className={HEADING_CLASS}>{menuLabel}</h2>}
          className="col-span-4 md:col-span-3 lg:col-span-2"
          listClassName="grid gap-layout-8"
          linkClassName={LINK_CLASS}
        />
        <div className="col-span-4 md:col-span-3 lg:col-span-2">
          <h2 className={HEADING_CLASS}>
            {translate('Landing.contacts.label')}
          </h2>
          <address className="grid justify-items-start gap-layout-8 not-italic">
            <SitePhone className={LINK_CLASS} />
            <p>{translate('Landing.contacts.address.value')}</p>
            <p>
              {translate('Landing.contacts.hours.weekdays')}
              <br />
              {translate('Landing.contacts.hours.weekends')}
            </p>
          </address>
        </div>
        <nav
          aria-label={socialLabel}
          className="col-span-full md:col-span-2 lg:col-span-1"
        >
          <h2 className={HEADING_CLASS}>{socialLabel}</h2>
          <ul className="grid w-fit grid-cols-2 gap-x-layout-24 gap-y-layout-8 md:grid-cols-1">
            {SOCIAL_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener"
                  className={LINK_CLASS}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <FooterWordmark />
      <div className="site-container grid items-center gap-x-layout-24 gap-y-layout-8 px-(--page-padding) py-gutter text-fine text-mauve lg:grid-cols-[auto_1fr] xl:gap-x-layout-48">
        <p>{translate('Landing.footer.copyright')}</p>
        <nav aria-label={translate('Landing.footer.documents')}>
          <ul className="flex flex-wrap gap-x-gutter gap-y-layout-6">
            {LEGAL_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  prefetch={false}
                  className="inline-block underline decoration-current/40 underline-offset-4 transition-colors duration-control ease-smooth hover:text-brown focus-visible:text-brown"
                >
                  {translate(`Landing.footer.${label}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="col-span-full max-w-[90ch]">
          {translate('Landing.footer.disclaimer')}
        </p>
      </div>
    </footer>
  );
}

export { SiteFooter };
