import 'server-only';

import { getTranslations } from 'next-intl/server';

import { defaultLocale, locales } from '@/lib/i18n/locales';
import { LeadField } from '@/lib/validation/leads/lead-field';
import {
  CALL_TIME_OPTIONS,
  INTEREST_OPTIONS,
  LEAD_FORM_MESSAGES_NAMESPACE,
  PURPOSE_OPTIONS,
} from '@/lib/validation/leads/lead-options';

const CRM_ACTION = 'partner-custom-form';
const NOTE_LINE_SEPARATOR = '\n';
const NAME_SEPARATOR = ' ';
const PAGE_LABEL_KEY = 'page';

const UTM_COLUMNS = [
  [LeadField.UTM_SOURCE, 'utmSource'],
  [LeadField.UTM_MEDIUM, 'utmMedium'],
  [LeadField.UTM_CAMPAIGN, 'utmCampaign'],
  [LeadField.UTM_TERM, 'utmTerm'],
  [LeadField.UTM_CONTENT, 'utmContent'],
];

const NOTE_CHOICES = [
  {
    labelKey: 'callTime.label',
    options: CALL_TIME_OPTIONS,
    column: 'callTime',
  },
  { labelKey: 'purpose.label', options: PURPOSE_OPTIONS, column: 'purpose' },
  { labelKey: 'interest.label', options: INTEREST_OPTIONS, column: 'interest' },
];

const findValueKey = (options, value) =>
  options.find(option => option.value === value)?.labelKey;

const toNote = (lead, translate) => {
  const choiceLines = NOTE_CHOICES.flatMap(({ labelKey, options, column }) => {
    const valueKey = findValueKey(options, lead[column]);

    return valueKey ? [`${translate(labelKey)}: ${translate(valueKey)}`] : [];
  });
  const pageLines = lead.pageUrl
    ? [`${translate(PAGE_LABEL_KEY)}: ${lead.pageUrl}`]
    : [];

  return [...choiceLines, ...pageLines].join(NOTE_LINE_SEPARATOR);
};

const toName = lead =>
  [lead.firstName, lead.lastName].filter(Boolean).join(NAME_SEPARATOR);

const findGPlusLocale = code =>
  locales.find(locale => locale.code === code)?.gPlusLocale;

const appendIfPresent = (parameters, name, value) => {
  if (value) {
    parameters.append(name, value);
  }
};

const toLeadPayload = async (lead, config) => {
  const formId = config.formIds[lead.interest];

  if (!formId) {
    return null;
  }

  const translate = await getTranslations({
    locale: defaultLocale,
    namespace: LEAD_FORM_MESSAGES_NAMESPACE,
  });
  const parameters = new URLSearchParams({
    token: config.token,
    action: CRM_ACTION,
    partner_id: config.partnerId,
    building_id: config.buildingId,
    adv_id: formId,
    name: toName(lead),
    phone: lead.phone,
  });

  appendIfPresent(parameters, 'lang', findGPlusLocale(lead.locale));
  appendIfPresent(parameters, 'note', toNote(lead, translate));

  for (const [parameter, column] of UTM_COLUMNS) {
    appendIfPresent(parameters, parameter, lead[column]);
  }

  return parameters;
};

export { toLeadPayload };
