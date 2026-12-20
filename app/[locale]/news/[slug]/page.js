import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';

import { LeadEntryProvider } from '@/components/forms/lead-form/lead-entry-provider';
import { NewsArticle } from '@/components/news/news-article';
import { Contacts } from '@/components/ui/contacts/contacts';
import { Reveal } from '@/components/ui/reveal/reveal';
import { StructuredData } from '@/components/ui/structured-data/structured-data';
import { toSiteUrl } from '@/lib/i18n/site-url';
import { getMediaUrl } from '@/lib/media/media-delivery';
import { toNewsHref } from '@/lib/news/news-href';
import {
  getNeighbourNews,
  getPublishedNews,
  getPublishedNewsLocales,
} from '@/lib/news/published-queries';
import { getNewsStructuredData } from '@/lib/seo/news-structured-data';
import { getPublicMetadata } from '@/lib/seo/public-metadata';
import { RichTextBlockType } from '@/lib/validation/rich-text/rich-text-block-type';

const OPEN_GRAPH_IMAGE_WIDTH = 1200;

const toFirstParagraphText = blocks =>
  blocks
    .find(({ type }) => type === RichTextBlockType.PARAGRAPH)
    ?.children.map(({ text }) => text)
    .join('')
    .trim();

const toCoverUrl = cover =>
  cover ? getMediaUrl(cover.image, OPEN_GRAPH_IMAGE_WIDTH) : null;

export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const news = await getPublishedNews(locale, slug);

  if (!news) {
    return {};
  }

  const [availableLocales, translate] = await Promise.all([
    getPublishedNewsLocales(slug),
    getTranslations({ locale, namespace: 'Seo' }),
  ]);
  const href = toNewsHref(news.slug);
  const description =
    toFirstParagraphText(news.blocks) ||
    translate('newsDescription', { title: news.title });
  const coverUrl = toCoverUrl(news.cover);
  const openGraph = {
    type: 'article',
    publishedTime: news.firstPublishedAt?.toISOString(),
    modifiedTime: news.publishedAt?.toISOString(),
    ...(coverUrl && { images: [{ url: coverUrl, alt: news.cover.alt }] }),
  };

  return getPublicMetadata({
    locale,
    href,
    title: news.title,
    description,
    availableLocales,
    openGraph,
  });
}

export default async function NewsPage({ params }) {
  const { locale, slug } = await params;
  const news = await getPublishedNews(locale, slug);

  if (!news) {
    notFound();
  }

  const href = toNewsHref(news.slug);
  const [neighbours, structuredData] = await Promise.all([
    getNeighbourNews(locale, news),
    getNewsStructuredData({
      locale,
      href,
      news,
      coverUrl: toCoverUrl(news.cover),
    }),
  ]);

  return (
    <main id="main" tabIndex={-1} className="scroll-mt-header">
      <StructuredData nodes={structuredData} />
      <Reveal>
        <LeadEntryProvider>
          <NewsArticle
            locale={locale}
            neighbours={neighbours}
            news={news}
            pageUrl={toSiteUrl(href, locale)}
          />
          <Contacts hasMap={false} />
        </LeadEntryProvider>
      </Reveal>
    </main>
  );
}
