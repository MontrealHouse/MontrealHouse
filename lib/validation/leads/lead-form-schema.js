import parsePhoneNumber from 'libphonenumber-js/min';
import { z } from 'zod';

import { MAX_NAME_LENGTH, MAX_URL_LENGTH } from '../character-limits.js';
import { CHECKBOX_ON_VALUE } from '../checkbox-schemas.js';
import { LeadCallTime } from './lead-call-time.js';
import { LeadEntry } from './lead-entry.js';
import { LeadErrorKey } from './lead-error-key.js';
import { LEAD_UTM_FIELDS, LeadField } from './lead-field.js';
import { LeadInterest } from './lead-interest.js';
import { LeadPurpose } from './lead-purpose.js';

const DEFAULT_PHONE_COUNTRY = 'UA';
const PHONE_PARSE_OPTIONS = {
  defaultCountry: DEFAULT_PHONE_COUNTRY,
  extract: false,
};
const CUSTOM_ISSUE_CODE = 'custom';
const OPTION_INVALID_ERROR = { error: LeadErrorKey.OPTION_INVALID };
const CONTROL_CHARACTERS = /\p{Cc}/gu;
const NO_CHARACTER = '';

const toNullable = value => value || null;

const removeControlCharacters = value =>
  value.replace(CONTROL_CHARACTERS, NO_CHARACTER);

const toStoredUrlValue = value =>
  typeof value === 'string'
    ? removeControlCharacters(value).trim().slice(0, MAX_URL_LENGTH) || null
    : null;

const toE164Phone = (value, context) => {
  const phoneNumber = parsePhoneNumber(value, PHONE_PARSE_OPTIONS);

  if (phoneNumber?.isValid()) {
    return phoneNumber.number;
  }

  context.addIssue({
    code: CUSTOM_ISSUE_CODE,
    message: LeadErrorKey.PHONE_INVALID,
  });

  return z.NEVER;
};

const firstNameSchema = z
  .string({ error: LeadErrorKey.FIRST_NAME_REQUIRED })
  .overwrite(removeControlCharacters)
  .trim()
  .nonempty({ error: LeadErrorKey.FIRST_NAME_REQUIRED })
  .max(MAX_NAME_LENGTH, { error: LeadErrorKey.FIRST_NAME_TOO_LONG });

const lastNameSchema = z
  .string()
  .overwrite(removeControlCharacters)
  .trim()
  .max(MAX_NAME_LENGTH, { error: LeadErrorKey.LAST_NAME_TOO_LONG })
  .optional()
  .transform(toNullable);

const phoneSchema = z
  .string({ error: LeadErrorKey.PHONE_REQUIRED })
  .trim()
  .nonempty({ error: LeadErrorKey.PHONE_REQUIRED })
  .transform(toE164Phone);

const urlValueSchema = z.string().optional().transform(toStoredUrlValue);

const consentSchema = z
  .literal(CHECKBOX_ON_VALUE, { error: LeadErrorKey.CONSENT_REQUIRED })
  .transform(() => true);

const leadFormSchema = z.object({
  [LeadField.FIRST_NAME]: firstNameSchema,
  [LeadField.LAST_NAME]: lastNameSchema,
  [LeadField.PHONE]: phoneSchema,
  [LeadField.CALL_TIME]: z.enum(
    Object.values(LeadCallTime),
    OPTION_INVALID_ERROR
  ),
  [LeadField.PURPOSE]: z.enum(Object.values(LeadPurpose), OPTION_INVALID_ERROR),
  [LeadField.INTEREST]: z.enum(
    Object.values(LeadInterest),
    OPTION_INVALID_ERROR
  ),
  [LeadField.ENTRY]: z
    .enum(Object.values(LeadEntry), OPTION_INVALID_ERROR)
    .default(LeadEntry.CALLBACK),
  [LeadField.CONSENT]: consentSchema,
  [LeadField.PAGE_URL]: urlValueSchema,
  ...Object.fromEntries(LEAD_UTM_FIELDS.map(field => [field, urlValueSchema])),
});

export { leadFormSchema, toStoredUrlValue };
