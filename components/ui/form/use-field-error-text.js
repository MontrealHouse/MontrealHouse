import { useTranslations } from 'next-intl';

import { findErrorKey } from '@/components/ui/form/find-error-key';
import { ERROR_MESSAGE_VALUES } from '@/lib/validation/error-message-values';

function useFieldErrorText(field) {
  const errorsT = useTranslations('Errors');
  const errorKey = findErrorKey(field);

  return errorKey ? errorsT(errorKey, ERROR_MESSAGE_VALUES) : undefined;
}

export { useFieldErrorText };
