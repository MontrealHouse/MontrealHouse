import { useEffect, useState } from 'react';

import { isFieldValidationSubmit } from '@/components/ui/form/is-field-validation-submit';
import { FormParseStatus } from '@/lib/validation/form-parse-status';

const INVALID_FIELD_SELECTOR = '[aria-invalid="true"]';
const HIDDEN_SELECTOR = '[hidden]';
const SUBMIT_EVENT = 'submit';
const NO_SUBMIT_ATTEMPTS = 0;
const NO_ERRORS = {};
const INITIAL_FAILED_SUBMIT = {
  attempt: NO_SUBMIT_ATTEMPTS,
  errors: NO_ERRORS,
};

const hasErrors = errors => Object.keys(errors ?? {}).length > 0;

const focusFirstInvalidField = formId => {
  const invalidInputs = document.querySelectorAll(
    `form[id="${formId}"] ${INVALID_FIELD_SELECTOR}`
  );

  [...invalidInputs].find(input => !input.closest(HIDDEN_SELECTOR))?.focus();
};

function useFailedSubmits({ form, result }) {
  const [failedSubmit, setFailedSubmit] = useState(INITIAL_FAILED_SUBMIT);
  const [handledResult, setHandledResult] = useState(result);
  const [submitAttempts, setSubmitAttempts] = useState(NO_SUBMIT_ATTEMPTS);
  const [handledAttempts, setHandledAttempts] = useState(NO_SUBMIT_ATTEMPTS);

  const recordFailure = errors => {
    setFailedSubmit(current => ({ attempt: current.attempt + 1, errors }));
  };

  if (result !== handledResult) {
    setHandledResult(result);

    if (hasErrors(result?.submission?.error)) {
      recordFailure(result.submission.error);
    }
  }

  if (submitAttempts !== handledAttempts) {
    setHandledAttempts(submitAttempts);

    if (form.status === FormParseStatus.ERROR) {
      recordFailure(form.allErrors);
    }
  }

  useEffect(() => {
    let frame = null;

    const handleSubmitAttempt = event => {
      const isOtherForm = event.target.getAttribute('id') !== form.id;

      if (isOtherForm || isFieldValidationSubmit(event)) {
        return;
      }

      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setSubmitAttempts(attempts => attempts + 1);
      });
    };

    window.addEventListener(SUBMIT_EVENT, handleSubmitAttempt);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener(SUBMIT_EVENT, handleSubmitAttempt);
    };
  }, [form.id]);

  useEffect(() => {
    if (failedSubmit.attempt !== NO_SUBMIT_ATTEMPTS) {
      focusFirstInvalidField(form.id);
    }
  }, [failedSubmit.attempt, form.id]);

  return failedSubmit;
}

export { useFailedSubmits };
