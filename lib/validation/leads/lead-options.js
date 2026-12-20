import { LeadCallTime } from './lead-call-time.js';
import { LeadInterest } from './lead-interest.js';
import { LeadPurpose } from './lead-purpose.js';

const LEAD_FORM_MESSAGES_NAMESPACE = 'Landing.contacts.form';

const CALL_TIME_OPTIONS = [
  { value: LeadCallTime.ANY, labelKey: 'callTime.anyTime' },
  { value: LeadCallTime.MORNING, labelKey: 'callTime.morning' },
  { value: LeadCallTime.MIDDAY, labelKey: 'callTime.midday' },
  { value: LeadCallTime.AFTERNOON, labelKey: 'callTime.afternoon' },
];

const PURPOSE_OPTIONS = [
  { value: LeadPurpose.LIVING, labelKey: 'purpose.living' },
  { value: LeadPurpose.INVESTMENT, labelKey: 'purpose.investment' },
];

const INTEREST_OPTIONS = [
  { value: LeadInterest.APARTMENT, labelKey: 'interest.apartment' },
  { value: LeadInterest.PARKING, labelKey: 'interest.parking' },
];

export {
  CALL_TIME_OPTIONS,
  INTEREST_OPTIONS,
  LEAD_FORM_MESSAGES_NAMESPACE,
  PURPOSE_OPTIONS,
};
