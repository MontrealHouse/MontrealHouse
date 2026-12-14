import { getTranslations } from 'next-intl/server';

import { Section } from '@/components/ui/section/section';

import { CONTACTS_BLOCK_NUMBER, CONTACTS_PHONE } from './contacts-data';

async function Contacts() {
  const translate = await getTranslations('Landing.contacts');

  return (
    <Section id="contacts" titleId="contacts-title">
      <p>
        {CONTACTS_BLOCK_NUMBER} {translate('label')}
      </p>
      <h2 id="contacts-title">{translate('title')}</h2>
      <a
        className="underline"
        href={`tel:${CONTACTS_PHONE.replaceAll(' ', '')}`}
      >
        {CONTACTS_PHONE}
      </a>
      <dl>
        <dt>{translate('address.label')}</dt>
        <dd>{translate('address.value')}</dd>
        <dt>{translate('hours.label')}</dt>
        <dd>
          {translate('hours.weekdays')}
          <br />
          {translate('hours.weekends')}
        </dd>
      </dl>
      <div data-slot="contacts-map" />
      <div data-slot="contacts-form" />
    </Section>
  );
}

export { Contacts };
