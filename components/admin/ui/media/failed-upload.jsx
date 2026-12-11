import { useTranslations } from 'next-intl';

import { Tooltip } from '@/components/admin/ui/tooltip';
import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';
import { IconSize } from '@/components/ui/icon/icon-size';
import { AdminMessages } from '@/lib/admin/messages';
import { cn } from '@/lib/cn';

function FailedUpload({ fileName, isStacked = false, onDismiss, reason }) {
  const t = useTranslations(AdminMessages.MEDIA_FILE_FIELD.namespace);
  const textClassName = isStacked ? 'flex-1 flex-col' : 'gap-brand-4';

  return (
    <span className="flex items-center gap-brand-4">
      <span className={cn('flex min-w-0', textClassName)}>
        <span title={fileName} className="min-w-0 truncate">
          {fileName}
        </span>
        {isStacked ? (
          <span title={reason} className="line-clamp-2">
            {reason}
          </span>
        ) : (
          <span className="max-w-[calc(100%-var(--spacing-brand-64))] shrink-0">
            — {reason}
          </span>
        )}
      </span>
      <Tooltip label={t('dismissFailedUpload', { fileName })}>
        <Button
          variant={ButtonVariant.TEXT}
          aria-label={t('dismissFailedUpload', { fileName })}
          className="mx-0 -my-brand-4 size-icon-24 min-h-0 shrink-0 p-0 text-error hover:text-button-destructive-hover"
          onClick={onDismiss}
        >
          <Icon name={IconName.CLOSE} size={IconSize.SIZE_14} />
        </Button>
      </Tooltip>
    </span>
  );
}

export { FailedUpload };
