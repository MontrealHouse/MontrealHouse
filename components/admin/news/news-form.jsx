'use client';

import { useFormatter, useTranslations } from 'next-intl';
import { useActionState } from 'react';

import { NewsDetailsFields } from '@/components/admin/news/news-details-fields';
import { FormErrorAlert } from '@/components/admin/ui/form-error-alert';
import { getSavedDates } from '@/components/admin/ui/get-saved-dates';
import { TranslationFields } from '@/components/admin/ui/locale-tabs/translation-fields';
import { MediaListField } from '@/components/admin/ui/media/media-list-field/media-list-field';
import { useUploadStatus } from '@/components/admin/ui/media/use-upload-status';
import { RichTextBodyField } from '@/components/admin/ui/rich-text-editor/rich-text-body-field';
import { SavePanel } from '@/components/admin/ui/save-panel';
import { useUnsavedChangesWarning } from '@/components/admin/ui/unsaved-changes/use-unsaved-changes-warning';
import { useFailedSubmits } from '@/components/admin/ui/use-failed-submits';
import { useSaveResult } from '@/components/admin/ui/use-save-result';
import { HiddenFormField } from '@/components/ui/form/hidden-form-field';
import { useAppForm } from '@/components/ui/form/use-app-form';
import { AdminMessages } from '@/lib/admin/messages';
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
  const isEditing = record !== null;
  const [state, formAction, isPending] = useActionState(action, null);
  const currentRecord = state?.ok ? state.data.record : record;
  const [form, fields, formProps] = useAppForm({
    action: formAction,
    schema: isEditing ? newsUpdateSchema : newsFormSchema,
    defaultValue: toDefaultValue(currentRecord, defaultPublishedOn),
    lastResult: state?.submission ?? null,
  });
  const failedSubmit = useFailedSubmits({ form, result: state });
  const { isUploading, handleUploadingChange } = useUploadStatus();
  const savedMedia = isEditing
    ? currentRecord.content[NewsField.MEDIA]
    : NO_MEDIA;
  const { handleChange, resultKey } = useSaveResult({ isEditing, state });
  const uploadingNote = isUploading ? translate('panel.uploading') : null;
  const resultText = resultKey && !isUploading ? translate(resultKey) : null;
  const dates = isEditing
    ? getSavedDates({ format, record: currentRecord, translate })
    : undefined;

  useUnsavedChangesWarning(form.dirty || isUploading);

  return (
    <div className="flex flex-col gap-layout-48 lg:flex-row lg:items-start">
      <form
        {...formProps}
        action={formAction}
        className="flex min-w-0 flex-1 flex-col gap-layout-32"
        onChange={handleChange}
      >
        <FormErrorAlert errorCode={form.errors?.[0]} />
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
      </form>
      <SavePanel
        title={translate('panel.title')}
        formId={form.id}
        isPending={isPending}
        isSaveDisabled={isUploading}
        dates={dates}
        note={translate('panel.draft')}
        progress={uploadingNote}
        result={resultText}
      />
    </div>
  );
}

export { NewsForm };
