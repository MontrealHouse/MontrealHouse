import 'server-only';

import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';

import { getEnabledLocale } from '@/lib/i18n/locales';
import { toLanguageAlternates, toSiteUrl } from '@/lib/i18n/site-url';

import { LEGAL_ROUTES } from './legal-routes';

async function getLegalDocument(locale, documentType) {
  if (!getEnabledLocale(locale)) {
    notFound();
  }

  const { default: documents } = await import(
    `@/messages/legal/${locale}.json`
  );

  return documents[documentType];
}

async function getLegalMetadata(locale, documentType) {
  if (!getEnabledLocale(locale)) {
    notFound();
  }

  const [translateFooter, translateLegal] = await Promise.all([
    getTranslations({ locale, namespace: 'Landing.footer' }),
    getTranslations({ locale, namespace: 'Legal' }),
  ]);
  const { href, label } = LEGAL_ROUTES[documentType];

  return {
    title: translateFooter(label),
    description: translateLegal(`description.${documentType}`),
    alternates: {
      canonical: toSiteUrl(href, locale),
      languages: toLanguageAlternates(href),
    },
  };
}

export { getLegalDocument, getLegalMetadata };
