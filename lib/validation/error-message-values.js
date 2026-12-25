import { ATTEMPT_WINDOW_MINUTES } from '@/lib/validation/auth/login-attempt-policy';
import {
  MAX_PASSWORD_LENGTH,
  MIN_PASSWORD_LENGTH,
} from '@/lib/validation/auth/password-policy';
import {
  MAX_ALT_TEXT_LENGTH,
  MAX_ATTRIBUTION_LENGTH,
  MAX_BODY_LENGTH,
  MAX_CATALOG_NAME_LENGTH,
  MAX_NAME_LENGTH,
  MAX_TITLE_LENGTH,
} from '@/lib/validation/character-limits';
import { MAX_NEWS_MEDIA_ITEMS } from '@/lib/validation/media/media-limits';

const ERROR_MESSAGE_VALUES = {
  altMax: MAX_ALT_TEXT_LENGTH,
  attemptWindowMinutes: ATTEMPT_WINDOW_MINUTES,
  attributionMax: MAX_ATTRIBUTION_LENGTH,
  bodyMax: MAX_BODY_LENGTH,
  catalogNameMax: MAX_CATALOG_NAME_LENGTH,
  mediaMax: MAX_NEWS_MEDIA_ITEMS,
  nameMax: MAX_NAME_LENGTH,
  passwordMax: MAX_PASSWORD_LENGTH,
  passwordMin: MIN_PASSWORD_LENGTH,
  titleMax: MAX_TITLE_LENGTH,
};

export { ERROR_MESSAGE_VALUES };
