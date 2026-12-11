import { ATTEMPT_WINDOW_MINUTES } from '@/lib/validation/auth/login-attempt-policy';
import {
  MAX_PASSWORD_LENGTH,
  MIN_PASSWORD_LENGTH,
} from '@/lib/validation/auth/password-policy';
import { MAX_TITLE_LENGTH } from '@/lib/validation/character-limits';

const ERROR_MESSAGE_VALUES = {
  attemptWindowMinutes: ATTEMPT_WINDOW_MINUTES,
  passwordMax: MAX_PASSWORD_LENGTH,
  passwordMin: MIN_PASSWORD_LENGTH,
  titleMax: MAX_TITLE_LENGTH,
};

export { ERROR_MESSAGE_VALUES };
