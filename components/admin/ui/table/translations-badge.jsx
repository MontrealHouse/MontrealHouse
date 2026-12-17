import { getFormatter, getTranslations } from 'next-intl/server';

import { Badge } from '@/components/ui/badge/badge';
import { BadgeVariant } from '@/components/ui/badge/badge-variant';
import { AdminMessages } from '@/lib/admin/messages';
import { defaultLocale, locales } from '@/lib/i18n/locales';

const LOCALE_LIST_FORMAT = { type: 'unit', style: 'short' };

const toShortLabel = code =>
  locales.find(locale => locale.code === code)?.shortLabel ?? code;

async function TranslationsBadge({ missingLocales }) {
  const translate = await getTranslations(AdminMessages.TRANSLATIONS);

  if (missingLocales.length === 0) {
    return (
      <Badge variant={BadgeVariant.OUTLINE}>{translate('complete')}</Badge>
    );
  }

  const format = await getFormatter({ locale: defaultLocale });
  const missingLabels = format.list(
    missingLocales.map(toShortLabel),
    LOCALE_LIST_FORMAT
  );

  return (
    <Badge variant={BadgeVariant.WARNING}>
      {translate('missing', { locales: missingLabels })}
    </Badge>
  );
}

export { TranslationsBadge };
