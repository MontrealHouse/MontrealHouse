import { useTranslations } from 'next-intl';

import { Alert } from '@/components/ui/alert/alert';
import { ERROR_MESSAGE_VALUES } from '@/lib/validation/error-message-values';

function FormErrorAlert({ errorCode }) {
  const translateErrors = useTranslations('Errors');

  if (!errorCode) {
    return null;
  }

  return <Alert>{translateErrors(errorCode, ERROR_MESSAGE_VALUES)}</Alert>;
}

export { FormErrorAlert };
