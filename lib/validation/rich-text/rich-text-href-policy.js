import { parseSitePath } from '../../helpers/parse-site-path.js';
import { locales } from '../../i18n/locales.js';
import { RichTextHrefErrorKey } from './rich-text-href-error-key.js';

const EXTERNAL_HREF_PREFIX = 'https://';
const INTERNAL_HREF_PREFIX = '/';
const LOCALE_CODES = locales.map(locale => locale.code);

const getFirstPathSegment = pathname => pathname.split('/')[1].toLowerCase();

const isExternalHref = href =>
  href.startsWith(EXTERNAL_HREF_PREFIX) && URL.canParse(href);

const getInternalHrefRefusal = href => {
  const url = href.startsWith(INTERNAL_HREF_PREFIX)
    ? parseSitePath(href)
    : null;

  if (url === null) {
    return RichTextHrefErrorKey.INVALID;
  }

  return LOCALE_CODES.includes(getFirstPathSegment(url.pathname))
    ? RichTextHrefErrorKey.LANGUAGE_PREFIX
    : null;
};

const getHrefRefusal = href =>
  isExternalHref(href) ? null : getInternalHrefRefusal(href);

const isAllowedHref = href => getHrefRefusal(href) === null;

export { getHrefRefusal, isAllowedHref, isExternalHref };
