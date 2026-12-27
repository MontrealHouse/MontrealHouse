import { z } from 'zod';

import { enabledLocaleCodes } from '@/lib/i18n/locales';
import { LatestNewsQueryField } from '@/lib/validation/news/latest-news-query-field';

const toDate = value => new Date(value);

const latestNewsQuerySchema = z.object({
  [LatestNewsQueryField.LOCALE]: z.enum(enabledLocaleCodes),
  [LatestNewsQueryField.PUBLISHED_ON]: z.iso.datetime().transform(toDate),
  [LatestNewsQueryField.CREATED_AT]: z.iso.datetime().transform(toDate),
  [LatestNewsQueryField.ID]: z.uuid(),
});

export { latestNewsQuerySchema };
