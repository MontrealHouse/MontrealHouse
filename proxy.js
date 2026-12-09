import createMiddleware from 'next-intl/middleware';

import { isAdminPath } from '@/lib/admin/routes';
import { handleAdminRequest } from '@/lib/auth/admin-proxy';
import { routing } from '@/lib/i18n/routing';

const routeByLocale = createMiddleware(routing);

export function proxy(request) {
  if (isAdminPath(request.nextUrl.pathname)) {
    return handleAdminRequest(request);
  }

  return routeByLocale(request);
}

export const config = {
  matcher: [
    '/((?!(?:admin|api|_next|_vercel)(?:/|$)|.*\\.).*)',
    '/admin/:path*',
  ],
};
