import 'server-only';

import { defaultLocale } from '@/lib/i18n/locales';

const TYPE_NAME_SELECT = {
  translations: { where: { locale: defaultLocale }, select: { name: true } },
};

const toTypeName = ({ translations }) => translations[0]?.name ?? null;

export { toTypeName, TYPE_NAME_SELECT };
