'use client';

import { useTranslations } from 'next-intl';

import { ErrorScreen } from '@/components/ui/status-screen/error-screen';
import { Link } from '@/lib/i18n/navigation';

export default function LocaleError({ error, retry }) {
  const translate = useTranslations();
  const copy = {
    title: translate('Errors.unexpected'),
    retry: translate('Errors.retry'),
    home: translate('Common.home'),
  };

  return (
    <ErrorScreen
      copy={copy}
      digest={error?.digest}
      homeComponent={Link}
      onRetry={retry}
    />
  );
}
