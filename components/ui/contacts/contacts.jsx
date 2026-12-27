import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getMessages, getTranslations } from 'next-intl/server';

import { LeadForm } from '@/components/forms/lead-form/lead-form';
import { SectionLabel } from '@/components/home/shared/section-label';
import { SiteMap } from '@/components/home/shared/site-map/site-map';
import {
  SITE_MAP_LABEL_KEYS,
  SITE_MAP_URL,
} from '@/components/home/shared/site-map/site-map-data';
import { SitePhone } from '@/components/layout/shared/site-phone';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Heading2 } from '@/components/ui/heading-2/heading-2';
import { LinkButton } from '@/components/ui/link-button/link-button';
import { RevealLine } from '@/components/ui/reveal/reveal-line';
import { Section } from '@/components/ui/section/section';
import { SectionSpacing } from '@/components/ui/section/section-spacing';
import { SectionSurface } from '@/components/ui/section/section-surface';
import { AnalyticsEvent } from '@/lib/analytics/events';
import { cn } from '@/lib/cn';
import { CONTACTS_HREF } from '@/lib/site/navigation';

import { CONTACTS_BLOCK_NUMBER } from './contacts-data';
import { ContactsDiagram } from './contacts-diagram';

import styles from './contacts.module.css';

const MAP_LINK_ID = 'contacts-map-link';
const CONTACTS_ID = CONTACTS_HREF.hash;
// Keep the current path and query when the browser submits without JavaScript.
const FORM_PERMALINK = `#${CONTACTS_ID}`;

async function Contacts({ hasMap = true }) {
  const [translate, mapTranslations, messages, locale] = await Promise.all([
    getTranslations('Landing.contacts'),
    getTranslations('Landing.location.map'),
    getMessages(),
    getLocale(),
  ]);
  const formMessages = {
    Errors: messages.Errors,
    Landing: { contacts: { form: messages.Landing.contacts.form } },
  };
  const mapLabels = Object.fromEntries(
    SITE_MAP_LABEL_KEYS.map(key => [key, mapTranslations(key)])
  );
  mapLabels.interactiveLabel = translate('map.interactiveLabel');

  return (
    <Section
      isContained
      id={CONTACTS_ID}
      titleId="contacts-title"
      spacing={SectionSpacing.NONE}
      surface={SectionSurface.PRIMARY}
      className={cn('grid lg:grid-cols-2', styles.section)}
    >
      <div className="flex min-w-0 flex-col">
        <SectionLabel className={styles.label} number={CONTACTS_BLOCK_NUMBER}>
          <span>{translate('label')}</span>
        </SectionLabel>
        <Heading2 id="contacts-title">
          <RevealLine>{translate('title')}</RevealLine>
        </Heading2>
        <SitePhone
          className={cn(
            'self-start text-contact-phone tabular-nums',
            styles.phone
          )}
          data-track={AnalyticsEvent.PHONE_CLICK}
        />
        <dl className={cn('grid border-bs border-line', styles.details)}>
          <div>
            <dt className={cn('text-label uppercase', styles.detailLabel)}>
              {translate('address.label')}
            </dt>
            <dd className="mt-layout-6 text-body-small">
              {translate('address.value')}
            </dd>
          </div>
          <div>
            <dt className={cn('text-label uppercase', styles.detailLabel)}>
              {translate('hours.label')}
            </dt>
            <dd className="mt-layout-6 text-body-small">
              {translate('hours.weekdays')}
              <br />
              {translate('hours.weekends')}
            </dd>
          </div>
        </dl>
        {hasMap ? (
          <figure className={styles.mapFigure}>
            <SiteMap
              className="aspect-4/3 border border-line"
              fallbackFocusId={MAP_LINK_ID}
              isFlat
              labels={mapLabels}
              locale={locale}
            >
              <ContactsDiagram
                labels={{
                  diagramLabel: translate('map.diagramLabel'),
                  antonovychaStreet: translate('map.antonovychaStreet'),
                  velykaVasylkivskaStreet: translate(
                    'map.velykaVasylkivskaStreet'
                  ),
                  buildingName: translate('map.buildingName'),
                }}
              />
            </SiteMap>
            <figcaption className={styles.mapCaption}>
              <LinkButton
                className={styles.mapLink}
                href={SITE_MAP_URL}
                id={MAP_LINK_ID}
                hasArrow
                variant={ButtonVariant.TEXT}
              >
                {translate('map.openGoogleMaps')}
              </LinkButton>
            </figcaption>
          </figure>
        ) : null}
      </div>
      <div
        className={cn(
          'min-w-0 border-x border-bs border-foreground',
          styles.formFrame
        )}
      >
        <NextIntlClientProvider messages={formMessages}>
          <LeadForm permalink={FORM_PERMALINK} />
        </NextIntlClientProvider>
      </div>
    </Section>
  );
}

export { Contacts };
