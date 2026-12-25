import { useTranslations } from 'next-intl';

import { findErrorKey } from '@/components/ui/form/find-error-key';
import { ERROR_MESSAGES_NAMESPACE } from '@/lib/i18n/error-messages';
import { ERROR_MESSAGE_VALUES } from '@/lib/validation/error-message-values';

function useFieldErrorText(field) {
  const translateErrors = useTranslations(ERROR_MESSAGES_NAMESPACE);
  const errorKey = findErrorKey(field);

  return errorKey ? translateErrors(errorKey, ERROR_MESSAGE_VALUES) : undefined;
}

export { useFieldErrorText };
