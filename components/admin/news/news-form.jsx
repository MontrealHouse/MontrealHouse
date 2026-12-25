'use client';

import { useTranslations } from 'next-intl';

import { NewsDetailsFields } from '@/components/admin/news/news-details-fields';
import { TranslationFields } from '@/components/admin/ui/locale-tabs/translation-fields';
import { MediaListField } from '@/components/admin/ui/media/media-list-field/media-list-field';
import { PublicationForm } from '@/components/admin/ui/publication-form/publication-form';
import { RichTextBodyField } from '@/components/admin/ui/rich-text-editor/rich-text-body-field';
import { AdminMessages } from '@/lib/admin/messages';
import { getAdminNewsPath } from '@/lib/admin/routes';
import { defaultLocale } from '@/lib/i18n/locales';
import { UploadFolder } from '@/lib/media/upload-folder';
import { MAX_NEWS_MEDIA_ITEMS } from '@/lib/validation/media/media-limits';
import { NewsField } from '@/lib/validation/news/news-field';
import {
  newsFormSchema,
  newsPublishSchema,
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

const findDefaultTitle = record =>
  record.content[NewsField.TRANSLATIONS][defaultLocale]?.[
    NewsTranslationField.TITLE
  ];

function NewsForm({
  actions,
  canManageTypes,
  defaultPublishedOn = null,
  record = null,
  typeOptions,
}) {
  const translate = useTranslations(AdminMessages.NEWS.namespace);
  const lastPublishedWarning = {
    title: translate('confirm.lastPublishedTitle'),
    text: translate('confirm.lastPublishedWarning'),
  };

  const checkTypeIncomplete = content =>
    typeOptions.find(option => option.value === content[NewsField.TYPE_ID])
      ?.hasAllNames === false;

  const toEntityLabel = current =>
    translate('list.deleteEntity', {
      title: findDefaultTitle(current) ?? translate('list.noTitle'),
    });

  const renderFields = ({
    failedSubmit,
    fields,
    form,
    isLocked,
    onUploadingChange,
    record: current,
  }) => {
    const savedMedia = current ? current.content[NewsField.MEDIA] : NO_MEDIA;

    return (
      <>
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
          isLocked={isLocked}
          maxItems={MAX_NEWS_MEDIA_ITEMS}
          savedValue={savedMedia}
          onUploadingChange={onUploadingChange}
        />
      </>
    );
  };

  return (
    <PublicationForm
      actions={actions}
      createSchema={newsFormSchema}
      getHref={getAdminNewsPath}
      checkTypeIncomplete={checkTypeIncomplete}
      lastPublishedWarning={lastPublishedWarning}
      publishSchema={newsPublishSchema}
      record={record}
      renderFields={renderFields}
      toDefaultValue={current => toDefaultValue(current, defaultPublishedOn)}
      toEntityLabel={toEntityLabel}
      updateSchema={newsUpdateSchema}
    />
  );
}

export { NewsForm };
