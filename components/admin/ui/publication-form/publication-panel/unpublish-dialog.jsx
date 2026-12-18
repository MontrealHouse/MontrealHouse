import { useTranslations } from 'next-intl';

import { ConfirmDialog } from '@/components/admin/ui/confirm-dialog';
import { ConfirmDialogTone } from '@/components/admin/ui/confirm-dialog-tone';
import { AdminMessages } from '@/lib/admin/messages';
import { UnpublishField } from '@/lib/validation/unpublish-field';
import { VersionKeptOnUnpublish } from '@/lib/validation/version-kept-on-unpublish';

const renderStrong = chunks => <strong>{chunks}</strong>;

const toTitle = (
  { hasSavedChanges, hasUnsavedChanges, lastPublishedWarning },
  translateConfirm
) => {
  if (lastPublishedWarning) {
    return lastPublishedWarning.title;
  }
  if (hasSavedChanges) {
    return translateConfirm('unpublishChangedTitle');
  }

  return hasUnsavedChanges
    ? translateConfirm('unpublishUnsavedTitle')
    : translateConfirm('unpublishTitle');
};

const toChoices = translate => [
  {
    label: translate('actions.unpublishKeepSaved'),
    name: UnpublishField.KEPT_VERSION,
    value: VersionKeptOnUnpublish.SAVED_CHANGES,
  },
  {
    label: translate('actions.unpublishKeepPublished'),
    name: UnpublishField.KEPT_VERSION,
    value: VersionKeptOnUnpublish.PUBLISHED_VERSION,
  },
];

function UnpublishDialog({
  entityLabel,
  formId,
  hasSavedChanges,
  hasUnsavedChanges,
  isOpen,
  lastPublishedWarning = null,
  onClose,
}) {
  const translate = useTranslations(AdminMessages.PUBLICATION.namespace);
  const translateConfirm = useTranslations(AdminMessages.CONFIRM.namespace);
  const title = toTitle(
    { hasSavedChanges, hasUnsavedChanges, lastPublishedWarning },
    translateConfirm
  );
  const choices = hasSavedChanges ? toChoices(translate) : null;
  const hasOnlyUnsavedChanges = hasUnsavedChanges && !hasSavedChanges;

  return (
    <ConfirmDialog
      choices={choices}
      confirmLabel={translate('actions.unpublish')}
      entityLabel={entityLabel}
      formId={formId}
      isOpen={isOpen}
      title={title}
      tone={ConfirmDialogTone.WARNING}
      onClose={onClose}
      onConfirm={onClose}
    >
      {lastPublishedWarning ? <p>{lastPublishedWarning.text}</p> : null}
      {hasSavedChanges ? (
        <>
          <p>{translateConfirm('unpublishChangedText')}</p>
          <p>
            {translateConfirm.rich('keepSavedConsequence', {
              strong: renderStrong,
            })}
          </p>
          <p>
            {translateConfirm.rich('keepPublishedConsequence', {
              strong: renderStrong,
            })}
          </p>
          {hasUnsavedChanges ? (
            <p>{translateConfirm('discardUnsaved')}</p>
          ) : null}
        </>
      ) : (
        <p>{translateConfirm('unpublishConsequence')}</p>
      )}
      {hasOnlyUnsavedChanges ? (
        <p>{translateConfirm('unpublishUnsavedConsequence')}</p>
      ) : null}
    </ConfirmDialog>
  );
}

export { UnpublishDialog };
