import { getLocale, getTranslations } from 'next-intl/server';

import { SectionLabel } from '@/components/home/shared/section-label';
import { Heading2 } from '@/components/ui/heading-2/heading-2';
import { NewsCard } from '@/components/ui/news-card/news-card';
import { RevealLine } from '@/components/ui/reveal/reveal-line';
import { Section } from '@/components/ui/section/section';
import { getLatestPublishedNews } from '@/lib/news/published-queries';

import { NewsEmpty } from './news-empty';
import { NewsRail } from './news-rail';

const NEWS_BLOCK_NUMBER = '06';
const LATEST_NEWS_LIMIT = 10;
const CARD_SIZES = '(min-width: 768px) 30vw, 82vw';
const HEAD_CLASS =
  'mb-section-heading md:flex md:items-end md:justify-between md:gap-gutter';

async function News() {
  const [translate, translateFooter, locale] = await Promise.all([
    getTranslations('Landing.news'),
    getTranslations('Landing.footer'),
    getLocale(),
  ]);
  const latestNews = await getLatestPublishedNews(locale, LATEST_NEWS_LIMIT);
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
    <Section id="news" titleId="news-title">
      {latestNews.length > 0 ? (
        <NewsRail
          headClassName={HEAD_CLASS}
          heading={heading}
          label={translate('sliderLabel')}
          previousLabel={translate('previousArticle')}
          nextLabel={translate('nextArticle')}
        >
          {latestNews.map(news => (
            <li key={news.id} className="snap-start">
              <NewsCard news={news} locale={locale} sizes={CARD_SIZES} />
            </li>
          ))}
        </NewsRail>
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
