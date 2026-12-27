import { getEnabledLocale } from '@/lib/i18n/locales';
import { LeadEntry } from '@/lib/validation/leads/lead-entry';
import { LeadInterest } from '@/lib/validation/leads/lead-interest';
import { LeadPurpose } from '@/lib/validation/leads/lead-purpose';

import { AnalyticsEvent } from './events';
import { googleTagIds, metaPixelId } from './tag-ids';

const CALLBACK_FORM_ID = 'callback';

const eventNames = new Set(Object.values(AnalyticsEvent));
const leadEntries = new Set(Object.values(LeadEntry));
const leadInterests = new Set(Object.values(LeadInterest));
const leadPurposes = new Set(Object.values(LeadPurpose));

function getFormParameters({ entry, interest, purpose }) {
  if (
    !leadEntries.has(entry) ||
    !leadInterests.has(interest) ||
    !leadPurposes.has(purpose)
  ) {
    return null;
  }

  return { form_id: CALLBACK_FORM_ID, entry, interest, purpose };
}

function getParameters(event, eventValues) {
  if (event === AnalyticsEvent.FORM_SUBMIT) {
    return getFormParameters(eventValues);
  }

  if (event === AnalyticsEvent.LANGUAGE_CHANGE) {
    const language = getEnabledLocale(eventValues.locale);

    return language ? { locale: language.code } : null;
  }

  return {};
}

function track(event, eventValues = {}) {
  if (
    typeof window === 'undefined' ||
    (!googleTagIds.length && !metaPixelId) ||
    !eventNames.has(event)
  ) {
    return;
  }

  const parameters = getParameters(event, eventValues);

  if (!parameters) {
    return;
  }

  if (googleTagIds.length && typeof window.gtag === 'function') {
    window.gtag('event', event, parameters);
  }

  if (metaPixelId && typeof window.fbq === 'function') {
    window.fbq('trackCustom', event, parameters);
  }
}

export { track };
