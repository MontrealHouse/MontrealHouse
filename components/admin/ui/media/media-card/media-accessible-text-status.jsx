import { useFormatter, useTranslations } from 'next-intl';

import { LocaleMark } from '@/components/admin/ui/locale-tabs/locale-mark';
import { LocaleMarkStatus } from '@/components/admin/ui/locale-tabs/locale-mark-status';
import { AdminMessages } from '@/lib/admin/messages';
import { locales } from '@/lib/i18n/locales';

const STATUS_ORDER = Object.values(LocaleMarkStatus);
const DETAILS_SEPARATOR = '; ';

function MediaAccessibleTextStatus({ statuses }) {
  const translate = useTranslations(AdminMessages.MEDIA_CARD.namespace);
  const format = useFormatter();
  const details = STATUS_ORDER.map(status => {
    const labels = locales
      .filter(({ code }) => statuses[code] === status)
      .map(({ shortLabel }) => shortLabel);

    return labels.length > 0
      ? translate(`status.${status}`, { locales: format.list(labels) })
      : null;
  })
    .filter(Boolean)
    .join(DETAILS_SEPARATOR);

  return (
    <p className="flex h-brand-48 items-center gap-brand-16 text-button text-filter-chip-text">
      <span className="sr-only">{translate('status.alt', { details })}</span>
      {locales.map(({ code, shortLabel }) => (
        <span
          key={code}
          aria-hidden="true"
          className="inline-flex items-center gap-brand-8"
        >
          {shortLabel}
          <LocaleMark status={statuses[code]} />
        </span>
      ))}
    </p>
  );
}

export { MediaAccessibleTextStatus };
