import { useTranslations } from 'next-intl';

import { Alert } from '@/components/ui/alert/alert';
import { AlertVariant } from '@/components/ui/alert/alert-variant';
import { ERROR_MESSAGES_NAMESPACE } from '@/lib/i18n/error-messages';
import { ERROR_MESSAGE_VALUES } from '@/lib/validation/error-message-values';

function FormErrorAlert({ errorCode }) {
  const translateErrors = useTranslations(ERROR_MESSAGES_NAMESPACE);

  if (!errorCode) {
    return null;
  }

  return (
    <Alert variant={AlertVariant.ERROR}>
      {translateErrors(errorCode, ERROR_MESSAGE_VALUES)}
    </Alert>
  );
}

export { FormErrorAlert };
