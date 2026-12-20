import { toAbsoluteSiteUrl } from '@/lib/i18n/site-url';

export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/admin/'],
    },
    sitemap: toAbsoluteSiteUrl('/sitemap.xml'),
  };
}
