import { LocaleMarkStatus } from '@/components/admin/ui/locale-tabs/locale-mark-status';
import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';
import { IconSize } from '@/components/ui/icon/icon-size';
import { cn } from '@/lib/cn';

function LocaleMark({ className, status }) {
  return (
    <span
      aria-hidden="true"
      className="flex size-icon-14 items-center justify-center"
    >
      {status === LocaleMarkStatus.WRITTEN ? (
        <Icon
          className={cn('text-success', className)}
          name={IconName.CIRCLE_CHECK}
          size={IconSize.SIZE_14}
        />
      ) : null}
      {status === LocaleMarkStatus.ERROR ? (
        <Icon
          className={cn('text-error', className)}
          name={IconName.TRIANGLE_ALERT}
          size={IconSize.SIZE_14}
        />
      ) : null}
      {status === LocaleMarkStatus.MISSING ? (
        <span
          className={cn('size-brand-8 rounded-pill bg-warning', className)}
        />
      ) : null}
    </span>
  );
}

export { LocaleMark };
