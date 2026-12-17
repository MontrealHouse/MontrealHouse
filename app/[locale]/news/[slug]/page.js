import { notFound } from 'next/navigation';

import { LeadEntryProvider } from '@/components/forms/lead-form/lead-entry-provider';
import { Contacts } from '@/components/home/contacts/contacts';
import { Reveal } from '@/components/home/shared/reveal';
import { NewsArticle } from '@/components/news/news-article';
import { toLanguageAlternates, toSiteUrl } from '@/lib/i18n/site-url';
import { getMediaUrl } from '@/lib/media/media-delivery';
import { toNewsHref } from '@/lib/news/news-href';
import {
  getNeighbourNews,
  getPublishedNews,
} from '@/lib/news/published-queries';
import { RichTextBlockType } from '@/lib/validation/rich-text/rich-text-block-type';

const OPEN_GRAPH_IMAGE_WIDTH = 1200;
const OPEN_GRAPH_TYPE = 'article';

const toFirstParagraphText = blocks =>
  blocks
    .find(({ type }) => type === RichTextBlockType.PARAGRAPH)
    ?.children.map(({ text }) => text)
    .join('');

const toOpenGraphImages = cover => {
  const url = cover ? getMediaUrl(cover.image, OPEN_GRAPH_IMAGE_WIDTH) : null;

  return url ? [{ url, alt: cover.alt }] : undefined;
};

export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const news = await getPublishedNews(locale, slug);

  if (!news) {
    return {};
  }

  const href = toNewsHref(news.slug);
  const description = toFirstParagraphText(news.blocks);

  return {
    title: news.title,
    description,
    alternates: { languages: toLanguageAlternates(href) },
    openGraph: {
      type: OPEN_GRAPH_TYPE,
      title: news.title,
      description,
      url: toSiteUrl(href, locale),
      images: toOpenGraphImages(news.cover),
    },
  };
}

export default async function NewsPage({ params }) {
  const { locale, slug } = await params;
  const news = await getPublishedNews(locale, slug);

  if (!news) {
    notFound();
  }

  const neighbours = await getNeighbourNews(locale, news);

  return (
    <main id="main" tabIndex={-1} className="scroll-mt-header">
      <Reveal>
        <LeadEntryProvider>
          <NewsArticle
            locale={locale}
            neighbours={neighbours}
            news={news}
            pageUrl={toSiteUrl(toNewsHref(news.slug), locale)}
          />
          <Contacts hasMap={false} />
        </LeadEntryProvider>
      </Reveal>
    </main>
  );
}
