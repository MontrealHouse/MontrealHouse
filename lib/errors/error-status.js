import { ErrorCode } from '@/lib/errors/error-code';
import { HttpStatus } from '@/lib/helpers/http-status';

const STATUS_BY_CODE = {
  [ErrorCode.VALIDATION_FAILED]: HttpStatus.UNPROCESSABLE_CONTENT,
  [ErrorCode.RATE_LIMITED]: HttpStatus.TOO_MANY_REQUESTS,
  [ErrorCode.INVALID_CREDENTIALS]: HttpStatus.UNAUTHORIZED,
  [ErrorCode.UNAUTHENTICATED]: HttpStatus.UNAUTHORIZED,
  [ErrorCode.FORBIDDEN]: HttpStatus.FORBIDDEN,
  [ErrorCode.NOT_FOUND]: HttpStatus.NOT_FOUND,
  [ErrorCode.CONFLICT]: HttpStatus.CONFLICT,
  [ErrorCode.INTERNAL_SERVER_ERROR]: HttpStatus.INTERNAL_SERVER_ERROR,
  [ErrorCode.UPSTREAM_FAILED]: HttpStatus.BAD_GATEWAY,
};

const toStatus = code =>
  STATUS_BY_CODE[code] ?? HttpStatus.INTERNAL_SERVER_ERROR;

export { toStatus };
