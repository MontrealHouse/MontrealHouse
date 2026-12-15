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

export { LEAD_UTM_FIELDS, LeadField };
