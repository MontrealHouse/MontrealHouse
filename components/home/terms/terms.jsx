import { getTranslations } from 'next-intl/server';

import { Section } from '@/components/ui/section/section';

import { PURCHASE_TERMS, TERMS_BLOCK_NUMBER } from './terms-data';

async function Terms() {
  const translate = await getTranslations('Landing.terms');

  return (
    <Section id="terms" titleId="terms-title">
      <p>
        {TERMS_BLOCK_NUMBER} {translate('label')}
      </p>
      <h2 id="terms-title">{translate('title')}</h2>
      <p>{translate('intro')}</p>
      <h3>{translate('installments.title')}</h3>
      <p>
        {translate('installments.duration', {
          months: PURCHASE_TERMS.installmentMonths,
        })}
      </p>
      <p>
        {translate('installments.initialPayment', {
          percent: PURCHASE_TERMS.initialPaymentPercent,
        })}
      </p>
      <dl>
        <dt>{translate('fullPayment.title')}</dt>
        <dd>
          {translate('fullPayment.benefit', {
            percent: PURCHASE_TERMS.fullPaymentBenefitPercent,
          })}
        </dd>
        <dt>{translate('personalised.title')}</dt>
        <dd>{translate('personalised.description')}</dd>
      </dl>
    </Section>
  );
}

export { Terms };
