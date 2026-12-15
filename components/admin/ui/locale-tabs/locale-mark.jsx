import { LocaleMarkStatus } from '@/components/admin/ui/locale-tabs/locale-mark-status';
import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';
import { IconSize } from '@/components/ui/icon/icon-size';
import { cn } from '@/lib/cn';

function LocaleMark({ className, status }) {
  return (
    <span
      aria-hidden="true"
      className="flex size-icon-14 items-center justify-center"
    >
      {status === LocaleMarkStatus.WRITTEN ? (
        <AdminIcon
          className={cn('text-success', className)}
          name={AdminIconName.CIRCLE_CHECK}
          size={IconSize.SIZE_14}
        />
      ) : null}
      {status === LocaleMarkStatus.ERROR ? (
        <AdminIcon
          className={cn('text-error', className)}
          name={AdminIconName.TRIANGLE_ALERT}
          size={IconSize.SIZE_14}
        />
      ) : null}
      {status === LocaleMarkStatus.MISSING ? (
        <span className={cn('size-layout-8 bg-warning', className)} />
      ) : null}
    </span>
  );
}

export { LocaleMark };
