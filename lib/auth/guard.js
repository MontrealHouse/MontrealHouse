import 'server-only';

import { headers } from 'next/headers';
import { forbidden, redirect } from 'next/navigation';

import { ADMIN_SESSION_EXPIRED_PATH } from '@/lib/admin/routes';
import { getSafeNextPath } from '@/lib/auth/next-path';
import { hasPermission } from '@/lib/auth/permissions';
import { REQUEST_PATH_HEADER } from '@/lib/auth/request-path-header';
import { getSession } from '@/lib/auth/session';
import { AuthError } from '@/lib/errors/auth-error';
import { LoginField } from '@/lib/validation/auth/login-field';

const getSessionExpiredPath = async () => {
  const requestHeaders = await headers();
  const nextPath = getSafeNextPath(requestHeaders.get(REQUEST_PATH_HEADER));
  const query = new URLSearchParams({ [LoginField.NEXT]: nextPath });

  return `${ADMIN_SESSION_EXPIRED_PATH}?${query}`;
};

const isAllowed = (session, permission) =>
  permission === undefined || hasPermission(session.user.role, permission);

const requireAdminPage = async permission => {
  const session = await getSession();

  if (!session) {
    redirect(await getSessionExpiredPath());
  }

  if (!isAllowed(session, permission)) {
    forbidden();
  }

  return session;
};

const requireAdmin = async permission => {
  const session = await getSession();

  if (!session) {
    throw AuthError.unauthenticated();
  }

  if (!isAllowed(session, permission)) {
    throw AuthError.forbidden();
  }

  return session;
};

export { requireAdmin, requireAdminPage };
