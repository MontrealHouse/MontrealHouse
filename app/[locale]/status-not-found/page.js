import { headers } from 'next/headers';
import { notFound } from 'next/navigation';

import { ErrorScreen } from '@/components/ui/status-screen/error-screen';
import { NotFoundScreen } from '@/components/ui/status-screen/not-found-screen';
import { HttpStatus } from '@/lib/helpers/http-status';
import {
  FALLBACK_STATUS_HEADER,
  getPublicStatusRoute,
  REQUEST_PATH_HEADER,
} from '@/lib/site/public-status-response';

const PATH_PARSE_BASE = 'http://localhost';

export const metadata = { robots: { index: false } };

export default async function StatusNotFoundPage() {
  const requestHeaders = await headers();
  const requestedPath = requestHeaders.get(REQUEST_PATH_HEADER);

  if (!requestedPath) {
    notFound();
  }

  const url = new URL(requestedPath, PATH_PARSE_BASE);
  const { languageHref } = getPublicStatusRoute(url);

  if (
    Number(requestHeaders.get(FALLBACK_STATUS_HEADER)) ===
    HttpStatus.INTERNAL_SERVER_ERROR
  ) {
    return <ErrorScreen retryHref={languageHref} />;
  }

  return (
    <NotFoundScreen requestedPath={url.pathname} languageHref={languageHref} />
  );
}
