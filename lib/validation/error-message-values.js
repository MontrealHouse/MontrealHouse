import { ATTEMPT_WINDOW_MINUTES } from '@/lib/validation/auth/login-attempt-policy';
import {
  MAX_PASSWORD_LENGTH,
  MIN_PASSWORD_LENGTH,
} from '@/lib/validation/auth/password-policy';

const ERROR_MESSAGE_VALUES = {
  attemptWindowMinutes: ATTEMPT_WINDOW_MINUTES,
  passwordMax: MAX_PASSWORD_LENGTH,
  passwordMin: MIN_PASSWORD_LENGTH,
};

export { ERROR_MESSAGE_VALUES };
