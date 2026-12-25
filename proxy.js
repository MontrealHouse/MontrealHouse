import createMiddleware from 'next-intl/middleware';

import { isAdminPath } from '@/lib/admin/routes';
import { handleAdminRequest } from '@/lib/auth/admin-proxy';
import { routing } from '@/lib/i18n/routing';
import { getPublicStatusResponse } from '@/lib/site/public-status-response';

const routeByLocale = createMiddleware(routing);

export async function proxy(request) {
  if (isAdminPath(request.nextUrl.pathname)) {
    return handleAdminRequest(request);
  }

  const localized = routeByLocale(request);

  if (localized.headers.has('location')) {
    return localized;
  }

  return (await getPublicStatusResponse(request)) ?? localized;
}

export const config = {
  matcher: [
    '/((?!(?:admin|api|_next|_vercel)(?:/|$)|.*\\.).*)',
    '/admin/:path*',
  ],
};
