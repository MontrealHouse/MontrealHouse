import { getTranslations } from 'next-intl/server';

import { RevealBlock } from '@/components/home/shared/reveal-block';
import { RevealLine } from '@/components/home/shared/reveal-line';
import {
  HOME_HREF,
  NEWS_HREF,
} from '@/components/layout/shared/site-navigation-data';
import { Breadcrumbs } from '@/components/ui/breadcrumbs/breadcrumbs';
import { Heading1 } from '@/components/ui/heading-1/heading-1';
import { NewsMeta } from '@/components/ui/news-meta/news-meta';
import { cn } from '@/lib/cn';

import { NewsBody } from './news-body';
import { NewsCover } from './news-cover';
import { NewsFoot } from './news-foot';
import { NewsGallery } from './news-gallery/news-gallery';
import { NewsNeighbours } from './news-neighbours';

const COLUMN_CLASS = 'mx-auto w-full max-w-[680px]';
const BLOCK_SPACE_CLASS = 'mt-layout-44 md:mt-layout-64';

async function NewsArticle({ locale, neighbours, news, pageUrl }) {
  const [translate, translateLanding] = await Promise.all([
    getTranslations('News'),
    getTranslations('Landing.news'),
  ]);
  const crumbs = [
    { href: HOME_HREF, label: translate('breadcrumbs.home') },
    { href: NEWS_HREF, label: translateLanding('label') },
    { label: news.title },
  ];
  const photos = news.gallery.map(photo => ({
    ...photo,
    openLabel: translate('openPhoto', { alt: photo.alt }),
  }));
  const galleryLabels = {
    title: translate('photos'),
    lightbox: {
      dialog: translate('photos'),
      previous: translate('lightbox.previous'),
      next: translate('lightbox.next'),
      close: translate('lightbox.close'),
    },
  };
  const footLabels = {
    requestCall: translate('requestCall'),
    share: translate('share'),
  };
  const neighbourLabels = {
    more: translate('more'),
    previous: translateLanding('previousArticle'),
    next: translateLanding('nextArticle'),
    all: translateLanding('allNews'),
  };

  return (
    <>
      <article className="px-(--page-padding) pt-(--page-padding) pb-layout-48 md:pb-layout-56 lg:pb-layout-80 xl:pb-layout-120">
        <header>
          <Breadcrumbs label={translate('breadcrumbs.label')} items={crumbs} />
          <RevealBlock
            as="div"
            className="mt-layout-28 lg:mt-layout-40 xl:mt-layout-56"
          >
            <NewsMeta
              locale={locale}
              publishedOn={news.publishedOn}
              typeName={news.typeName}
              dateClassName="text-body"
            />
          </RevealBlock>
          <Heading1 className="mt-layout-16 max-w-[26em] text-page-title text-balance wrap-break-word uppercase md:mt-layout-12 lg:mt-layout-18 xl:mt-layout-24">
            <RevealLine>{news.title}</RevealLine>
          </Heading1>
          <NewsCover
            cover={news.cover}
            className="mt-layout-32 lg:mt-layout-48 xl:mt-layout-64"
          />
        </header>
        <NewsBody
          blocks={news.blocks}
          className={cn(COLUMN_CLASS, BLOCK_SPACE_CLASS)}
        />
        <NewsGallery
          photos={photos}
          labels={galleryLabels}
          className={BLOCK_SPACE_CLASS}
        />
        <NewsFoot
          labels={footLabels}
          pageUrl={pageUrl}
          className={cn(COLUMN_CLASS, 'mt-layout-36 md:mt-layout-48')}
        />
      </article>
      <NewsNeighbours
        labels={neighbourLabels}
        locale={locale}
        neighbours={neighbours}
      />
    </>
  );
}

export { NewsArticle };
