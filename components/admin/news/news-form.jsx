'use client';

import { useTranslations } from 'next-intl';
import { useActionState } from 'react';

import { FormErrorAlert } from '@/components/admin/ui/form-error-alert';
import { TranslationFields } from '@/components/admin/ui/locale-tabs/translation-fields';
import { SavePanel } from '@/components/admin/ui/save-panel';
import { useFailedSubmits } from '@/components/admin/ui/use-failed-submits';
import { useAppForm } from '@/components/ui/form/use-app-form';
import { AdminMessages } from '@/lib/admin/messages';
import { ADMIN_ROOT } from '@/lib/admin/routes';
import { NewsField } from '@/lib/validation/news/news-field';
import {
  newsFormSchema,
  newsTranslationPublishSchema,
} from '@/lib/validation/news/news-form-schema';
import { NewsTranslationField } from '@/lib/validation/news/news-translation-field';

const TRANSLATION_FIELDS = [
  { name: NewsTranslationField.TITLE, requirementKey: 'requiredToPublish' },
];

function NewsForm({ action }) {
  const translate = useTranslations(AdminMessages.NEWS.namespace);
  const [state, formAction, isPending] = useActionState(action, null);
  const isChecked = Boolean(state?.ok);
  const defaultValue = isChecked ? state.data : undefined;
  const [form, fields, formProps] = useAppForm({
    action: formAction,
    schema: newsFormSchema,
    defaultValue,
    lastResult: state?.submission ?? null,
  });
  const failedSubmit = useFailedSubmits({ form, result: state });

  return (
    <div className="flex flex-col gap-brand-24 lg:flex-row lg:items-start">
      <form
        {...formProps}
        className="flex min-w-0 flex-1 flex-col gap-brand-16"
      >
        <FormErrorAlert errorCode={form.errors?.[0]} />
        <TranslationFields
          failedSubmit={failedSubmit}
          field={fields[NewsField.TRANSLATIONS]}
          form={form}
          messagesNamespace={`${AdminMessages.NEWS.namespace}.form`}
          translationFields={TRANSLATION_FIELDS}
          translationPublishSchema={newsTranslationPublishSchema}
        />
      </form>
      <SavePanel
        title={translate('panel.title')}
        formId={form.id}
        isPending={isPending}
        cancelHref={ADMIN_ROOT}
      >
        <div role="status">
          {isChecked ? <p>{translate('panel.checked')}</p> : null}
        </div>
      </SavePanel>
    </div>
  );
}

export { NewsForm };
