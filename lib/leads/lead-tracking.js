import 'server-only';

import { headers } from 'next/headers';

import { LEAD_UTM_FIELDS, LeadField } from '@/lib/validation/leads/lead-field';
import { toStoredUrlValue } from '@/lib/validation/leads/lead-form-schema';

const REFERER_HEADER = 'referer';
const WEB_PROTOCOLS = new Set(['http:', 'https:']);

const SNAKE_CASE_SEPARATOR = /_(\p{Ll})/gu;

const parseWebUrl = value => {
  const url = URL.parse(value ?? '');

  return url && WEB_PROTOCOLS.has(url.protocol) ? url : null;
};

const toColumnName = field =>
  field.replace(SNAKE_CASE_SEPARATOR, (separator, letter) =>
    letter.toUpperCase()
  );

const toWebPageUrl = value => (parseWebUrl(value) ? value : null);

const toTrackingColumns = (pageUrl, readLabel) => ({
  pageUrl,
  ...Object.fromEntries(
    LEAD_UTM_FIELDS.map(field => [toColumnName(field), readLabel(field)])
  ),
});

const readTrackingFields = async values => {
  const formPageUrl = values[LeadField.PAGE_URL];

  if (formPageUrl) {
    return toTrackingColumns(toWebPageUrl(formPageUrl), field => values[field]);
  }

  const requestHeaders = await headers();
  const referer = parseWebUrl(requestHeaders.get(REFERER_HEADER));

  return toTrackingColumns(toStoredUrlValue(referer?.href), field =>
    toStoredUrlValue(referer?.searchParams.get(field))
  );
};

export { readTrackingFields };
