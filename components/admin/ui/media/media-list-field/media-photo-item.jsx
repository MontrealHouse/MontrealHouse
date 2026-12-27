import { useTranslations } from 'next-intl';
import { useState } from 'react';

import { LocaleTextFields } from '@/components/admin/ui/locale-text-fields';
import { MediaCardPreview } from '@/components/admin/ui/media/media-card/media-card-preview';
import { MediaCardUploadLine } from '@/components/admin/ui/media/media-card/media-card-upload-line';
import { MediaItemRow } from '@/components/admin/ui/media/media-list-field/media-item-row';
import { MediaThumbnailPlaceholder } from '@/components/admin/ui/media/media-thumbnail-placeholder';
import { getUploadErrorText } from '@/components/admin/ui/media/upload-error-text';
import { useMediaSource } from '@/components/admin/ui/media/use-media-source';
import { useMediaUpload } from '@/components/admin/ui/media/use-media-upload';
import { MediaImage } from '@/components/ui/media-image/media-image';
import { AdminMessages } from '@/lib/admin/messages';
import { toMediaName } from '@/lib/cloudinary/media-name';
import { ERROR_MESSAGES_NAMESPACE } from '@/lib/i18n/error-messages';
import { ImagePointerField } from '@/lib/validation/media/image-pointer-field';
import { imagePointerSchema } from '@/lib/validation/media/image-pointer-schemas';
import { MediaField } from '@/lib/validation/media/media-field';
import { IMAGE_FILE_POLICY } from '@/lib/validation/media/media-file-policy';

const THUMBNAIL_SIZES = '120px';
const POINTER_FIELD_NAMES = Object.values(ImagePointerField);
const HIDDEN_FIELD_NAMES = [MediaField.TYPE, ...POINTER_FIELD_NAMES];

const toPointer = value => {
  const result = imagePointerSchema.safeParse(value);

  return result.success ? result.data : null;
};

function MediaPhotoItem({
  folder,
  form,
  isOpen,
  item,
  onUploadingChange,
  savedPublicIds,
  ...rowProps
}) {
  const translate = useTranslations(AdminMessages.NEWS_MEDIA.namespace);
  const translateMediaFile = useTranslations(
    AdminMessages.MEDIA_FILE_FIELD.namespace
  );
  const translateForm = useTranslations(AdminMessages.FORM.namespace);
  const translateErrors = useTranslations(ERROR_MESSAGES_NAMESPACE);
  const fields = item.getFieldset();
  const textFields = fields[MediaField.ACCESSIBLE_TEXT].getFieldset();
  const pointer = toPointer(item.initialValue);
  const [originalPublicId] = useState(pointer.publicId);
  const fileName = toMediaName(pointer.publicId);
  const isReplaced =
    pointer.publicId !== originalPublicId &&
    !savedPublicIds.includes(pointer.publicId);
  const toggleLabel = isOpen
    ? translate('hideDetails', { fileName })
    : translate('showDetails', { fileName });
  const getAltLabel = ({ shortLabel }) =>
    translate('altLabel', { locale: shortLabel });
  const getAltRequirementLabel = () => translateForm('optional');

  const replace = nextPointer => {
    for (const name of POINTER_FIELD_NAMES) {
      form.update({
        name: fields[name].name,
        value: String(nextPointer[name]),
      });
    }
  };

  const handleUploadingChange = isUploading => {
    onUploadingChange(item.key, isUploading);
  };

  const {
    upload,
    uploadError,
    errorCode,
    failedFileName,
    start,
    cancel,
    reset,
  } = useMediaUpload({
    folder,
    onComplete: replace,
    onUploadingChange: handleUploadingChange,
  });

  const handleFilesSelect = ([file]) => {
    start(file);
  };

  const { browse, fileInputProps } = useMediaSource({
    onFilesSelect: handleFilesSelect,
  });

  const isUploading = Boolean(upload);
  const errorCodeText = errorCode ? translateErrors(errorCode) : undefined;
  const failureReason =
    getUploadErrorText(translateMediaFile, uploadError) ?? errorCodeText;
  const uploadLine =
    isUploading || failedFileName ? (
      <MediaCardUploadLine
        failedFileName={failedFileName}
        failureReason={failureReason}
        fileNameId={`${item.id}-file`}
        upload={upload}
        onCancel={cancel}
        onDismiss={reset}
      />
    ) : null;
  const changeNotice = isReplaced
    ? translateMediaFile('imageChanged')
    : undefined;

  const thumbnail = (
    <MediaImage
      alt=""
      fallback={<MediaThumbnailPlaceholder />}
      image={pointer}
      sizes={THUMBNAIL_SIZES}
      className="h-layout-80 w-layout-120 shrink-0 bg-grey object-cover"
    />
  );

  const preview = (
    <MediaCardPreview
      isDisabled={isUploading}
      isUploadActionShown={isOpen}
      onUpload={browse}
      thumbnail={thumbnail}
      uploadLabel={translateMediaFile('uploadNewLabel', { fileName })}
      uploadTooltip={translateMediaFile('uploadNew')}
    />
  );
  const summary = {
    name: fileName,
    detail: translate('dimensions', {
      width: pointer.width,
      height: pointer.height,
    }),
    changeNotice,
    uploadLine,
  };

  return (
    <MediaItemRow
      {...rowProps}
      hiddenFieldNames={HIDDEN_FIELD_NAMES}
      isOpen={isOpen}
      isUploading={isUploading}
      item={item}
      preview={preview}
      removeLabel={translateMediaFile('image.remove', { fileName })}
      summary={summary}
      toggleLabel={toggleLabel}
    >
      <LocaleTextFields
        disabled={isUploading}
        fields={textFields}
        getLabel={getAltLabel}
        getRequirementLabel={getAltRequirementLabel}
        placeholder={translate('altPlaceholder')}
      />
      <input {...fileInputProps} accept={IMAGE_FILE_POLICY.accept} />
    </MediaItemRow>
  );
}

export { MediaPhotoItem };
