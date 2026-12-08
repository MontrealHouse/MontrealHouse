import createMiddleware from 'next-intl/middleware';

import { routing } from '@/lib/i18n/routing';

const routeByLocale = createMiddleware(routing);

export function proxy(request) {
  return routeByLocale(request);
}

export const config = {
  matcher: ['/((?!(?:admin|api|_next|_vercel)(?:/|$)|.*\\.).*)'],
};
