import { getTranslations } from 'next-intl/server';

import { CountUp } from '@/components/home/shared/count-up';
import { RevealBlock } from '@/components/home/shared/reveal-block';
import { RevealLine } from '@/components/home/shared/reveal-line';
import { SectionLabel } from '@/components/home/shared/section-label';
import { Heading2 } from '@/components/ui/heading-2/heading-2';
import { Heading3 } from '@/components/ui/heading-3/heading-3';
import { Section } from '@/components/ui/section/section';
import { SectionSpacing } from '@/components/ui/section/section-spacing';
import { SectionSurface } from '@/components/ui/section/section-surface';
import { cn } from '@/lib/cn';

import {
  INSTALLMENT_COUNT_DURATION,
  PURCHASE_TERMS,
  TERMS_BLOCK_NUMBER,
} from './terms-data';

import styles from './terms.module.css';

async function Terms() {
  const translate = await getTranslations('Landing.terms');

  return (
    <Section
      id="terms"
      titleId="terms-title"
      spacing={SectionSpacing.NONE}
      surface={SectionSurface.DARK}
      className={styles.section}
    >
      <div className={cn(styles.columns, styles.heading, 'grid items-end')}>
        <div className="lg:col-span-4">
          <SectionLabel className={styles.eyebrow}>
            <span>{TERMS_BLOCK_NUMBER}</span>
            <span
              className="h-px w-layout-20 bg-current opacity-40"
              aria-hidden="true"
            />
            <span>{translate('label')}</span>
          </SectionLabel>
          <Heading2 id="terms-title">
            <RevealLine>{translate('title')}</RevealLine>
          </Heading2>
        </div>
        <RevealBlock className={cn(styles.intro, 'text-body lg:col-span-4')}>
          {translate('intro')}
        </RevealBlock>
      </div>

      <div className={cn(styles.columns, 'grid items-end')}>
        <div className="min-w-0 lg:col-span-4">
          <Heading3
            className={cn(styles.installmentTitle, 'text-detail-title')}
          >
            {translate('installments.title')}
          </Heading3>
          {translate.rich('installments.duration', {
            figure: chunks => (
              <p className="flex text-figure tabular-nums">{chunks}</p>
            ),
            prefix: chunks => (
              <span
                className={cn(
                  styles.prefix,
                  'shrink-0 self-start text-figure-prefix whitespace-nowrap'
                )}
              >
                {chunks}
              </span>
            ),
            count: () => (
              <CountUp
                value={PURCHASE_TERMS.installmentMonths}
                duration={INSTALLMENT_COUNT_DURATION}
              />
            ),
            unit: chunks => (
              <p className={cn(styles.unit, 'text-figure-caption')}>{chunks}</p>
            ),
          })}
          <p
            className={cn(
              styles.payment,
              'flex items-baseline border-bs border-line text-body-small text-muted'
            )}
          >
            {translate.rich('installments.initialPayment', {
              percent: PURCHASE_TERMS.initialPaymentPercent,
              amount: chunks => (
                <span className="text-detail-value whitespace-nowrap text-foreground">
                  {chunks}
                </span>
              ),
              caption: chunks => <span>{chunks}</span>,
            })}
          </p>
        </div>

        <dl
          className={cn(styles.details, 'border-be border-line lg:col-span-4')}
        >
          <div
            className={cn(
              styles.term,
              'grid grid-cols-[minmax(0,1fr)_auto] items-center border-bs border-line'
            )}
          >
            <dt className="text-detail-title">
              {translate('fullPayment.title')}
            </dt>
            <dd className="text-detail-value whitespace-nowrap">
              {translate('fullPayment.benefit', {
                percent: PURCHASE_TERMS.fullPaymentBenefitPercent,
              })}
            </dd>
          </div>
          <div
            className={cn(
              styles.term,
              'grid grid-cols-[minmax(0,1fr)_auto] border-bs border-line'
            )}
          >
            <dt className="text-detail-title">
              {translate('personalised.title')}
            </dt>
            <dd className="col-start-1 text-body-small text-muted">
              {translate('personalised.description')}
            </dd>
          </div>
        </dl>
      </div>
    </Section>
  );
}

export { Terms };
