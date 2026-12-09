import { parseWithZod } from '@conform-to/zod/v4';

import { ErrorCode } from '@/lib/errors/error-code';
import { createValidationFailure } from '@/lib/errors/result';
import { withAction } from '@/lib/server/with-action';
import { SubmissionStatus } from '@/lib/validation/submission-status';

const toSubmissionDetails = error =>
  Object.entries(error ?? {}).flatMap(([path, messageKeys]) =>
    (messageKeys ?? []).map(messageKey => ({ path, messageKey }))
  );

const toFieldErrors = details =>
  Array.isArray(details)
    ? Object.fromEntries(
        Object.entries(Object.groupBy(details, ({ path }) => path)).map(
          ([path, pathDetails]) => [
            path,
            pathDetails.map(({ messageKey }) => messageKey),
          ]
        )
      )
    : undefined;

const toFormErrors = code =>
  code === ErrorCode.VALIDATION_FAILED ? undefined : [code];

const replyWithResult = (submission, result, hideFields) =>
  result.ok
    ? submission.reply({ resetForm: true })
    : submission.reply({
        formErrors: toFormErrors(result.code),
        fieldErrors: toFieldErrors(result.details),
        hideFields,
      });

const withFormAction = (action, { schema, authorize, hideFields }, handler) => {
  const runHandler = withAction(action, async submission => {
    const session = await authorize?.();

    return submission.status === SubmissionStatus.SUCCESS
      ? handler(submission.value, session)
      : createValidationFailure(toSubmissionDetails(submission.error));
  });

  return async (previousState, formData) => {
    const submission = parseWithZod(formData, { schema });
    const result = await runHandler(submission);

    return {
      ...result,
      submission: replyWithResult(submission, result, hideFields),
    };
  };
};

export { withFormAction };
