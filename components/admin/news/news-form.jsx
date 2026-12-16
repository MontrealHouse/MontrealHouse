'use client';

import { useTranslations } from 'next-intl';
import { useActionState } from 'react';

import { FormErrorAlert } from '@/components/admin/ui/form-error-alert';
import { TranslationFields } from '@/components/admin/ui/locale-tabs/translation-fields';
import { MediaListField } from '@/components/admin/ui/media/media-list-field/media-list-field';
import { useUploadStatus } from '@/components/admin/ui/media/use-upload-status';
import { RichTextBodyField } from '@/components/admin/ui/rich-text-editor/rich-text-body-field';
import { SavePanel } from '@/components/admin/ui/save-panel';
import { useUnsavedChangesWarning } from '@/components/admin/ui/unsaved-changes/use-unsaved-changes-warning';
import { useFailedSubmits } from '@/components/admin/ui/use-failed-submits';
import { useAppForm } from '@/components/ui/form/use-app-form';
import { AdminMessages } from '@/lib/admin/messages';
import { UploadFolder } from '@/lib/media/upload-folder';
import { MAX_NEWS_MEDIA_ITEMS } from '@/lib/validation/media/media-limits';
import { NewsField } from '@/lib/validation/news/news-field';
import {
  newsFormSchema,
  newsTranslationPublishSchema,
} from '@/lib/validation/news/news-form-schema';
import { NewsTranslationField } from '@/lib/validation/news/news-translation-field';

const NO_MEDIA = [];

const renderBodyField = fieldProps => <RichTextBodyField {...fieldProps} />;

const TRANSLATION_FIELDS = [
  { name: NewsTranslationField.TITLE, requirementKey: 'requiredToPublish' },
  {
    name: NewsTranslationField.BODY,
    requirementKey: 'requiredToPublish',
    hasHelper: true,
    render: renderBodyField,
  },
];

function NewsForm({ action }) {
  const translate = useTranslations(AdminMessages.NEWS.namespace);
  const [state, formAction, isPending] = useActionState(action, null);
  const hasCheckedResult = Boolean(state?.ok);
  const defaultValue = hasCheckedResult ? state.data : undefined;
  const [form, fields, formProps] = useAppForm({
    action: formAction,
    schema: newsFormSchema,
    defaultValue,
    lastResult: state?.submission ?? null,
  });
  const failedSubmit = useFailedSubmits({ form, result: state });
  const { isUploading, handleUploadingChange } = useUploadStatus();
  const savedMedia = hasCheckedResult ? state.data[NewsField.MEDIA] : NO_MEDIA;
  const isChecked = hasCheckedResult && !form.dirty;

  useUnsavedChangesWarning(form.dirty || isUploading);

  return (
    <div className="flex flex-col gap-layout-48 lg:flex-row lg:items-start">
      <form
        {...formProps}
        className="flex min-w-0 flex-1 flex-col gap-layout-32"
      >
        <FormErrorAlert errorCode={form.errors?.[0]} />
        <fieldset
          disabled={isPending}
          inert={isPending}
          className="flex min-w-0 flex-col gap-layout-32"
        >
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
          <TranslationFields
            failedSubmit={failedSubmit}
            field={fields[NewsField.TRANSLATIONS]}
            form={form}
            messagesNamespace={AdminMessages.NEWS_FORM.namespace}
            translationFields={TRANSLATION_FIELDS}
            translationPublishSchema={newsTranslationPublishSchema}
          />
        </fieldset>
      </form>
      <SavePanel
        title={translate('panel.title')}
        formId={form.id}
        isPending={isPending}
        isSaveDisabled={isUploading}
      >
        <div role="status">
          {isUploading ? <p>{translate('panel.uploading')}</p> : null}
          {isChecked && !isUploading ? (
            <p>{translate('panel.checked')}</p>
          ) : null}
        </div>
      </SavePanel>
    </div>
  );
}

export { NewsForm };
