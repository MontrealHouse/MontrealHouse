import { NextResponse } from 'next/server';

import { defaultLocale, getEnabledLocale } from '../i18n/locales.js';

const NOT_FOUND = 404;
const FALLBACK_PATH = '/status-not-found';
const REQUEST_PATH_HEADER = 'x-montreal-status-request-path';
const SERVER_ERROR = 500;
const FALLBACK_STATUS_HEADER = 'x-montreal-status-code';
const DOCUMENT_RENDER_HEADER = 'x-montreal-public-document';
const DOCUMENT_TIMEOUT_MS = 10000;
const FALLBACK_STATUSES = new Set([NOT_FOUND, SERVER_ERROR]);
const PUBLIC_REQUEST_HEADERS = ['accept', 'accept-language', 'user-agent'];

function getPublicStatusRoute({ pathname, search }) {
  const [, prefix] = pathname.split('/');
  const language = getEnabledLocale(prefix);
  const locale = language?.code ?? defaultLocale;
  const route = language ? pathname.slice(prefix.length + 1) || '/' : pathname;

  return {
    locale,
    languageHref: { pathname: route, search: search.slice(1) },
  };
}

function rewriteStatusScreen(request, status) {
  const { pathname, search } = request.nextUrl;
  const { locale } = getPublicStatusRoute(request.nextUrl);
  const destination = request.nextUrl.clone();
  destination.pathname = `/${locale}${FALLBACK_PATH}`;
  destination.search = '';
  const headers = new Headers(request.headers);
  headers.set(REQUEST_PATH_HEADER, pathname + search);
  headers.set(FALLBACK_STATUS_HEADER, String(status));

  return NextResponse.rewrite(destination, {
    status,
    headers: { 'Cache-Control': 'private, no-store' },
    request: { headers },
  });
}

function getDocumentOrigin() {
  const deployment = process.env.VERCEL_URL;

  if (process.env.VERCEL_ENV || deployment) {
    return deployment ? `https://${deployment}` : null;
  }

  return `http://localhost:${process.env.PORT || '3000'}`;
}

function getDocumentHeaders(request) {
  const headers = new Headers({
    [DOCUMENT_RENDER_HEADER]: '1',
    accept: 'text/html',
  });
  for (const name of PUBLIC_REQUEST_HEADERS) {
    const value = request.headers.get(name);
    if (value) {
      headers.set(name, value);
    }
  }

  const protectionSecret = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;
  if (process.env.VERCEL_URL && protectionSecret) {
    headers.set('x-vercel-protection-bypass', protectionSecret);
  }

  return headers;
}

function forwardDocument(response) {
  const headers = new Headers(response.headers);

  for (const name of [
    'content-encoding',
    'content-length',
    'transfer-encoding',
    'connection',
    'keep-alive',
  ]) {
    headers.delete(name);
  }

  for (const name of [...headers.keys()]) {
    if (name.startsWith('x-middleware-') || name.startsWith('x-vercel-')) {
      headers.delete(name);
    }
  }

  return new Response(response.body, { status: response.status, headers });
}

async function getPublicStatusResponse(request) {
  const { languageHref } = getPublicStatusRoute(request.nextUrl);
  if (languageHref.pathname === FALLBACK_PATH) {
    return new Response(null, { status: NOT_FOUND });
  }

  if (
    (request.method !== 'GET' && request.method !== 'HEAD') ||
    request.headers.has(DOCUMENT_RENDER_HEADER) ||
    request.headers.has('rsc') ||
    request.headers.has('next-router-prefetch')
  ) {
    return null;
  }

  const origin = getDocumentOrigin();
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
      headers: getDocumentHeaders(request),
      redirect: 'manual',
      cache: 'no-store',
      signal: AbortSignal.timeout(DOCUMENT_TIMEOUT_MS),
    });
  } catch {
    return null;
  }

  if (FALLBACK_STATUSES.has(document.status)) {
    await document.body?.cancel();

    return rewriteStatusScreen(request, document.status);
  }

  // Deployment protection or an upstream redirect can leave the outer request to Next.js.
  if (!document.ok) {
    await document.body?.cancel();

    return null;
  }

  return forwardDocument(document);
}

export {
  FALLBACK_STATUS_HEADER,
  getPublicStatusResponse,
  getPublicStatusRoute,
  REQUEST_PATH_HEADER,
  SERVER_ERROR,
};
