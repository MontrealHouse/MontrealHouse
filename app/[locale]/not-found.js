import { getTranslations } from 'next-intl/server';

import { ErrorScreen } from '@/components/ui/status-screen/error-screen';
import { Link } from '@/lib/i18n/navigation';

export default async function LocaleNotFound() {
  const translate = await getTranslations();
  const copy = {
    title: translate('Errors.notFound'),
    home: translate('Common.home'),
  };

  return <ErrorScreen copy={copy} homeComponent={Link} />;
}
