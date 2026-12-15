import { LeadField } from '@/lib/validation/leads/lead-field';

const isHoneypotFilled = formData =>
  formData instanceof FormData && Boolean(formData.get(LeadField.TRAP));

export { isHoneypotFilled };
