import { LeadCallTime } from '@/lib/validation/leads/lead-call-time';
import { LeadField } from '@/lib/validation/leads/lead-field';
import { LeadInterest } from '@/lib/validation/leads/lead-interest';
import { LeadPurpose } from '@/lib/validation/leads/lead-purpose';

const LEAD_FORM_DEFAULTS = {
  [LeadField.CALL_TIME]: LeadCallTime.ANY,
  [LeadField.PURPOSE]: LeadPurpose.LIVING,
  [LeadField.INTEREST]: LeadInterest.APARTMENT,
};

export { LEAD_FORM_DEFAULTS };
