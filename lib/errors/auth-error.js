import { ErrorCode } from '@/lib/errors/error-code';
import { HTTPError } from '@/lib/errors/http-error';

class AuthError extends HTTPError {
  constructor(options) {
    super(options);
    this.name = 'AuthError';
  }

  static unauthenticated() {
    return new AuthError({ code: ErrorCode.UNAUTHENTICATED });
  }

  static forbidden() {
    return new AuthError({ code: ErrorCode.FORBIDDEN });
  }

  static invalidCredentials() {
    return new AuthError({ code: ErrorCode.INVALID_CREDENTIALS });
  }
}

export { AuthError };
