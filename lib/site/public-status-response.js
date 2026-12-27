import { NextResponse } from 'next/server';

import { HttpStatus } from '../helpers/http-status.js';
import { MILLISECONDS_PER_SECOND } from '../helpers/time-units.js';
import { defaultLocale, getEnabledLocale } from '../i18n/locales.js';
import { SITE_HOME_PATH } from './navigation.js';

const FALLBACK_PATH = '/status-not-found';
const REQUEST_PATH_HEADER = 'x-montreal-status-request-path';
const FALLBACK_STATUS_HEADER = 'x-montreal-status-code';
const DOCUMENT_RENDER_HEADER = 'x-montreal-public-document';
const DOCUMENT_RENDER_VALUE = '1';
const DOCUMENT_TIMEOUT_SECONDS = 10;
const FALLBACK_STATUSES = new Set([
  HttpStatus.NOT_FOUND,
  HttpStatus.INTERNAL_SERVER_ERROR,
]);
const ACCEPT_HEADER = 'accept';
const HTML_CONTENT_TYPE = 'text/html';
const PUBLIC_REQUEST_HEADERS = [ACCEPT_HEADER, 'accept-language', 'user-agent'];
const CACHE_CONTROL_HEADER = 'Cache-Control';
const NO_STORE_CACHE_CONTROL = 'private, no-store';
const LOCAL_DEFAULT_PORT = '3000';
const VERCEL_PROTECTION_BYPASS_HEADER = 'x-vercel-protection-bypass';
const STRIPPED_RESPONSE_HEADERS = [
  'content-encoding',
  'content-length',
  'transfer-encoding',
  'connection',
  'keep-alive',
];
const STRIPPED_RESPONSE_HEADER_PREFIXES = ['x-middleware-', 'x-vercel-'];
const DOCUMENT_METHODS = new Set(['GET', 'HEAD']);
const RSC_HEADER = 'rsc';
const ROUTER_PREFETCH_HEADER = 'next-router-prefetch';

function getPublicStatusRoute({ pathname, search }) {
  const [, prefix] = pathname.split('/');
  const language = getEnabledLocale(prefix);
  const locale = language?.code ?? defaultLocale;
  const route = language
    ? pathname.slice(prefix.length + 1) || SITE_HOME_PATH
    : pathname;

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
    headers: { [CACHE_CONTROL_HEADER]: NO_STORE_CACHE_CONTROL },
    request: { headers },
  });
}

function getDocumentOrigin() {
  const deployment = process.env.VERCEL_URL;

  if (process.env.VERCEL_ENV || deployment) {
    return deployment ? `https://${deployment}` : null;
  }

  return `http://localhost:${process.env.PORT || LOCAL_DEFAULT_PORT}`;
}

function getDocumentHeaders(request) {
  const headers = new Headers({
    [DOCUMENT_RENDER_HEADER]: DOCUMENT_RENDER_VALUE,
    [ACCEPT_HEADER]: HTML_CONTENT_TYPE,
  });
  for (const name of PUBLIC_REQUEST_HEADERS) {
    const value = request.headers.get(name);
    if (value) {
      headers.set(name, value);
    }
  }

  const protectionSecret = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;
  if (process.env.VERCEL_URL && protectionSecret) {
    headers.set(VERCEL_PROTECTION_BYPASS_HEADER, protectionSecret);
  }

  return headers;
}

function forwardDocument(response) {
  const headers = new Headers(response.headers);

  for (const name of STRIPPED_RESPONSE_HEADERS) {
    headers.delete(name);
  }

  for (const name of [...headers.keys()]) {
    if (
      STRIPPED_RESPONSE_HEADER_PREFIXES.some(prefix => name.startsWith(prefix))
    ) {
      headers.delete(name);
    }
  }

  return new Response(response.body, { status: response.status, headers });
}

async function getPublicStatusResponse(request) {
  const { languageHref } = getPublicStatusRoute(request.nextUrl);
  if (languageHref.pathname === FALLBACK_PATH) {
    return new Response(null, { status: HttpStatus.NOT_FOUND });
  }

  if (
    !DOCUMENT_METHODS.has(request.method) ||
    request.headers.has(DOCUMENT_RENDER_HEADER) ||
    request.headers.has(RSC_HEADER) ||
    request.headers.has(ROUTER_PREFETCH_HEADER)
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
      signal: AbortSignal.timeout(
        DOCUMENT_TIMEOUT_SECONDS * MILLISECONDS_PER_SECOND
      ),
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
};
