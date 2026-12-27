import { ADMIN_ROOT } from '@/lib/admin/routes';
import { toAbsoluteSiteUrl } from '@/lib/i18n/site-url';

export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [ADMIN_ROOT, `${ADMIN_ROOT}/`],
    },
    sitemap: toAbsoluteSiteUrl('/sitemap.xml'),
  };
}
