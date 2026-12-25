import { getTranslations } from 'next-intl/server';

import { SectionLabel } from '@/components/home/shared/section-label';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Heading2 } from '@/components/ui/heading-2/heading-2';
import { LinkButton } from '@/components/ui/link-button/link-button';
import { RevealLine } from '@/components/ui/reveal/reveal-line';
import { Section } from '@/components/ui/section/section';
import { SectionSpacing } from '@/components/ui/section/section-spacing';
import { cn } from '@/lib/cn';
import { DEVELOPER_WEBSITE_URL } from '@/lib/site/developer';

import { DEVELOPER_BLOCK_NUMBER, DEVELOPER_STAT_KEYS } from './developer-data';
import { DeveloperFacade } from './developer-facade';

import styles from './developer.module.css';

const MAX_STANDARD_STAT_LENGTH = 6;

async function Developer() {
  const translate = await getTranslations('Landing.developer');

  return (
    <Section
      isContained
      id="developer"
      titleId="dev-title"
      spacing={SectionSpacing.NONE}
      className={cn('grid items-center', styles.section)}
    >
      <DeveloperFacade alt={translate('imageAlt')} />
      <div className={cn('grid min-w-0', styles.copy)}>
        <SectionLabel className={styles.label} number={DEVELOPER_BLOCK_NUMBER}>
          <span>{translate('label')}</span>
        </SectionLabel>
        <Heading2 id="dev-title">
          <RevealLine>{translate('title')}</RevealLine>
        </Heading2>
        <p className={styles.paragraph}>{translate('paragraphs.experience')}</p>
        <p className={styles.paragraph}>{translate('paragraphs.project')}</p>
        <dl
          className={cn('grid grid-cols-3 border-bs border-line', styles.stats)}
        >
          {DEVELOPER_STAT_KEYS.map(key => {
            const value = translate(`stats.${key}.value`);

            return (
              <div className={styles.stat} key={key}>
                <dt
                  className={cn(
                    'text-developer-stat whitespace-nowrap',
                    value.length > MAX_STANDARD_STAT_LENGTH && styles.longValue
                  )}
                >
                  {value}
                </dt>
                <dd className="mt-layout-8 text-developer-caption wrap-anywhere text-muted">
                  {translate(`stats.${key}.label`)}
                </dd>
              </div>
            );
          })}
        </dl>
        <LinkButton
          className={cn('justify-self-start', styles.link)}
          href={DEVELOPER_WEBSITE_URL}
          hasArrow
          variant={ButtonVariant.TEXT}
        >
          {translate('moreAboutDeveloper')}
        </LinkButton>
      </div>
    </Section>
  );
}

export { Developer };
