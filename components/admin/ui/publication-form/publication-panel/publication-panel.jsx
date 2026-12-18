import { useTranslations } from 'next-intl';
import { useId } from 'react';

import { OUTLINE_ACTION_CLASS } from '@/components/admin/ui/action-classes';
import { PublicationAction } from '@/components/admin/ui/publication-form/publication-action';
import { PublicationActionForm } from '@/components/admin/ui/publication-form/publication-panel/publication-action-form';
import { getPublicationBlocker } from '@/components/admin/ui/publication-form/publication-panel/publication-blocker';
import { PublicationDates } from '@/components/admin/ui/publication-form/publication-panel/publication-dates';
import { PublicationNote } from '@/components/admin/ui/publication-form/publication-panel/publication-note';
import { PublicationResult } from '@/components/admin/ui/publication-form/publication-panel/publication-result';
import { PublicationSecondaryActions } from '@/components/admin/ui/publication-form/publication-panel/publication-secondary-actions';
import {
  getPublicationState,
  PublicationState,
} from '@/components/admin/ui/publication-form/publication-panel/publication-state';
import { StatusBadge } from '@/components/admin/ui/status-badge';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { AdminMessages } from '@/lib/admin/messages';

const findPublishDescriptionId = (
  { blocker, hasNothingToPublish, isConflict },
  { hintId, noteId, resultId }
) => {
  if (isConflict) {
    return resultId;
  }
  if (blocker !== null) {
    return noteId;
  }

  return hasNothingToPublish ? hintId : undefined;
};

function PublicationPanel({
  children,
  currentHref,
  entityLabel = null,
  formActions,
  hasUnsavedChanges = false,
  isConflict = false,
  isIncomplete = false,
  hasIncompleteType = false,
  isUploading = false,
  lastPublishedWarning = null,
  noteId,
  pendingAction = null,
  record = null,
  result = null,
  resultId,
  titleRef = null,
}) {
  const translate = useTranslations(AdminMessages.PUBLICATION.namespace);
  const titleId = useId();
  const publishHintId = useId();
  const state = getPublicationState(record);
  const hasPublishButton = state !== PublicationState.NEW;
  const hasNothingToPublish = state === PublicationState.PUBLISHED;
  const blocker = getPublicationBlocker({
    hasUnsavedChanges,
    isIncomplete: isIncomplete && !hasNothingToPublish,
    hasIncompleteType: hasIncompleteType && !hasNothingToPublish,
    isUploading,
  });
  const isPublishBlocked =
    isConflict || blocker !== null || hasNothingToPublish;
  const publishDescribedBy = findPublishDescriptionId(
    { blocker, hasNothingToPublish, isConflict },
    { hintId: publishHintId, noteId, resultId }
  );
  const publishAction =
    state === PublicationState.DRAFT
      ? PublicationAction.PUBLISH
      : PublicationAction.PUBLISH_CHANGES;
  const isPublishPending = pendingAction === publishAction;
  const isPublishDisabled = pendingAction !== null && !isPublishPending;
  const isSecondaryBlocked = isConflict || isUploading;
  const secondaryDescribedBy = isConflict ? resultId : noteId;

  return (
    <aside
      aria-labelledby={titleId}
      className="flex w-full flex-col gap-layout-24 border border-line p-layout-24 lg:w-80 lg:shrink-0"
    >
      <div className="flex items-center justify-between gap-layout-12">
        <h2
          ref={titleRef}
          id={titleId}
          tabIndex={-1}
          className="text-panel-title text-foreground"
        >
          {translate('title')}
        </h2>
        {record ? <StatusBadge status={record.status} /> : null}
      </div>
      {record ? (
        <PublicationResult
          id={resultId}
          currentHref={currentHref}
          hasUnsavedChanges={hasUnsavedChanges}
          result={result}
        />
      ) : null}
      {isConflict ? null : (
        <PublicationNote id={noteId} blocker={blocker} state={state} />
      )}
      <div className="flex flex-col gap-layout-12">
        {children}
        {hasPublishButton ? (
          <PublicationActionForm
            action={formActions[publishAction]}
            record={record}
            variant={ButtonVariant.OUTLINE}
            className={OUTLINE_ACTION_CLASS}
            disabled={isPublishDisabled}
            isPending={isPublishPending}
            isUnavailable={isPublishBlocked}
            aria-describedby={publishDescribedBy}
          >
            {translate(`actions.${publishAction}`)}
          </PublicationActionForm>
        ) : null}
        {hasNothingToPublish ? (
          <span id={publishHintId} className="sr-only">
            {translate('nothingToPublishHint')}
          </span>
        ) : null}
      </div>
      {record ? <PublicationDates record={record} state={state} /> : null}
      {record ? (
        <PublicationSecondaryActions
          blockedDescribedBy={secondaryDescribedBy}
          entityLabel={entityLabel}
          formActions={formActions}
          hasUnsavedChanges={hasUnsavedChanges}
          isBlocked={isSecondaryBlocked}
          lastPublishedWarning={lastPublishedWarning}
          pendingAction={pendingAction}
          record={record}
          state={state}
        />
      ) : null}
    </aside>
  );
}

export { PublicationPanel };
