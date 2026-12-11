import { FailedUpload } from '@/components/admin/ui/media/failed-upload';
import { UploadProgress } from '@/components/admin/ui/media/upload-progress';

function MediaCardUploadLine({
  failedFileName = null,
  failureReason,
  fileNameId,
  upload = null,
  onCancel,
  onDismiss,
}) {
  if (upload) {
    return (
      <UploadProgress
        fileNameId={fileNameId}
        upload={upload}
        onCancel={onCancel}
      />
    );
  }

  if (!failedFileName) {
    return null;
  }

  return (
    <p
      role="alert"
      className="min-w-0 flex-1 text-field-message text-field-error"
    >
      <FailedUpload
        fileName={failedFileName}
        isStacked
        reason={failureReason}
        onDismiss={onDismiss}
      />
    </p>
  );
}

export { MediaCardUploadLine };
