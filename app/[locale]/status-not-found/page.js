import { headers } from 'next/headers';
import { notFound } from 'next/navigation';

import { ErrorScreen } from '@/components/ui/status-screen/error-screen';
import { NotFoundScreen } from '@/components/ui/status-screen/not-found-screen';
import {
  FALLBACK_STATUS_HEADER,
  getPublicStatusRoute,
  REQUEST_PATH_HEADER,
  SERVER_ERROR,
} from '@/lib/site/public-not-found';

export const metadata = { robots: { index: false } };

export default async function StatusNotFoundPage() {
  const requestHeaders = await headers();
  const requestedPath = requestHeaders.get(REQUEST_PATH_HEADER);

  if (!requestedPath) {
    notFound();
  }

  const url = new URL(requestedPath, 'http://localhost');
  const { languageHref } = getPublicStatusRoute(url);

  if (Number(requestHeaders.get(FALLBACK_STATUS_HEADER)) === SERVER_ERROR) {
    return <ErrorScreen retryHref={languageHref} />;
  }

  return (
    <NotFoundScreen requestedPath={url.pathname} languageHref={languageHref} />
  );
}
