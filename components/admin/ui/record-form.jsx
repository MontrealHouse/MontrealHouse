import { FormErrorAlert } from '@/components/admin/ui/form-error-alert';

function RecordForm({
  children,
  errorCode,
  formAction,
  formProps,
  onSubmit,
  panel,
  ref,
}) {
  return (
    <div className="flex flex-col gap-layout-48 lg:flex-row lg:items-start">
      <form
        {...formProps}
        ref={ref}
        action={formAction}
        onSubmit={onSubmit ?? formProps.onSubmit}
        className="flex min-w-0 flex-1 flex-col gap-layout-32"
      >
        <FormErrorAlert errorCode={errorCode} />
        {children}
      </form>
      {panel}
    </div>
  );
}

export { RecordForm };
