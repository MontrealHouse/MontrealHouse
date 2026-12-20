import { ApplicationError } from '@/lib/errors/application-error';
import { ErrorCode } from '@/lib/errors/error-code';
import { toStatus } from '@/lib/errors/error-status';

class HTTPError extends ApplicationError {
  constructor({ code, status, details, cause }) {
    super(code, { cause });

    this.name = 'HTTPError';
    this.code = code;
    this.status = status ?? toStatus(code);
    this.details = details;
  }

  static notFound() {
    return new HTTPError({ code: ErrorCode.NOT_FOUND });
  }
}

export { HTTPError };
