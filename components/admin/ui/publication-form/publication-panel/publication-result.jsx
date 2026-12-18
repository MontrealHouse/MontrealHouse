import { useTranslations } from 'next-intl';

import { PublicationAction } from '@/components/admin/ui/publication-form/publication-action';
import { SaveConflict } from '@/components/admin/ui/save-conflict';
import { AdminMessages } from '@/lib/admin/messages';
import { ErrorCode } from '@/lib/errors/error-code';

const RESULT_CLASS =
  'bg-blush px-layout-16 py-layout-12 text-functional text-foreground';
const HIDDEN_RESULT_CLASS = 'sr-only';

const ResultKey = {
  SAVED: 'saved',
  NO_CHANGES: 'noChanges',
  PUBLISHED: 'published',
  CHANGES_PUBLISHED: 'changesPublished',
  CHANGES_DISCARDED: 'changesDiscarded',
  UNPUBLISHED: 'unpublished',
};

const ACTION_RESULT_KEYS = {
  [PublicationAction.PUBLISH]: ResultKey.PUBLISHED,
  [PublicationAction.PUBLISH_CHANGES]: ResultKey.CHANGES_PUBLISHED,
  [PublicationAction.DISCARD_CHANGES]: ResultKey.CHANGES_DISCARDED,
  [PublicationAction.UNPUBLISH]: ResultKey.UNPUBLISHED,
};

const toResultKey = ({ action, state }) => {
  if (!state.ok) {
    return null;
  }
  if (action !== PublicationAction.SAVE) {
    return ACTION_RESULT_KEYS[action];
  }

  return state.data?.hasChanges ? ResultKey.SAVED : ResultKey.NO_CHANGES;
};

function PublicationResult({
  currentHref,
  hasUnsavedChanges = false,
  id,
  result,
}) {
  const translate = useTranslations(AdminMessages.PUBLICATION.namespace);

  if (result?.state.code === ErrorCode.CONFLICT) {
    return (
      <div id={id}>
        <SaveConflict
          currentHref={currentHref}
          hasUnsavedChanges={hasUnsavedChanges}
        />
      </div>
    );
  }

  const resultKey = result && !hasUnsavedChanges ? toResultKey(result) : null;

  const resultClass = resultKey ? RESULT_CLASS : HIDDEN_RESULT_CLASS;

  return (
    <p id={id} role="status" className={resultClass}>
      {resultKey ? translate(`result.${resultKey}`) : null}
    </p>
  );
}

export { PublicationResult };
