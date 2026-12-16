import { getTranslations } from 'next-intl/server';

import { RevealLine } from '@/components/home/shared/reveal-line';
import { SectionLabel } from '@/components/home/shared/section-label';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Heading2 } from '@/components/ui/heading-2/heading-2';
import { LinkButton } from '@/components/ui/link-button/link-button';
import { Section } from '@/components/ui/section/section';
import { SectionSpacing } from '@/components/ui/section/section-spacing';
import { cn } from '@/lib/cn';

import {
  DEVELOPER_BLOCK_NUMBER,
  DEVELOPER_STAT_KEYS,
  DEVELOPER_WEBSITE_URL,
} from './developer-data';
import { DeveloperFacade } from './developer-facade';

import styles from './developer.module.css';

const MAX_STANDARD_STAT_LENGTH = 6;

async function Developer() {
  const t = await getTranslations('Landing.developer');

  return (
    <Section
      id="developer"
      titleId="dev-title"
      spacing={SectionSpacing.NONE}
      className={cn('grid items-center', styles.section)}
    >
      <DeveloperFacade alt={t('imageAlt')} />
      <div className={cn('grid min-w-0', styles.copy)}>
        <SectionLabel className={styles.label}>
          <span className={cn('tabular-nums', styles.number)}>
            {DEVELOPER_BLOCK_NUMBER}
          </span>
          <span>{t('label')}</span>
        </SectionLabel>
        <Heading2 id="dev-title">
          <RevealLine>{t('title')}</RevealLine>
        </Heading2>
        <p className={styles.paragraph}>{t('paragraphs.experience')}</p>
        <p className={styles.paragraph}>{t('paragraphs.project')}</p>
        <dl
          className={cn('grid grid-cols-3 border-bs border-line', styles.stats)}
        >
          {DEVELOPER_STAT_KEYS.map(key => {
            const value = t(`stats.${key}.value`);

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
                  {t(`stats.${key}.label`)}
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
          {t('moreAboutDeveloper')}
        </LinkButton>
      </div>
    </Section>
  );
}

export { Developer };
