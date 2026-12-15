import { useTranslations } from 'next-intl';

import { Tooltip } from '@/components/admin/ui/tooltip';
import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';
import { IconSize } from '@/components/ui/icon/icon-size';
import { AdminMessages } from '@/lib/admin/messages';

function FailedUpload({ fileName, onDismiss, reason }) {
  const translate = useTranslations(AdminMessages.MEDIA_FILE_FIELD.namespace);
  const dismissLabel = translate('dismissFailedUpload', { fileName });

  return (
    <span className="flex items-center gap-layout-4">
      <span className="flex min-w-0 flex-1 flex-col">
        <span title={fileName} className="min-w-0 truncate">
          {fileName}
        </span>
        <span title={reason} className="line-clamp-2">
          {reason}
        </span>
      </span>
      <Tooltip label={dismissLabel}>
        <Button
          variant={ButtonVariant.TEXT}
          aria-label={dismissLabel}
          className="mx-0 -my-layout-4 size-icon-24 min-h-0 shrink-0 p-0 text-error hover:text-button-destructive-hover"
          onClick={onDismiss}
        >
          <Icon name={IconName.CLOSE} size={IconSize.SIZE_14} />
        </Button>
      </Tooltip>
    </span>
  );
}

export { FailedUpload };
