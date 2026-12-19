import { z } from 'zod';

import { enabledLocaleCodes } from '@/lib/i18n/locales';

const toDate = value => new Date(value);

const latestNewsQuerySchema = z.object({
  locale: z.enum(enabledLocaleCodes),
  publishedOn: z.iso.datetime().transform(toDate),
  createdAt: z.iso.datetime().transform(toDate),
  id: z.uuid(),
});

export { latestNewsQuerySchema };
