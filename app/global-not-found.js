import { getTranslations } from 'next-intl/server';

import { SiteShell } from '@/components/layout/site-shell';
import { NotFoundScreen } from '@/components/ui/status-screen/not-found-screen';
import { ERROR_MESSAGES_NAMESPACE } from '@/lib/i18n/error-messages';
import { defaultLocale, getEnabledLocale } from '@/lib/i18n/locales';

import './globals.css';

export async function generateMetadata() {
  const translate = await getTranslations({
    locale: defaultLocale,
    namespace: ERROR_MESSAGES_NAMESPACE,
  });

  return { title: translate('notFound') };
}

export default function GlobalNotFound() {
  const language = getEnabledLocale(defaultLocale);

  return (
    <SiteShell language={language}>
      <NotFoundScreen locale={defaultLocale} />
    </SiteShell>
  );
}
