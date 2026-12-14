import { getTranslations } from 'next-intl/server';

import { RevealBlock } from '@/components/home/shared/reveal-block';
import { RevealLine } from '@/components/home/shared/reveal-line';
import { Heading2 } from '@/components/ui/heading-2/heading-2';
import { Section } from '@/components/ui/section/section';

import { CONTACTS_BLOCK_NUMBER, CONTACTS_PHONE } from './contacts-data';

async function Contacts() {
  const translate = await getTranslations('Landing.contacts');

  return (
    <Section id="contacts" titleId="contacts-title">
      <RevealBlock>
        {CONTACTS_BLOCK_NUMBER} {translate('label')}
      </RevealBlock>
      <Heading2 id="contacts-title">
        <RevealLine>{translate('title')}</RevealLine>
      </Heading2>
      <a
        className="underline"
        href={`tel:${CONTACTS_PHONE.replaceAll(' ', '')}`}
      >
        {CONTACTS_PHONE}
      </a>
      <RevealBlock as="dl">
        <dt>{translate('address.label')}</dt>
        <dd>{translate('address.value')}</dd>
        <dt>{translate('hours.label')}</dt>
        <dd>
          {translate('hours.weekdays')}
          <br />
          {translate('hours.weekends')}
        </dd>
      </RevealBlock>
      <div data-slot="contacts-map" />
      <div data-slot="contacts-form" />
    </Section>
  );
}

export { Contacts };
