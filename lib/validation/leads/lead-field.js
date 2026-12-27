const LeadField = {
  FIRST_NAME: 'firstName',
  LAST_NAME: 'lastName',
  PHONE: 'phone',
  CALL_TIME: 'callTime',
  PURPOSE: 'purpose',
  INTEREST: 'interest',
  ENTRY: 'entry',
  CONSENT: 'consent',
  PAGE_URL: 'pageUrl',
  LOCALE: 'locale',
  UTM_SOURCE: 'utm_source',
  UTM_MEDIUM: 'utm_medium',
  UTM_CAMPAIGN: 'utm_campaign',
  UTM_CONTENT: 'utm_content',
  UTM_TERM: 'utm_term',
  TRAP: 'dayOfWeek',
};

const LEAD_UTM_FIELDS = [
  LeadField.UTM_SOURCE,
  LeadField.UTM_MEDIUM,
  LeadField.UTM_CAMPAIGN,
  LeadField.UTM_CONTENT,
  LeadField.UTM_TERM,
];

const LEAD_UTM_COLUMNS = {
  [LeadField.UTM_SOURCE]: 'utmSource',
  [LeadField.UTM_MEDIUM]: 'utmMedium',
  [LeadField.UTM_CAMPAIGN]: 'utmCampaign',
  [LeadField.UTM_CONTENT]: 'utmContent',
  [LeadField.UTM_TERM]: 'utmTerm',
};

export { LEAD_UTM_COLUMNS, LEAD_UTM_FIELDS, LeadField };
