import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';

import { ContactWidgets } from '@/components/layout/contact-widgets/contact-widgets';
import { SiteShell } from '@/components/layout/site-shell';
import { AnalyticsTags } from '@/lib/analytics/analytics-tags';
import { ClickTracking } from '@/lib/analytics/click-tracking';
import { getEnabledLocale } from '@/lib/i18n/locales';
import { routing } from '@/lib/i18n/routing';
import { toAbsoluteSiteUrl } from '@/lib/i18n/site-url';

import '../globals.css';

export function generateStaticParams() {
  return routing.locales.map(locale => ({ locale }));
}

export async function generateMetadata() {
  const translate = await getTranslations('Seo');

  return {
    metadataBase: new URL(toAbsoluteSiteUrl('/')),
    title: {
      default: translate('siteName'),
      template: translate('titleTemplate', { title: '%s' }),
    },
    description: translate('homeDescription'),
  };
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  const language = getEnabledLocale(locale);

  if (!language) {
    notFound();
  }

  return (
    <SiteShell language={language}>
      {children}
      <ContactWidgets language={language} />
      <AnalyticsTags />
      <ClickTracking />
    </SiteShell>
  );
}
