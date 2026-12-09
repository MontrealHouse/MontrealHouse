import { redirect } from 'next/navigation';

import { ADMIN_LOGIN_PATH } from '@/lib/admin/routes';
import { getSafeNextPath } from '@/lib/auth/next-path';
import { clearSessionCookie, getSession } from '@/lib/auth/session';
import { withRoute } from '@/lib/server/with-route';
import { LoginField } from '@/lib/validation/auth/login-field';

const ROUTE_NAME = 'session-expired-route';

const getLoginPath = nextPath => {
  const query = new URLSearchParams({ [LoginField.NEXT]: nextPath });

  return `${ADMIN_LOGIN_PATH}?${query}`;
};

const handleSessionExpired = async request => {
  const nextPath = getSafeNextPath(
    request.nextUrl.searchParams.get(LoginField.NEXT)
  );
  const session = await getSession();

  if (session) {
    redirect(nextPath);
  }

  await clearSessionCookie();

  redirect(getLoginPath(nextPath));
};

const GET = withRoute(ROUTE_NAME, handleSessionExpired);

export { GET };
