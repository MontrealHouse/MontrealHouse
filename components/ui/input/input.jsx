import { useId } from 'react';

import { cn } from '@/lib/cn';

const ERROR_ID_SUFFIX = '-error';

function Input({ className, errorText, id, label, ...props }) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const errorId = `${controlId}${ERROR_ID_SUFFIX}`;
  const isInvalid = errorText ? true : undefined;
  const describedBy = errorText ? errorId : undefined;

  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <label htmlFor={controlId}>{label}</label>
      <input
        {...props}
        id={controlId}
        aria-invalid={isInvalid}
        aria-describedby={describedBy}
        className="min-h-11 border px-3"
      />
      <p id={errorId} className="min-h-6">
        {errorText}
      </p>
    </div>
  );
}

export { Input };
