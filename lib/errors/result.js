import { ErrorCode } from '@/lib/errors/error-code';

const createFailure = (code, details) =>
  details ? { ok: false, code, details } : { ok: false, code };

const createSuccess = data => ({ ok: true, data });

const isFailure = result => result?.ok === false;

const createValidationFailure = details =>
  createFailure(ErrorCode.VALIDATION_FAILED, details);

const createFieldFailure = (path, messageKey) =>
  createValidationFailure([{ path, messageKey }]);

export {
  createFailure,
  createFieldFailure,
  createSuccess,
  createValidationFailure,
  isFailure,
};
