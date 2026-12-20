import { useTranslations } from 'next-intl';

import {
  PRIMARY_ACTION_CLASS,
  UNAVAILABLE_ACTION_CLASS,
} from '@/components/admin/ui/action-classes';
import { PublicationAction } from '@/components/admin/ui/publication-form/publication-action';
import { Button } from '@/components/ui/button/button';
import { ButtonSize } from '@/components/ui/button/button-size';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { AdminMessages } from '@/lib/admin/messages';
import { cn } from '@/lib/cn';

const SAVE_BUTTON_CLASS = cn(PRIMARY_ACTION_CLASS, UNAVAILABLE_ACTION_CLASS);

function PublicationSaveButton({
  formId,
  isUnavailable,
  pendingAction,
  unavailableDescribedBy,
}) {
  const translate = useTranslations(AdminMessages.FORM.namespace);
  const isPending = pendingAction === PublicationAction.SAVE;
  const isDisabled = pendingAction !== null && !isPending;
  const buttonType = isUnavailable ? 'button' : 'submit';
  const ariaDisabled = isUnavailable || undefined;
  const describedBy = isUnavailable ? unavailableDescribedBy : undefined;
  const label = isPending ? translate('saving') : translate('save');

  return (
    <Button
      type={buttonType}
      form={formId}
      variant={ButtonVariant.SOLID}
      size={ButtonSize.SMALL}
      className={SAVE_BUTTON_CLASS}
      disabled={isDisabled}
      isPending={isPending}
      aria-disabled={ariaDisabled}
      aria-describedby={describedBy}
    >
      {label}
    </Button>
  );
}

export { PublicationSaveButton };
