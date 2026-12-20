import 'server-only';

import { LeadInterest } from '@/lib/validation/leads/lead-interest';

const WEB_PROTOCOLS = new Set(['http:', 'https:']);

const readVariable = name => process.env[name]?.trim() || null;

const isWebUrl = value => {
  const url = URL.parse(value ?? '');

  return Boolean(url && WEB_PROTOCOLS.has(url.protocol));
};

const readConfig = () => {
  const apiUrl = readVariable('CRM_API_URL');
  const token = readVariable('CRM_API_TOKEN');
  const partnerId = readVariable('CRM_PARTNER_ID');
  const buildingId = readVariable('CRM_BUILDING_ID');
  const apartmentFormId = readVariable('CRM_APARTMENT_FORM_ID');
  const parkingFormId = readVariable('CRM_PARKING_FORM_ID');

  const isComplete =
    isWebUrl(apiUrl) &&
    Boolean(token && partnerId && buildingId) &&
    Boolean(apartmentFormId && parkingFormId) &&
    apartmentFormId !== parkingFormId;

  if (!isComplete) {
    return null;
  }

  return {
    apiUrl,
    token,
    partnerId,
    buildingId,
    formIds: {
      [LeadInterest.APARTMENT]: apartmentFormId,
      [LeadInterest.PARKING]: parkingFormId,
    },
  };
};

export { readConfig };
