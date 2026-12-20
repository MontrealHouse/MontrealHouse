import { LocaleMarkStatus } from '@/components/admin/ui/locale-tabs/locale-mark-status';
import { MediaAccessibleTextStatus } from '@/components/admin/ui/media/media-card/media-accessible-text-status';
import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';
import { IconSize } from '@/components/ui/icon/icon-size';
import { locales } from '@/lib/i18n/locales';

const toTextStatus = (field, isEnabled) => {
  if (field.errors?.length > 0) {
    return LocaleMarkStatus.ERROR;
  }

  if (field.value) {
    return LocaleMarkStatus.WRITTEN;
  }

  return isEnabled ? LocaleMarkStatus.MISSING : undefined;
};

const toTextStatuses = textFields =>
  Object.fromEntries(
    locales.map(({ code, isEnabled }) => [
      code,
      toTextStatus(textFields[code], isEnabled),
    ])
  );

function MediaCardSummary({
  changeNotice,
  detail,
  isOpen = false,
  name,
  nameBadge,
  notice,
  textFields,
  uploadLine,
}) {
  const isStatusShown = Boolean(textFields) && !isOpen;
  const detailLine = isStatusShown ? (
    <MediaAccessibleTextStatus statuses={toTextStatuses(textFields)} />
  ) : (
    <p className="flex h-layout-48 items-center text-functional text-muted">
      {detail}
    </p>
  );

  const lineUnderName = changeNotice ? (
    <p
      className="flex h-layout-48 items-center gap-layout-8 text-fine text-primary"
      role="status"
    >
      <AdminIcon name={AdminIconName.INFO} size={IconSize.SIZE_16} />
      {changeNotice}
    </p>
  ) : (
    detailLine
  );

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-layout-4 self-start">
      <p className="flex min-w-0 items-center gap-layout-8">
        <span className="min-w-0 truncate text-functional text-foreground">
          {name}
        </span>
        {nameBadge}
      </p>
      {uploadLine ? (
        <div className="flex h-layout-48 items-center gap-layout-12">
          {uploadLine}
        </div>
      ) : (
        lineUnderName
      )}
      {notice}
    </div>
  );
}

export { MediaCardSummary };
