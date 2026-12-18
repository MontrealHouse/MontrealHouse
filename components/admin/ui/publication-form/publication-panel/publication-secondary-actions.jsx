import { useTranslations } from 'next-intl';
import { useId, useState } from 'react';

import { ConfirmDialog } from '@/components/admin/ui/confirm-dialog';
import { ConfirmDialogTone } from '@/components/admin/ui/confirm-dialog-tone';
import { PublicationAction } from '@/components/admin/ui/publication-form/publication-action';
import { PublicationActionForm } from '@/components/admin/ui/publication-form/publication-panel/publication-action-form';
import { PublicationState } from '@/components/admin/ui/publication-form/publication-panel/publication-state';
import { UnpublishDialog } from '@/components/admin/ui/publication-form/publication-panel/unpublish-dialog';
import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { IconSize } from '@/components/ui/icon/icon-size';
import { AdminMessages } from '@/lib/admin/messages';

const UNPUBLISHABLE_STATES = new Set([
  PublicationState.PUBLISHED,
  PublicationState.CHANGED,
]);
const DISCARD_BUTTON_CLASS = 'hover:text-error focus-visible:text-error';
const UNPUBLISH_BUTTON_CLASS = 'hover:text-primary focus-visible:text-primary';

function PublicationSecondaryActions({
  blockedDescribedBy,
  entityLabel,
  formActions,
  hasUnsavedChanges,
  isBlocked,
  lastPublishedWarning,
  pendingAction,
  record,
  state,
}) {
  const translate = useTranslations(AdminMessages.PUBLICATION.namespace);
  const translateConfirm = useTranslations(AdminMessages.CONFIRM.namespace);
  const discardFormId = useId();
  const unpublishFormId = useId();
  const [isDiscardDialogOpen, setIsDiscardDialogOpen] = useState(false);
  const [isUnpublishDialogOpen, setIsUnpublishDialogOpen] = useState(false);
  const canUnpublish = Object.hasOwn(formActions, PublicationAction.UNPUBLISH);
  const hasSavedChanges = state === PublicationState.CHANGED;

  if (!UNPUBLISHABLE_STATES.has(state) || !(canUnpublish || hasSavedChanges)) {
    return null;
  }

  const isOtherActionPending = action =>
    pendingAction !== null && pendingAction !== action;
  const describedBy = isBlocked ? blockedDescribedBy : undefined;
  const unpublishWarning = record.isLastPublished ? lastPublishedWarning : null;

  const handleDiscardClick = () => {
    setIsDiscardDialogOpen(true);
  };

  const handleDiscardDialogClose = () => {
    setIsDiscardDialogOpen(false);
  };

  const handleUnpublishClick = () => {
    setIsUnpublishDialogOpen(true);
  };

  const handleUnpublishDialogClose = () => {
    setIsUnpublishDialogOpen(false);
  };

  return (
    <div className="flex flex-col items-start gap-layout-4 border-bs border-line pt-layout-16">
      {hasSavedChanges ? (
        <>
          <PublicationActionForm
            id={discardFormId}
            type="button"
            action={formActions[PublicationAction.DISCARD_CHANGES]}
            record={record}
            variant={ButtonVariant.TEXT}
            className={DISCARD_BUTTON_CLASS}
            disabled={isOtherActionPending(PublicationAction.DISCARD_CHANGES)}
            isPending={pendingAction === PublicationAction.DISCARD_CHANGES}
            isUnavailable={isBlocked}
            aria-describedby={describedBy}
            onClick={handleDiscardClick}
          >
            <AdminIcon name={AdminIconName.UNDO_2} size={IconSize.SIZE_18} />
            {translate('actions.discardChanges')}
          </PublicationActionForm>
          <ConfirmDialog
            confirmLabel={translate('actions.discardChanges')}
            entityLabel={entityLabel}
            formId={discardFormId}
            isOpen={isDiscardDialogOpen}
            title={translateConfirm('discardTitle')}
            tone={ConfirmDialogTone.ERROR}
            onClose={handleDiscardDialogClose}
            onConfirm={handleDiscardDialogClose}
          >
            <p>{translateConfirm('discardConsequence')}</p>
            {hasUnsavedChanges ? (
              <p>{translateConfirm('discardUnsaved')}</p>
            ) : null}
          </ConfirmDialog>
        </>
      ) : null}
      {canUnpublish ? (
        <>
          <PublicationActionForm
            id={unpublishFormId}
            type="button"
            action={formActions[PublicationAction.UNPUBLISH]}
            record={record}
            variant={ButtonVariant.TEXT}
            className={UNPUBLISH_BUTTON_CLASS}
            disabled={isOtherActionPending(PublicationAction.UNPUBLISH)}
            isPending={pendingAction === PublicationAction.UNPUBLISH}
            isUnavailable={isBlocked}
            aria-describedby={describedBy}
            onClick={handleUnpublishClick}
          >
            <AdminIcon name={AdminIconName.EYE_OFF} size={IconSize.SIZE_18} />
            {translate('actions.unpublish')}
          </PublicationActionForm>
          <UnpublishDialog
            entityLabel={entityLabel}
            formId={unpublishFormId}
            hasSavedChanges={hasSavedChanges}
            hasUnsavedChanges={hasUnsavedChanges}
            isOpen={isUnpublishDialogOpen}
            lastPublishedWarning={unpublishWarning}
            onClose={handleUnpublishDialogClose}
          />
        </>
      ) : null}
    </div>
  );
}

export { PublicationSecondaryActions };
