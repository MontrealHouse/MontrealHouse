import { useId } from 'react';

import { useUploadStatus } from '@/components/admin/ui/media/use-upload-status';
import { PublicationPanel } from '@/components/admin/ui/publication-form/publication-panel/publication-panel';
import { PublicationSaveButton } from '@/components/admin/ui/publication-form/publication-save-button';
import { usePublicationForm } from '@/components/admin/ui/publication-form/use-publication-form';
import { RecordForm } from '@/components/admin/ui/record-form';
import { HiddenFormField } from '@/components/ui/form/hidden-form-field';
import { MutationField } from '@/lib/validation/mutation-field';

function PublicationForm({
  actions,
  createSchema,
  getHref,
  isTypeIncomplete,
  lastPublishedWarning = null,
  publishSchema,
  record: initialRecord = null,
  renderFields,
  toDefaultValue,
  toEntityLabel,
  updateSchema,
}) {
  const noteId = useId();
  const resultId = useId();
  const { isUploading, handleUploadingChange } = useUploadStatus();
  const {
    failedSubmit,
    fields,
    form,
    formActions,
    formProps,
    hasUnsavedChanges,
    isConflict,
    isIncomplete,
    isTypeIncomplete: hasIncompleteType,
    panelTitleRef,
    pendingAction,
    record,
    result,
    saveAction,
  } = usePublicationForm({
    actions,
    createSchema,
    hasOtherChanges: isUploading,
    isTypeIncomplete,
    publishSchema,
    record: initialRecord,
    toDefaultValue,
    updateSchema,
  });
  const isPending = pendingAction !== null;
  const formErrorCode = isConflict ? null : form.errors?.[0];
  const currentHref = record ? getHref(record.id) : undefined;
  const entityLabel = record ? toEntityLabel(record) : null;
  const saveDescribedBy = isConflict ? resultId : noteId;

  return (
    <RecordForm
      errorCode={formErrorCode}
      formAction={saveAction}
      formProps={formProps}
      panel={
        <PublicationPanel
          currentHref={currentHref}
          entityLabel={entityLabel}
          formActions={formActions}
          hasUnsavedChanges={hasUnsavedChanges}
          isConflict={isConflict}
          isIncomplete={isIncomplete}
          isTypeIncomplete={hasIncompleteType}
          isUploading={isUploading}
          lastPublishedWarning={lastPublishedWarning}
          noteId={noteId}
          pendingAction={pendingAction}
          record={record}
          result={result}
          resultId={resultId}
          titleRef={panelTitleRef}
        >
          <PublicationSaveButton
            formId={form.id}
            isUnavailable={isConflict || isUploading}
            pendingAction={pendingAction}
            unavailableDescribedBy={saveDescribedBy}
          />
        </PublicationPanel>
      }
    >
      {record ? (
        <>
          <HiddenFormField field={fields[MutationField.ID]} />
          <HiddenFormField field={fields[MutationField.VERSION]} />
        </>
      ) : null}
      <fieldset
        disabled={isPending}
        inert={isPending}
        className="flex min-w-0 flex-col gap-layout-32"
      >
        {renderFields({
          failedSubmit,
          fields,
          form,
          isLocked: isPending,
          record,
          onUploadingChange: handleUploadingChange,
        })}
      </fieldset>
    </RecordForm>
  );
}

export { PublicationForm };
