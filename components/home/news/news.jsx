import { getLocale, getTranslations } from 'next-intl/server';

import { SectionLabel } from '@/components/home/shared/section-label';
import { Heading2 } from '@/components/ui/heading-2/heading-2';
import { RevealLine } from '@/components/ui/reveal/reveal-line';
import { Section } from '@/components/ui/section/section';
import { NewsView } from '@/lib/analytics/news-view';
import { getLatestPublishedNews } from '@/lib/news/published-queries';

import { NewsEmpty } from './news-empty';
import { NewsRail } from './news-rail';

const NEWS_BLOCK_NUMBER = '06';
const NEWS_SECTION_ID = 'news';
const HEAD_CLASS =
  'mb-section-heading md:flex md:items-end md:justify-between md:gap-gutter';

async function News() {
  const [translate, translateFooter, locale] = await Promise.all([
    getTranslations('Landing.news'),
    getTranslations('Landing.footer'),
    getLocale(),
  ]);
  const { news: latestNews, hasMore } = await getLatestPublishedNews(locale);
  const railLabels = {
    list: translate('sliderLabel'),
    previous: translate('previousArticle'),
    next: translate('nextArticle'),
    loading: translate('loading'),
    error: translate('loadError'),
    retry: translate('retry'),
  };
  const heading = (
    <div>
      <SectionLabel className="mb-eyebrow-heading" number={NEWS_BLOCK_NUMBER}>
        <span>{translate('label')}</span>
      </SectionLabel>
      <Heading2 id="news-title">
        <RevealLine>{translate('title')}</RevealLine>
      </Heading2>
    </div>
  );

  return (
    <Section isContained id={NEWS_SECTION_ID} titleId="news-title">
      <NewsView sectionId={NEWS_SECTION_ID} />
      {latestNews.length > 0 ? (
        <NewsRail
          headClassName={HEAD_CLASS}
          heading={heading}
          initialHasMore={hasMore}
          initialNews={latestNews}
          labels={railLabels}
          locale={locale}
        />
      ) : (
        <>
          <div className={HEAD_CLASS}>{heading}</div>
          <NewsEmpty
            title={translate('empty.title')}
            text={translate('empty.text')}
            socialLabel={translateFooter('social')}
          />
        </>
      )}
    </Section>
  );
}

export { News };
