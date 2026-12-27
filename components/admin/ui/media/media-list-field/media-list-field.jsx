import { useFormatter, useTranslations } from 'next-intl';
import { useId, useState } from 'react';

import { OUTLINE_ACTION_CLASS } from '@/components/admin/ui/action-classes';
import { FormSection } from '@/components/admin/ui/form-section';
import { MediaPhotoItem } from '@/components/admin/ui/media/media-list-field/media-photo-item';
import { MediaUploadItem } from '@/components/admin/ui/media/media-list-field/media-upload-item';
import { useDragReorder } from '@/components/admin/ui/media/media-list-field/use-drag-reorder';
import { useMediaUploadQueue } from '@/components/admin/ui/media/media-list-field/use-media-upload-queue';
import { useOpenRows } from '@/components/admin/ui/media/media-list-field/use-open-rows';
import { MediaSourceButton } from '@/components/admin/ui/media/media-source-button';
import { useMediaSource } from '@/components/admin/ui/media/use-media-source';
import { useNewFailedSubmit } from '@/components/admin/ui/use-new-failed-submit';
import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';
import { Alert } from '@/components/ui/alert/alert';
import { AlertVariant } from '@/components/ui/alert/alert-variant';
import { BadgeVariant } from '@/components/ui/badge/badge-variant';
import { Button } from '@/components/ui/button/button';
import { ButtonSize } from '@/components/ui/button/button-size';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { FieldLabel } from '@/components/ui/field/field-label';
import { IconSize } from '@/components/ui/icon/icon-size';
import { AdminMessages } from '@/lib/admin/messages';
import { toMediaName } from '@/lib/cloudinary/media-name';
import { cn } from '@/lib/cn';
import { ERROR_MESSAGES_NAMESPACE } from '@/lib/i18n/error-messages';
import { ERROR_MESSAGE_VALUES } from '@/lib/validation/error-message-values';
import { ImagePointerField } from '@/lib/validation/media/image-pointer-field';
import { MediaField } from '@/lib/validation/media/media-field';
import { IMAGE_FILE_POLICY } from '@/lib/validation/media/media-file-policy';
import { MediaType } from '@/lib/validation/media/media-type';

const FIRST_POSITION = 1;
const NO_NOTICE = null;
const MIN_ROWS_FOR_COLLAPSE_ALL = 2;
const SWAPPED_LABEL_CLASS = 'col-start-1 row-start-1 text-center';
const ITEM_ERROR_PATTERN = /^(?<list>\w+)\[(?<index>\d+)\]\./u;

const toItemIndex = (errorName, listName) => {
  const match = ITEM_ERROR_PATTERN.exec(errorName);

  return match?.groups.list === listName ? Number(match.groups.index) : null;
};

const toOpenKey = item => item.key;

const findErrorItemKeys = (errors, listName, items) =>
  Object.keys(errors)
    .map(name => toItemIndex(name, listName))
    .filter(index => index !== null)
    .map(index => items[index])
    .filter(Boolean)
    .map(toOpenKey);

const toImageItem = pointer => ({
  [MediaField.TYPE]: MediaType.IMAGE,
  ...pointer,
  [MediaField.ACCESSIBLE_TEXT]: {},
});

const toPublicId = item => item.initialValue?.[ImagePointerField.PUBLIC_ID];

function MediaListField({
  failedSubmit,
  field,
  folder,
  form,
  isLocked = false,
  maxItems,
  onUploadingChange,
  savedValue,
}) {
  const translate = useTranslations(AdminMessages.NEWS_MEDIA.namespace);
  const translateMediaFile = useTranslations(
    AdminMessages.MEDIA_FILE_FIELD.namespace
  );
  const translateErrors = useTranslations(ERROR_MESSAGES_NAMESPACE);
  const format = useFormatter();
  const [announcement, setAnnouncement] = useState('');
  const [notice, setNotice] = useState(NO_NOTICE);
  const imagesLabelId = useId();
  const formatsId = useId();
  const items = field.getFieldList();
  const { closeAll, hasOpen, isOpen, open, toggle } = useOpenRows(
    items.map(toOpenKey)
  );
  const listErrorKey = field.errors?.[0];
  const listErrorText = listErrorKey
    ? translateErrors(listErrorKey, ERROR_MESSAGE_VALUES)
    : null;
  const hasCollapseAll = items.length >= MIN_ROWS_FOR_COLLAPSE_ALL;
  const collapseAllLabel = hasOpen
    ? translate('collapseAll')
    : translate('expandAll');

  const handleNewFailedSubmit = errors => {
    open(findErrorItemKeys(errors, field.name, items));
  };

  useNewFailedSubmit(failedSubmit, handleNewFailedSubmit);

  const handleInsert = pointer => {
    form.insert({ name: field.name, defaultValue: toImageItem(pointer) });
  };

  const { uploads, add, complete, fail, retry, remove } = useMediaUploadQueue({
    onInsert: handleInsert,
  });
  const count = items.length + uploads.length;
  const freeSlots = maxItems - count;
  const isEmpty = count === 0;
  const isFull = freeSlots <= 0;
  const publicIds = items.map(toPublicId).filter(Boolean);
  const savedPublicIds = savedValue
    .map(media => media[ImagePointerField.PUBLIC_ID])
    .filter(Boolean);

  const handleCollapseAll = () => {
    if (hasOpen) {
      closeAll();
    } else {
      open(items.map(toOpenKey));
    }
  };

  const handleMove = (from, to) => {
    form.reorder({ name: field.name, from, to });
    setAnnouncement(
      translate('moved', { position: to + FIRST_POSITION, count: items.length })
    );
  };

  const handleRemove = index => {
    form.remove({ name: field.name, index });
  };

  const { draggingIndex, getDropPosition, getHandleProps, getItemProps } =
    useDragReorder({ onMove: handleMove });

  const handleFilesSelect = files => {
    const presentNames = new Set(publicIds.map(toMediaName));
    const skipped = add(files, freeSlots, presentNames);
    const hasSkipped = Object.values(skipped).some(names => names.length > 0);

    if (hasSkipped) {
      setNotice({ id: crypto.randomUUID(), ...skipped });
    }
  };

  const { browse, fileInputProps } = useMediaSource({
    multiple: true,
    onFilesSelect: handleFilesSelect,
  });

  const counter = (
    <span className="text-functional text-muted">
      {translate('count', { count, max: maxItems })}
    </span>
  );

  return (
    <FormSection
      title={translate('title')}
      scope={translate('scope')}
      scopeVariant={BadgeVariant.NEUTRAL}
      description={translate('description')}
      meta={counter}
    >
      <div className="sticky top-0 z-1 flex flex-col gap-layout-16 border-b border-line bg-background pt-layout-8 pb-layout-16">
        <input {...fileInputProps} accept={IMAGE_FILE_POLICY.accept} />
        <div
          role="group"
          aria-labelledby={imagesLabelId}
          className="flex flex-col gap-layout-8"
        >
          <FieldLabel
            id={imagesLabelId}
            className="text-label text-foreground uppercase"
          >
            {translate('images')}
          </FieldLabel>
          <div className="flex flex-wrap items-center gap-layout-16">
            <MediaSourceButton
              className="w-auto flex-1"
              disabled={isFull}
              icon={AdminIconName.UPLOAD}
              label={translate('upload')}
              note={translate('accepted', {
                maxMebibytes: IMAGE_FILE_POLICY.maxMebibytes,
              })}
              noteId={formatsId}
              aria-describedby={formatsId}
              onClick={browse}
            />
            {hasCollapseAll ? (
              <Button
                variant={ButtonVariant.OUTLINE}
                size={ButtonSize.SMALL}
                className={cn(OUTLINE_ACTION_CLASS, 'group')}
                aria-expanded={hasOpen}
                aria-label={collapseAllLabel}
                onClick={handleCollapseAll}
              >
                <AdminIcon
                  name={AdminIconName.CHEVRON_DOWN}
                  size={IconSize.SIZE_18}
                  className="transition-transform duration-control ease-smooth group-aria-expanded:rotate-180"
                />
                <span aria-hidden="true" className="grid">
                  <span
                    className={cn(SWAPPED_LABEL_CLASS, !hasOpen && 'invisible')}
                  >
                    {translate('collapseAll')}
                  </span>
                  <span
                    className={cn(SWAPPED_LABEL_CLASS, hasOpen && 'invisible')}
                  >
                    {translate('expandAll')}
                  </span>
                </span>
              </Button>
            ) : null}
          </div>
        </div>
        {isFull ? (
          <p className="text-fine text-muted">
            {translate('full', { max: maxItems })}
          </p>
        ) : null}
        {listErrorText ? (
          <p role="alert" className="text-fine text-error">
            {listErrorText}
          </p>
        ) : null}
      </div>
      {notice ? (
        <Alert
          key={notice.id}
          variant={AlertVariant.WARNING}
          isDismissible
          dismissLabel={translateMediaFile('dismissNotice')}
        >
          {notice.rejected.length > 0 ? (
            <p>
              {translate('rejected', {
                fileNames: format.list(notice.rejected),
                maxMebibytes: IMAGE_FILE_POLICY.maxMebibytes,
              })}
            </p>
          ) : null}
          {notice.duplicates.length > 0 ? (
            <p>
              {translate('duplicates', {
                fileNames: format.list(notice.duplicates),
              })}
            </p>
          ) : null}
          {notice.overLimit.length > 0 ? (
            <p>
              {translate('notAdded', {
                fileNames: format.list(notice.overLimit),
                max: maxItems,
              })}
            </p>
          ) : null}
        </Alert>
      ) : null}
      {isEmpty ? (
        <p className="bg-grey p-layout-24 text-functional text-muted">
          {translate('empty')}
        </p>
      ) : (
        <ul role="list" className="flex flex-col gap-layout-12">
          {items.map((item, index) => (
            <MediaPhotoItem
              key={item.key}
              count={items.length}
              dragHandleProps={getHandleProps(index)}
              dragItemProps={getItemProps(index)}
              dropPosition={getDropPosition(index, items.length)}
              folder={folder}
              form={form}
              index={index}
              isDragging={draggingIndex === index}
              isLocked={isLocked}
              isOpen={isOpen(toOpenKey(item))}
              item={item}
              savedPublicIds={savedPublicIds}
              onMove={handleMove}
              onRemove={handleRemove}
              onToggle={toggle}
              onUploadingChange={onUploadingChange}
            />
          ))}
          {uploads.map(entry => (
            <MediaUploadItem
              key={entry.id}
              entry={entry}
              folder={folder}
              onComplete={complete}
              onFail={fail}
              onRemove={remove}
              onRetry={retry}
              onUploadingChange={onUploadingChange}
            />
          ))}
        </ul>
      )}
      <p role="status" className="sr-only">
        {announcement}
      </p>
    </FormSection>
  );
}

export { MediaListField };
