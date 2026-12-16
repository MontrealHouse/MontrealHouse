import { useTranslations } from 'next-intl';

import { OUTLINE_ACTION_CLASS } from '@/components/admin/ui/action-classes';
import { UploadStatus } from '@/components/admin/ui/media/media-list-field/upload-status';
import { MediaRemoveButton } from '@/components/admin/ui/media/media-remove-button';
import { getUploadErrorText } from '@/components/admin/ui/media/upload-error-text';
import { UploadProgress } from '@/components/admin/ui/media/upload-progress';
import { useMediaUpload } from '@/components/admin/ui/media/use-media-upload';
import { Tooltip } from '@/components/admin/ui/tooltip';
import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';
import { Button } from '@/components/ui/button/button';
import { ButtonSize } from '@/components/ui/button/button-size';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { IconSize } from '@/components/ui/icon/icon-size';
import { AdminMessages } from '@/lib/admin/messages';
import { cn } from '@/lib/cn';
import { MediaFileErrorKey } from '@/lib/validation/media/media-file-error-key';

const NO_PROGRESS = 0;
const COMPLETE_PROGRESS = 1;

const toShownUpload = (file, progress) => ({
  fileName: file.name,
  fileSize: file.size,
  progress,
});

function MediaUploadItem({
  entry,
  folder,
  onComplete,
  onFail,
  onRemove,
  onRetry,
  onUploadingChange,
}) {
  const translate = useTranslations(AdminMessages.NEWS_MEDIA.namespace);
  const translateMediaFile = useTranslations(
    AdminMessages.MEDIA_FILE_FIELD.namespace
  );
  const translateErrors = useTranslations('Errors');
  const { id, file, status } = entry;

  const handleComplete = pointer => {
    onComplete(id, pointer);
  };

  const handleError = () => {
    onFail(id);
  };

  const handleUploadingChange = isUploading => {
    onUploadingChange(id, isUploading);
  };

  const { upload, uploadError, errorCode, start, cancel } = useMediaUpload({
    initialFile: file,
    folder,
    onComplete: handleComplete,
    onError: handleError,
    onUploadingChange: handleUploadingChange,
  });
  const isFailed = status === UploadStatus.FAILED;
  const borderColorClassName = isFailed ? 'border-error' : 'border-line';
  const isReady = status === UploadStatus.READY;
  const canRetry = uploadError === MediaFileErrorKey.FAILED;
  const errorText = errorCode
    ? translateErrors(errorCode)
    : getUploadErrorText(translateMediaFile, uploadError);
  const fallbackProgress = isReady ? COMPLETE_PROGRESS : NO_PROGRESS;
  const shownUpload =
    upload && !isReady ? upload : toShownUpload(file, fallbackProgress);

  const handleCancel = () => {
    cancel();
    onRemove(id);
  };

  const handleRetry = () => {
    onRetry(id);
    start(file);
  };

  const handleRemove = () => {
    onRemove(id);
  };

  return (
    <li
      className={cn(
        'flex items-center gap-layout-16 border bg-white p-layout-12',
        borderColorClassName
      )}
    >
      <span
        aria-hidden="true"
        className="size-layout-44 shrink-0 pointer-coarse:hidden"
      />
      <div className="flex h-layout-64 w-layout-96 shrink-0 items-center justify-center bg-grey text-foreground">
        <AdminIcon name={AdminIconName.IMAGE} size={IconSize.SIZE_24} />
      </div>
      {isFailed ? (
        <>
          <div className="flex min-w-0 flex-1 flex-col gap-layout-8">
            <span className="min-w-0 truncate text-functional text-foreground">
              {file.name}
            </span>
            <p
              role="alert"
              className="flex gap-layout-8 text-functional text-error"
            >
              <span className="flex h-lh shrink-0 items-center text-foreground">
                <AdminIcon
                  name={AdminIconName.CIRCLE_X}
                  size={IconSize.SIZE_16}
                />
              </span>
              {errorText}
            </p>
          </div>
          <div className="flex items-center gap-layout-8">
            {canRetry ? (
              <Button
                variant={ButtonVariant.OUTLINE}
                size={ButtonSize.SMALL}
                className={OUTLINE_ACTION_CLASS}
                onClick={handleRetry}
              >
                {translate('retry')}
              </Button>
            ) : null}
            <MediaRemoveButton
              label={translateMediaFile('dismissFailedUpload', {
                fileName: file.name,
              })}
              onClick={handleRemove}
            />
          </div>
        </>
      ) : (
        <>
          <UploadProgress fileNameId={`${id}-file`} upload={shownUpload} />
          {isReady ? null : (
            <Tooltip label={translateMediaFile('cancelUpload')}>
              <Button
                variant={ButtonVariant.ICON}
                aria-label={translateMediaFile('cancelUpload')}
                onClick={handleCancel}
              >
                <AdminIcon name={AdminIconName.CLOSE} size={IconSize.SIZE_18} />
              </Button>
            </Tooltip>
          )}
        </>
      )}
    </li>
  );
}

export { MediaUploadItem };
