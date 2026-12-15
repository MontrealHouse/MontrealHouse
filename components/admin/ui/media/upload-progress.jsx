import { useFormatter, useTranslations } from 'next-intl';

import { Tooltip } from '@/components/admin/ui/tooltip';
import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';
import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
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
      <div className="flex min-w-0 flex-1 flex-col text-functional">
        <p className="flex gap-layout-8">
          <span
            id={fileNameId}
            className="min-w-0 flex-1 truncate text-foreground"
          >
            {upload.fileName}
          </span>
          <span className="text-muted">{fileSize}</span>
          <span className="text-muted">{percent}</span>
        </p>
        <div className="flex h-lh items-center">
          <progress
            value={upload.progress}
            aria-labelledby={fileNameId}
            className="[&::-moz-progress [&::-webkit-progress h-layout-6 w-full appearance-none overflow-hidden bg-grey [&::-moz-progress-bar]:bg-primary [&::-webkit-progress-bar]:bg-grey [&::-webkit-progress-value]:bg-primary"
          />
        </div>
      </div>
      {onCancel ? (
        <Tooltip label={translate('cancelUpload')}>
          <Button
            variant={ButtonVariant.ICON}
            aria-label={translate('cancelUpload')}
            className="border-0 text-error hover:not-disabled:bg-transparent hover:not-disabled:text-button-destructive-hover"
            onClick={onCancel}
          >
            <AdminIcon name={AdminIconName.CLOSE} size={IconSize.SIZE_20} />
          </Button>
        </Tooltip>
      ) : null}
    </>
  );
}

export { UploadProgress };
