import { useActionState } from 'react';

import { useUnsavedChangesWarning } from '@/components/admin/ui/unsaved-changes/use-unsaved-changes-warning';
import { useAppForm } from '@/components/ui/form/use-app-form';
import { ErrorCode } from '@/lib/errors/error-code';

function useRecordForm({
  action,
  createSchema,
  hasOtherChanges = false,
  record,
  toDefaultValue,
  updateSchema,
}) {
  const isEditing = record !== null;
  const [state, formAction, isPending] = useActionState(action, null);
  const currentRecord = state?.ok ? state.data.record : record;
  const [form, fields, formProps] = useAppForm({
    action: formAction,
    schema: isEditing ? updateSchema : createSchema,
    defaultValue: toDefaultValue(currentRecord),
    lastResult: state?.submission ?? null,
  });
  const isConflict = isEditing && state?.code === ErrorCode.CONFLICT;
  const formErrorCode = isConflict ? null : form.errors?.[0];

  useUnsavedChangesWarning(form.dirty || hasOtherChanges);

  return {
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
  };
}

export { useRecordForm };
