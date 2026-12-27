import 'server-only';

import { getTranslations } from 'next-intl/server';

import { toAbsoluteSiteUrl, toSiteUrl } from '@/lib/i18n/site-url';
import { DEVELOPER_WEBSITE_URL } from '@/lib/site/developer';
import { SITE_HOME_PATH } from '@/lib/site/navigation';
import { PHONE_E164 } from '@/lib/site/site-phone';

const ORGANIZATION_ID = '/#organization';
const WEBSITE_ID = '/#website';
const APARTMENT_COMPLEX_ID = '/#apartment-complex';
const OFFICE_DAYS = {
  weekdays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
  weekends: ['Saturday', 'Sunday'],
};
const CLOCK_TIME = /\d{2}:\d{2}/g;

const toHoursAvailable = translate =>
  Object.entries(OFFICE_DAYS).flatMap(([key, dayOfWeek]) => {
    const [opens, closes] = translate(key).match(CLOCK_TIME) ?? [];

    return opens && closes
      ? [{ '@type': 'OpeningHoursSpecification', dayOfWeek, opens, closes }]
      : [];
  });

const toOrganizationReference = () => ({
  '@id': toAbsoluteSiteUrl(ORGANIZATION_ID),
});

const getSiteStructuredData = async (locale, contactPoint) => {
  const translate = await getTranslations({ locale, namespace: 'Seo' });
  const organization = toOrganizationReference();

  return [
    {
      '@type': 'WebSite',
      '@id': toAbsoluteSiteUrl(WEBSITE_ID),
      name: translate('siteName'),
      url: toSiteUrl(SITE_HOME_PATH, locale),
      inLanguage: locale,
      publisher: organization,
    },
    {
      '@type': 'Organization',
      ...organization,
      name: translate('developerName'),
      url: DEVELOPER_WEBSITE_URL,
      contactPoint,
    },
  ];
};

const getHomeStructuredData = async (locale, [longitude, latitude]) => {
  const [translate, translateHours] = await Promise.all([
    getTranslations({ locale, namespace: 'Seo' }),
    getTranslations({ locale, namespace: 'Landing.contacts.hours' }),
  ]);
  const contactPoint = {
    '@type': 'ContactPoint',
    telephone: PHONE_E164,
    contactType: translate('salesContact'),
    availableLanguage: translate('contactLanguage'),
    hoursAvailable: toHoursAvailable(translateHours),
  };
  const site = await getSiteStructuredData(locale, contactPoint);

  return [
    ...site,
    {
      '@type': 'ApartmentComplex',
      '@id': toAbsoluteSiteUrl(APARTMENT_COMPLEX_ID),
      url: toSiteUrl(SITE_HOME_PATH, locale),
      name: translate('siteName'),
      description: translate('homeDescription'),
      address: {
        '@type': 'PostalAddress',
        streetAddress: translate('streetAddress'),
        addressLocality: translate('city'),
        addressCountry: translate('countryCode'),
      },
      geo: { '@type': 'GeoCoordinates', latitude, longitude },
    },
  ];
};

export {
  getHomeStructuredData,
  getSiteStructuredData,
  toOrganizationReference,
};
