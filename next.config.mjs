import createNextIntlPlugin from 'next-intl/plugin';

import { defaultLocale, locales } from './lib/i18n/locales.js';

const withNextIntl = createNextIntlPlugin('./lib/i18n/request.js');
const excludedPrefixes = [
  'admin',
  'api',
  '_next',
  '_vercel',
  ...locales.filter(locale => locale.isEnabled).map(locale => locale.code),
].join('|');

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    globalNotFound: true,
    authInterrupts: true,
  },
  async redirects() {
    return [
      {
        source: `/${defaultLocale}/:path(.*\\..*)`,
        destination: '/:path',
        permanent: false,
      },
    ];
  },
  async rewrites() {
    // Let Next.js serve existing public files before localizing paths with dots.
    return [
      {
        source: `/:path((?!(?:${excludedPrefixes})(?:/|$)).*\\..*)`,
        destination: `/${defaultLocale}/:path`,
      },
    ];
  },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default withNextIntl(nextConfig);
