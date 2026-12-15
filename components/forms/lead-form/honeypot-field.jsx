import { LeadField } from '@/lib/validation/leads/lead-field';

function HoneypotField() {
  return (
    <input
      type="text"
      name={LeadField.TRAP}
      className="sr-only"
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
    />
  );
}

export { HoneypotField };
