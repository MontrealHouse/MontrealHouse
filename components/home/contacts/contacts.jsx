import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';

import { LeadForm } from '@/components/forms/lead-form/lead-form';
import { RevealBlock } from '@/components/home/shared/reveal-block';
import { RevealLine } from '@/components/home/shared/reveal-line';
import { Heading2 } from '@/components/ui/heading-2/heading-2';
import { Section } from '@/components/ui/section/section';
import { SectionSurface } from '@/components/ui/section/section-surface';

import { CONTACTS_BLOCK_NUMBER, CONTACTS_PHONE } from './contacts-data';

async function Contacts() {
  const translate = await getTranslations('Landing.contacts');
  const messages = await getMessages();
  const errorMessages = messages.Errors;
  const landingMessages = messages.Landing;
  const formMessages = {
    Errors: errorMessages,
    Landing: { contacts: { form: landingMessages.contacts.form } },
  };

  return (
    <Section
      id="contacts"
      titleId="contacts-title"
      surface={SectionSurface.PRIMARY}
    >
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
      <NextIntlClientProvider messages={formMessages}>
        <LeadForm />
      </NextIntlClientProvider>
    </Section>
  );
}

export { Contacts };
