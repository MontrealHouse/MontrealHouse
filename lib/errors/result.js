import { ErrorCode } from '@/lib/errors/error-code';

const createFailure = (code, details) =>
  details ? { ok: false, code, details } : { ok: false, code };

const createValidationFailure = details =>
  createFailure(ErrorCode.VALIDATION_FAILED, details);

export { createFailure, createValidationFailure };
