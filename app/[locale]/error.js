'use client';

import { ErrorScreen } from '@/components/ui/status-screen/error-screen';

export default function LocaleError({ retry }) {
  return <ErrorScreen onRetry={retry} />;
}
