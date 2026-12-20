import { routing } from '@/lib/i18n/routing';
import { toLanguageAlternates, toSiteUrl } from '@/lib/i18n/site-url';
import { toNewsHref } from '@/lib/news/news-href';
import { getPublishedNewsSitemapItems } from '@/lib/news/published-queries';
import { INDEXABLE_STATIC_PATHS } from '@/lib/seo/indexable-routes';

export const dynamic = 'force-dynamic';

const toLocalizedEntries = (href, locales, lastModified) => {
  const languages = toLanguageAlternates(href, locales);

  return locales.map(locale => ({
    url: toSiteUrl(href, locale),
    lastModified,
    alternates: { languages },
  }));
};

export default async function sitemap() {
  const news = await getPublishedNewsSitemapItems();

  return [
    ...INDEXABLE_STATIC_PATHS.flatMap(href =>
      toLocalizedEntries(href, routing.locales)
    ),
    ...news.flatMap(({ slug, publishedOn, locales }) =>
      toLocalizedEntries(toNewsHref(slug), locales, publishedOn ?? undefined)
    ),
  ];
}
