import { useTranslations } from 'next-intl';

import { LocaleMark } from '@/components/admin/ui/locale-tabs/locale-mark';
import { LocaleMarkStatus } from '@/components/admin/ui/locale-tabs/locale-mark-status';
import { AdminMessages } from '@/lib/admin/messages';
import { cn } from '@/lib/cn';

const TAB_CLASS =
  'group inline-flex min-h-layout-44 items-center gap-brand-8 rounded-8 border border-line bg-white px-brand-16 text-button text-filter-chip-text transition-colors duration-control ease-smooth hover:not-aria-selected:border-blue hover:not-aria-selected:text-blue inert:opacity-42 aria-selected:border-navy aria-selected:bg-navy aria-selected:text-white';
const IN_PREPARATION_CLASS = 'border-dashed bg-transparent text-muted';

const getMarkStatus = ({ hasErrors, isIncomplete }) => {
  if (hasErrors) {
    return LocaleMarkStatus.ERROR;
  }

  return isIncomplete ? LocaleMarkStatus.MISSING : undefined;
};

const getNameKey = ({ hasErrors, isIncomplete, isInPreparation }) => {
  if (isInPreparation) {
    return hasErrors ? 'inPreparationHasErrors' : 'inPreparation';
  }

  if (hasErrors) {
    return 'hasErrors';
  }

  return isIncomplete ? 'incomplete' : undefined;
};

function LocaleTabItem({
  code,
  hasErrors,
  isIncomplete,
  isInPreparation,
  isSelected,
  label,
  onSelect,
  panelId,
  tabId,
}) {
  const translate = useTranslations(AdminMessages.LOCALE_TABS.namespace);
  const nameKey = getNameKey({ hasErrors, isIncomplete, isInPreparation });
  const ariaLabel = nameKey
    ? translate(`names.${nameKey}`, { locale: label })
    : undefined;
  const tabIndex = isSelected ? 0 : -1;
  const markStatus = getMarkStatus({ hasErrors, isIncomplete });
  const markClassName = hasErrors
    ? 'group-aria-selected:text-admin-marker-on-selected'
    : 'group-aria-selected:ring-1 group-aria-selected:ring-white';

  const handleClick = () => {
    onSelect(code);
  };

  return (
    <button
      aria-controls={panelId}
      aria-label={ariaLabel}
      aria-selected={isSelected}
      className={cn(TAB_CLASS, isInPreparation && IN_PREPARATION_CLASS)}
      id={tabId}
      role="tab"
      tabIndex={tabIndex}
      type="button"
      value={code}
      onClick={handleClick}
    >
      {label}
      {isInPreparation ? <span>{translate('inPreparation')}</span> : null}
      <LocaleMark status={markStatus} className={markClassName} />
    </button>
  );
}

export { LocaleTabItem };
