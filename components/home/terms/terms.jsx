import { getTranslations } from 'next-intl/server';

import { RevealBlock } from '@/components/home/shared/reveal-block';
import { RevealLine } from '@/components/home/shared/reveal-line';
import { Heading2 } from '@/components/ui/heading-2/heading-2';
import { Heading3 } from '@/components/ui/heading-3/heading-3';
import { Section } from '@/components/ui/section/section';

import { PURCHASE_TERMS, TERMS_BLOCK_NUMBER } from './terms-data';

async function Terms() {
  const translate = await getTranslations('Landing.terms');

  return (
    <Section id="terms" titleId="terms-title">
      <RevealBlock>
        {TERMS_BLOCK_NUMBER} {translate('label')}
      </RevealBlock>
      <Heading2 id="terms-title">
        <RevealLine>{translate('title')}</RevealLine>
      </Heading2>
      <RevealBlock>{translate('intro')}</RevealBlock>
      <Heading3>{translate('installments.title')}</Heading3>
      <RevealBlock>
        {translate('installments.duration', {
          months: PURCHASE_TERMS.installmentMonths,
        })}
      </RevealBlock>
      <RevealBlock>
        {translate('installments.initialPayment', {
          percent: PURCHASE_TERMS.initialPaymentPercent,
        })}
      </RevealBlock>
      <RevealBlock as="dl">
        <dt>{translate('fullPayment.title')}</dt>
        <dd>
          {translate('fullPayment.benefit', {
            percent: PURCHASE_TERMS.fullPaymentBenefitPercent,
          })}
        </dd>
        <dt>{translate('personalised.title')}</dt>
        <dd>{translate('personalised.description')}</dd>
      </RevealBlock>
    </Section>
  );
}

export { Terms };
