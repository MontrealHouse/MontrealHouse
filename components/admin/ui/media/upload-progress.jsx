import { useFormatter, useTranslations } from 'next-intl';

import { Tooltip } from '@/components/admin/ui/tooltip';
import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';
import { IconSize } from '@/components/ui/icon/icon-size';
import { AdminMessages } from '@/lib/admin/messages';
import { BYTES_PER_MEBIBYTE } from '@/lib/helpers/byte-units';

const FILE_SIZE_FORMAT = {
  style: 'unit',
  unit: 'megabyte',
  maximumFractionDigits: 1,
};
const PERCENT_FORMAT = { style: 'percent' };

function UploadProgress({ fileNameId, onCancel, upload }) {
  const translate = useTranslations(AdminMessages.MEDIA_FILE_FIELD.namespace);
  const format = useFormatter();
  const fileSize = format.number(
    upload.fileSize / BYTES_PER_MEBIBYTE,
    FILE_SIZE_FORMAT
  );
  const percent = format.number(upload.progress, PERCENT_FORMAT);

  return (
    <>
      <div className="flex min-w-0 flex-1 flex-col text-admin-body">
        <p className="flex gap-brand-8">
          <span id={fileNameId} className="min-w-0 flex-1 truncate text-ink">
            {upload.fileName}
          </span>
          <span className="text-muted">{fileSize}</span>
          <span className="text-muted">{percent}</span>
        </p>
        <div className="flex h-lh items-center">
          <progress
            value={upload.progress}
            aria-labelledby={fileNameId}
            className="h-layout-6 w-full appearance-none overflow-hidden rounded-pill bg-brand-light [&::-moz-progress-bar]:rounded-pill [&::-moz-progress-bar]:bg-blue [&::-webkit-progress-bar]:bg-brand-light [&::-webkit-progress-value]:rounded-pill [&::-webkit-progress-value]:bg-blue"
          />
        </div>
      </div>
      {onCancel ? (
        <Tooltip label={translate('cancelUpload')}>
          <Button
            variant={ButtonVariant.TEXT}
            aria-label={translate('cancelUpload')}
            className="mx-0 text-error hover:text-button-destructive-hover"
            onClick={onCancel}
          >
            <Icon name={IconName.CLOSE} size={IconSize.SIZE_20} />
          </Button>
        </Tooltip>
      ) : null}
    </>
  );
}

export { UploadProgress };
