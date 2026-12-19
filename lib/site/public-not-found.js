import { NextResponse } from 'next/server';

import { defaultLocale, getEnabledLocale } from '../i18n/locales.js';

const NOT_FOUND = 404;
const PUBLIC_NEWS_PAGE = /^\/news\/[^/]+$/u;
const FALLBACK_PATH = '/status-not-found';
const REQUEST_PATH_HEADER = 'x-montreal-status-request-path';
const SERVER_ERROR = 500;
const FALLBACK_STATUS_HEADER = 'x-montreal-status-code';
const DOCUMENT_RENDER_HEADER = 'x-montreal-news-document';
const DOCUMENT_TIMEOUT_MS = 10000;

function getPublicRoute(request) {
  const { pathname } = request.nextUrl;
  const [, prefix] = pathname.split('/');
  const language = getEnabledLocale(prefix);
  const locale = language?.code ?? defaultLocale;
  const route = language ? pathname.slice(prefix.length + 1) || '/' : pathname;

  return { pathname, locale, route };
}

function rewriteStatusScreen(request, status) {
  const { pathname, locale } = getPublicRoute(request);
  const destination = request.nextUrl.clone();
  destination.pathname = `/${locale}${FALLBACK_PATH}`;
  destination.search = '';
  const headers = new Headers(request.headers);
  headers.set(REQUEST_PATH_HEADER, pathname);
  headers.set(FALLBACK_STATUS_HEADER, String(status));

  return NextResponse.rewrite(destination, {
    status,
    headers: { 'Cache-Control': 'private, no-store' },
    request: { headers },
  });
}

function getDocumentOrigin({ hostname }) {
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (process.env.VERCEL_ENV) {
    return process.env.VERCEL_ENV === 'production' && vercelHost
      ? `https://${vercelHost}`
      : null;
  }

  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    return `http://localhost:${process.env.PORT || '3000'}`;
  }

  return process.env.SITE_URL;
}

function forwardDocument(response) {
  const headers = new Headers(response.headers);

  for (const name of [
    'content-encoding',
    'content-length',
    'transfer-encoding',
    'connection',
    'keep-alive',
    'x-middleware-rewrite',
  ]) {
    headers.delete(name);
  }

  return new Response(response.body, { status: response.status, headers });
}

async function renderNewsDocument(request) {
  if (
    request.headers.has(DOCUMENT_RENDER_HEADER) ||
    request.headers.has('rsc')
  ) {
    return null;
  }

  const origin = getDocumentOrigin(request.nextUrl);
  if (!origin) {
    return null;
  }

  const url = new URL(origin);
  url.pathname = request.nextUrl.pathname;
  url.search = request.nextUrl.search;

  let document;
  try {
    document = await fetch(url, {
      method: request.method,
      headers: { [DOCUMENT_RENDER_HEADER]: '1', accept: 'text/html' },
      redirect: 'manual',
      signal: AbortSignal.timeout(DOCUMENT_TIMEOUT_MS),
    });
  } catch {
    return null;
  }

  if (document.status === NOT_FOUND || document.status === SERVER_ERROR) {
    await document.body?.cancel();

    return rewriteStatusScreen(request, document.status);
  }

  // An upstream login page or redirect is outside the public article contract.
  if (!document.ok) {
    await document.body?.cancel();

    return null;
  }

  return forwardDocument(document);
}

function getPublicStatusResponse(request) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return null;
  }

  const { route } = getPublicRoute(request);
  if (route === '/') {
    return null;
  }

  return PUBLIC_NEWS_PAGE.test(route)
    ? renderNewsDocument(request)
    : rewriteStatusScreen(request, NOT_FOUND);
}

export {
  FALLBACK_STATUS_HEADER,
  getPublicStatusResponse,
  REQUEST_PATH_HEADER,
  SERVER_ERROR,
};
