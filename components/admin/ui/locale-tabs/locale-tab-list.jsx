import { useTranslations } from 'next-intl';

import { LocaleTabItem } from '@/components/admin/ui/locale-tabs/locale-tab-item';
import { findTabForKey } from '@/components/admin/ui/locale-tabs/locale-tabs-keyboard';
import { AdminMessages } from '@/lib/admin/messages';
import { locales } from '@/lib/i18n/locales';

function LocaleTabList({
  errorLocales,
  getPanelId,
  getTabId,
  incompleteLocales,
  onSelect,
  selectedLocale,
}) {
  const translate = useTranslations(AdminMessages.LOCALE_TABS.namespace);

  const handleKeyDown = event => {
    const tab = findTabForKey(event);

    if (!tab) {
      return;
    }

    event.preventDefault();
    tab.focus();
    onSelect(tab.value);
  };

  return (
    <div
      aria-label={translate('label')}
      className="flex flex-wrap gap-layout-8"
      role="tablist"
      onKeyDown={handleKeyDown}
    >
      {locales.map(({ code, isEnabled, shortLabel }) => (
        <LocaleTabItem
          key={code}
          code={code}
          hasErrors={errorLocales.includes(code)}
          isIncomplete={incompleteLocales.includes(code)}
          isInPreparation={!isEnabled}
          isSelected={code === selectedLocale}
          label={shortLabel}
          panelId={getPanelId(code)}
          tabId={getTabId(code)}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}

export { LocaleTabList };
