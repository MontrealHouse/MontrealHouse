import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';

import { BinotelScripts } from '@/components/layout/binotel-scripts';
import { SiteShell } from '@/components/layout/site-shell';
import { getEnabledLocale } from '@/lib/i18n/locales';
import { routing } from '@/lib/i18n/routing';

import '../globals.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map(locale => ({ locale }));
}

export async function generateMetadata() {
  const translate = await getTranslations('Common');

  return { title: translate('siteName') };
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
      <BinotelScripts />
    </SiteShell>
  );
}
