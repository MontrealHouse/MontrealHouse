import { parseWithZod } from '@conform-to/zod/v4';

import { ErrorCode } from '@/lib/errors/error-code';
import { createFailure, createValidationFailure } from '@/lib/errors/result';
import { LogEvent } from '@/lib/logging/log-event';
import { logger } from '@/lib/logging/logger';
import { withAction } from '@/lib/server/with-action';
import { FormParseStatus } from '@/lib/validation/form-parse-status';

const PARSE_FAILURE_EVENTS = {
  [ErrorCode.VALIDATION_FAILED]: LogEvent.ACTION_REFUSED,
  [ErrorCode.INTERNAL_SERVER_ERROR]: LogEvent.ACTION_CRASHED,
};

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

const parseSubmission = (formData, schema) => {
  if (!(formData instanceof FormData)) {
    return { code: ErrorCode.VALIDATION_FAILED };
  }

  try {
    return { submission: parseWithZod(formData, { schema }) };
  } catch {
    return { code: ErrorCode.INTERNAL_SERVER_ERROR };
  }
};

const withFormAction = (action, { schema, authorize, hideFields }, handler) => {
  const log = logger.child({ module: action });
  const runHandler = withAction(action, async ({ submission, code }) => {
    const session = await authorize?.();

    if (!submission) {
      log.warn(
        { event: PARSE_FAILURE_EVENTS[code], code },
        'form submission could not be parsed'
      );

      return createFailure(code);
    }

    return submission.status === FormParseStatus.SUCCESS
      ? handler(submission.value, session)
      : createValidationFailure(toSubmissionDetails(submission.error));
  });

  return async (previousState, formData) => {
    const parsed = parseSubmission(formData, schema);
    const result = await runHandler(parsed);

    return parsed.submission
      ? {
          ...result,
          submission: replyWithResult(parsed.submission, result, hideFields),
        }
      : result;
  };
};

export { withFormAction };
