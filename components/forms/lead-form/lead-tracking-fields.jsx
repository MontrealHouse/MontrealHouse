import { readVisitLabels, recordVisitEntry } from '@/lib/leads/visit-entry';
import { LEAD_UTM_FIELDS, LeadField } from '@/lib/validation/leads/lead-field';

const TRACKING_FIELDS = [LeadField.PAGE_URL, ...LEAD_UTM_FIELDS];
const EMPTY_VALUE = '';

const readTrackingValue = name =>
  name === LeadField.PAGE_URL
    ? window.location.href
    : (readVisitLabels()[name] ?? EMPTY_VALUE);

const fillTrackingField = node => {
  if (!node) {
    return;
  }

  recordVisitEntry();
  node.value = readTrackingValue(node.name);
};

function LeadTrackingFields() {
  return TRACKING_FIELDS.map(name => (
    <input key={name} type="hidden" name={name} ref={fillTrackingField} />
  ));
}

export { LeadTrackingFields };
