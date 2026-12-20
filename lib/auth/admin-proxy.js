import { NextResponse } from 'next/server';

import {
  ADMIN_LOGIN_PATH,
  ADMIN_SESSION_EXPIRED_PATH,
  isAdminApiPath,
} from '@/lib/admin/routes';
import { toRelativePath } from '@/lib/auth/next-path';
import { REQUEST_PATH_HEADER } from '@/lib/auth/request-path-header';
import { SESSION_COOKIE_NAME } from '@/lib/auth/session-cookie';
import { ErrorCode } from '@/lib/errors/error-code';
import { toStatus } from '@/lib/errors/error-status';
import { createFailure } from '@/lib/errors/result';
import { HttpStatus } from '@/lib/helpers/http-status';
import { LoginField } from '@/lib/validation/auth/login-field';

const COOKIE_OPTIONAL_ADMIN_PATHS = new Set([
  ADMIN_LOGIN_PATH,
  ADMIN_SESSION_EXPIRED_PATH,
]);

const REDIRECTED_METHODS = new Set(['GET', 'HEAD']);

const forwardRequestPath = request => {
  const headers = new Headers(request.headers);

  headers.set(REQUEST_PATH_HEADER, toRelativePath(request.nextUrl));

  return NextResponse.next({ request: { headers } });
};

const handleAdminRequest = request => {
  const { pathname } = request.nextUrl;
  const isCookieOptionalPath = COOKIE_OPTIONAL_ADMIN_PATHS.has(pathname);
  const hasSessionCookie = request.cookies.has(SESSION_COOKIE_NAME);
  const isRedirectedMethod = REDIRECTED_METHODS.has(request.method);

  if (isCookieOptionalPath || hasSessionCookie || !isRedirectedMethod) {
    return forwardRequestPath(request);
  }

  if (isAdminApiPath(pathname)) {
    return NextResponse.json(createFailure(ErrorCode.UNAUTHENTICATED), {
      status: toStatus(ErrorCode.UNAUTHENTICATED),
    });
  }

  const loginUrl = new URL(ADMIN_LOGIN_PATH, request.url);

  loginUrl.searchParams.set(LoginField.NEXT, toRelativePath(request.nextUrl));

  return NextResponse.redirect(loginUrl, HttpStatus.FOUND);
};

export { handleAdminRequest };
