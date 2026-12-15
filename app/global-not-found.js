import { getTranslations } from 'next-intl/server';

import { SiteShell } from '@/components/layout/site-shell';
import { ErrorScreen } from '@/components/ui/status-screen/error-screen';
import { defaultLocale, getEnabledLocale } from '@/lib/i18n/locales';
import { UnlocalizedLink } from '@/lib/i18n/navigation';

import './globals.css';

export async function generateMetadata() {
  const translate = await getTranslations({
    locale: defaultLocale,
    namespace: 'Errors',
  });

  return { title: translate('notFound') };
}

export default async function GlobalNotFound() {
  const language = getEnabledLocale(defaultLocale);
  const translate = await getTranslations({ locale: defaultLocale });
  const copy = {
    title: translate('Errors.notFound'),
    home: translate('Common.home'),
  };

  return (
    <SiteShell language={language}>
      <ErrorScreen copy={copy} homeComponent={UnlocalizedLink} />
    </SiteShell>
  );
}
