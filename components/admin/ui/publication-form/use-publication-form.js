import { PublicationAction } from '@/components/admin/ui/publication-form/publication-action';
import { usePublicationActions } from '@/components/admin/ui/publication-form/use-publication-actions';
import { useUnsavedChangesWarning } from '@/components/admin/ui/unsaved-changes/use-unsaved-changes-warning';
import { useFailedSubmits } from '@/components/admin/ui/use-failed-submits';
import { useAppForm } from '@/components/ui/form/use-app-form';
import { findPublicationErrors } from '@/lib/validation/publication-schemas';

const hasPublicationErrors = (record, publishSchema) =>
  record !== null &&
  findPublicationErrors(record.content, publishSchema).length > 0;

function usePublicationForm({
  actions,
  createSchema,
  hasOtherChanges = false,
  checkTypeIncomplete,
  publishSchema,
  record: initialRecord,
  toDefaultValue,
  updateSchema,
}) {
  const publication = usePublicationActions(initialRecord, actions);
  const { formActions, record, result } = publication;
  const saveAction = formActions[PublicationAction.SAVE];
  const isEditing = record !== null;
  const [form, fields, formProps] = useAppForm({
    action: saveAction,
    schema: isEditing ? updateSchema : createSchema,
    defaultValue: toDefaultValue(record),
    lastResult: result?.lastResult ?? null,
  });
  const failedSubmit = useFailedSubmits({
    form,
    result: result?.state ?? null,
  });

  useUnsavedChangesWarning(form.dirty || hasOtherChanges);

  return {
    ...publication,
    failedSubmit,
    fields,
    form,
    formProps,
    hasUnsavedChanges: isEditing && form.dirty,
    isIncomplete: hasPublicationErrors(record, publishSchema),
    hasIncompleteType: isEditing && checkTypeIncomplete(record.content),
    saveAction,
  };
}

export { usePublicationForm };
