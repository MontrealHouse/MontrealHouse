import 'server-only';

import { getTranslations } from 'next-intl/server';

import { toSiteUrl } from '@/lib/i18n/site-url';
import { NEWS_HREF } from '@/lib/site/navigation';

import { HOME_PATH } from './indexable-routes';
import {
  getSiteStructuredData,
  toOrganizationReference,
} from './site-structured-data';

const getNewsStructuredData = async ({ locale, href, news, coverUrl }) => {
  const [site, translateNews, translateLanding] = await Promise.all([
    getSiteStructuredData(locale),
    getTranslations({ locale, namespace: 'News' }),
    getTranslations({ locale, namespace: 'Landing.news' }),
  ]);
  const url = toSiteUrl(href, locale);
  const breadcrumbs = [
    {
      name: translateNews('breadcrumbs.home'),
      item: toSiteUrl(HOME_PATH, locale),
    },
    { name: translateLanding('label'), item: toSiteUrl(NEWS_HREF, locale) },
    { name: news.title, item: url },
  ];

  return [
    ...site,
    {
      '@type': 'NewsArticle',
      '@id': `${url}#article`,
      mainEntityOfPage: url,
      headline: news.title,
      inLanguage: locale,
      datePublished: (news.firstPublishedAt ?? news.publishedOn)?.toISOString(),
      dateModified: news.publishedAt?.toISOString(),
      image: coverUrl ?? undefined,
      publisher: toOrganizationReference(),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        ...crumb,
      })),
    },
  ];
};

export { getNewsStructuredData };
