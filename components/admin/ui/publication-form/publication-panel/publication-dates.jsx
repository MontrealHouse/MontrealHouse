import { useFormatter, useTranslations } from 'next-intl';

import { PublicationState } from '@/components/admin/ui/publication-form/publication-panel/publication-state';
import { RecordDates } from '@/components/admin/ui/record-dates';
import { AdminMessages } from '@/lib/admin/messages';
import { DateTimeFormat } from '@/lib/i18n/date-time-format';

const DateKey = {
  CREATED: 'created',
  FIRST_PUBLISHED: 'firstPublished',
  PUBLISHED: 'published',
  SAVED: 'saved',
};

const getDateEntries = (record, state) => {
  const saved = [DateKey.SAVED, record.updatedAt, record.updatedByEmail];

  if (state === PublicationState.DRAFT) {
    return [[DateKey.CREATED, record.createdAt, record.createdByEmail], saved];
  }

  return [
    [DateKey.FIRST_PUBLISHED, record.firstPublishedAt],
    [DateKey.PUBLISHED, record.publishedAt],
    saved,
  ];
};

function PublicationDates({ record, state }) {
  const translate = useTranslations(AdminMessages.PUBLICATION.namespace);
  const format = useFormatter();
  const rows = getDateEntries(record, state).map(([key, date, by]) => ({
    key,
    label: translate(`dates.${key}`),
    value: format.dateTime(date, DateTimeFormat.DATE),
    by,
  }));

  return <RecordDates rows={rows} />;
}

export { PublicationDates };
