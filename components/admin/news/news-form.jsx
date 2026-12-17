'use client';

import { useFormatter, useTranslations } from 'next-intl';

import { NewsDetailsFields } from '@/components/admin/news/news-details-fields';
import { getSaveResultKey } from '@/components/admin/ui/get-save-result-key';
import { getSavedDates } from '@/components/admin/ui/get-saved-dates';
import { TranslationFields } from '@/components/admin/ui/locale-tabs/translation-fields';
import { MediaListField } from '@/components/admin/ui/media/media-list-field/media-list-field';
import { useUploadStatus } from '@/components/admin/ui/media/use-upload-status';
import { RecordForm } from '@/components/admin/ui/record-form';
import { RichTextBodyField } from '@/components/admin/ui/rich-text-editor/rich-text-body-field';
import { SaveConflict } from '@/components/admin/ui/save-conflict';
import { SavePanel } from '@/components/admin/ui/save-panel';
import { useFailedSubmits } from '@/components/admin/ui/use-failed-submits';
import { useRecordForm } from '@/components/admin/ui/use-record-form';
import { HiddenFormField } from '@/components/ui/form/hidden-form-field';
import { AdminMessages } from '@/lib/admin/messages';
import { getAdminNewsPath } from '@/lib/admin/routes';
import { UploadFolder } from '@/lib/media/upload-folder';
import { MAX_NEWS_MEDIA_ITEMS } from '@/lib/validation/media/media-limits';
import { NewsField } from '@/lib/validation/news/news-field';
import {
  newsFormSchema,
  newsTranslationPublishSchema,
  newsUpdateSchema,
} from '@/lib/validation/news/news-form-schema';
import { NewsTranslationField } from '@/lib/validation/news/news-translation-field';

const NO_MEDIA = [];

const renderBodyField = fieldProps => <RichTextBodyField {...fieldProps} />;

const TRANSLATION_FIELDS = [
  {
    name: NewsTranslationField.TITLE,
    requirementKey: 'requiredToPublish',
    defaultLocaleRequirementKey: 'required',
  },
  {
    name: NewsTranslationField.BODY,
    requirementKey: 'requiredToPublish',
    hasHelper: true,
    render: renderBodyField,
  },
];

const toDefaultValue = (record, defaultPublishedOn) =>
  record
    ? {
        ...record.formValue,
        [NewsField.ID]: record.id,
        [NewsField.VERSION]: record.version,
      }
    : { [NewsField.PUBLISHED_ON]: defaultPublishedOn };

function NewsForm({
  action,
  canManageTypes,
  defaultPublishedOn = null,
  record = null,
  typeOptions,
}) {
  const translate = useTranslations(AdminMessages.NEWS.namespace);
  const format = useFormatter();
  const { isUploading, handleUploadingChange } = useUploadStatus();
  const {
    currentRecord,
    fields,
    form,
    formAction,
    formErrorCode,
    formProps,
    isConflict,
    isEditing,
    isPending,
    state,
  } = useRecordForm({
    action,
    createSchema: newsFormSchema,
    hasOtherChanges: isUploading,
    record,
    toDefaultValue: current => toDefaultValue(current, defaultPublishedOn),
    updateSchema: newsUpdateSchema,
  });
  const failedSubmit = useFailedSubmits({ form, result: state });
  const savedMedia = isEditing
    ? currentRecord.content[NewsField.MEDIA]
    : NO_MEDIA;
  const conflict = isConflict ? (
    <SaveConflict
      currentHref={getAdminNewsPath(currentRecord.id)}
      hasUnsavedChanges={form.dirty}
    />
  ) : null;
  const resultKey = getSaveResultKey({
    isDirty: form.dirty,
    isEditing,
    state,
  });
  const uploadingNote = isUploading ? translate('panel.uploading') : null;
  const resultText = resultKey && !isUploading ? translate(resultKey) : null;
  const dates = isEditing
    ? getSavedDates({ format, record: currentRecord, translate })
    : undefined;

  return (
    <RecordForm
      errorCode={formErrorCode}
      formAction={formAction}
      formProps={formProps}
      panel={
        <SavePanel
          title={translate('panel.title')}
          formId={form.id}
          isPending={isPending}
          isSaveDisabled={isUploading || isConflict}
          conflict={conflict}
          dates={dates}
          note={translate('panel.draft')}
          progress={uploadingNote}
          result={resultText}
        />
      }
    >
      {isEditing ? (
        <>
          <HiddenFormField field={fields[NewsField.ID]} />
          <HiddenFormField field={fields[NewsField.VERSION]} />
        </>
      ) : null}
      <fieldset
        disabled={isPending}
        inert={isPending}
        className="flex min-w-0 flex-col gap-layout-32"
      >
        <NewsDetailsFields
          canManageTypes={canManageTypes}
          fields={fields}
          typeOptions={typeOptions}
        />
        <TranslationFields
          failedSubmit={failedSubmit}
          field={fields[NewsField.TRANSLATIONS]}
          form={form}
          messagesNamespace={AdminMessages.NEWS_FORM.namespace}
          translationFields={TRANSLATION_FIELDS}
          translationPublishSchema={newsTranslationPublishSchema}
        />
        <MediaListField
          failedSubmit={failedSubmit}
          field={fields[NewsField.MEDIA]}
          folder={UploadFolder.NEWS}
          form={form}
          isLocked={isPending}
          maxItems={MAX_NEWS_MEDIA_ITEMS}
          savedValue={savedMedia}
          onUploadingChange={handleUploadingChange}
        />
      </fieldset>
    </RecordForm>
  );
}

export { NewsForm };
