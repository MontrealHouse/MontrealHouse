import { useActionState, useEffect, useRef, useState } from 'react';

import { PublicationAction } from '@/components/admin/ui/publication-form/publication-action';
import { ErrorCode } from '@/lib/errors/error-code';

const ACTIONS = Object.values(PublicationAction);
const MISSING_ACTION_ERROR =
  'The form has no server action for this publication step.';
const FIELD_RESETTING_ACTIONS = new Set([
  PublicationAction.PUBLISH,
  PublicationAction.PUBLISH_CHANGES,
  PublicationAction.DISCARD_CHANGES,
  PublicationAction.UNPUBLISH,
]);

const withoutInitialValue = ({ initialValue, ...submission }) => submission;

const toLastResult = (action, state) => {
  if (!state.submission) {
    return null;
  }

  const isSaveReply = action === PublicationAction.SAVE;
  const isResettingSuccess = state.ok && FIELD_RESETTING_ACTIONS.has(action);

  return isSaveReply || isResettingSuccess
    ? state.submission
    : withoutInitialValue(state.submission);
};

const toCurrentResult = (action, state) => ({
  action,
  state,
  lastResult: toLastResult(action, state),
});

const findInitialResult = states => {
  const action = ACTIONS.find(name => states[name] !== null);

  return action ? toCurrentResult(action, states[action]) : null;
};

const refuseMissingAction = () => {
  throw new Error(MISSING_ACTION_ERROR);
};

const toServerAction = (serverActions, name) =>
  serverActions[name] ?? refuseMissingAction;

const pickPassedActions = (formActions, serverActions) =>
  Object.fromEntries(
    Object.entries(formActions).filter(([name]) =>
      Object.hasOwn(serverActions, name)
    )
  );

function usePublicationActions(initialRecord, serverActions) {
  const [saveState, save, isSaving] = useActionState(
    toServerAction(serverActions, PublicationAction.SAVE),
    null
  );
  const [publishState, publish, isPublishing] = useActionState(
    toServerAction(serverActions, PublicationAction.PUBLISH),
    null
  );
  const [publishChangesState, publishChanges, isPublishingChanges] =
    useActionState(
      toServerAction(serverActions, PublicationAction.PUBLISH_CHANGES),
      null
    );
  const [discardChangesState, discardChanges, isDiscardingChanges] =
    useActionState(
      toServerAction(serverActions, PublicationAction.DISCARD_CHANGES),
      null
    );
  const [unpublishState, unpublish, isUnpublishing] = useActionState(
    toServerAction(serverActions, PublicationAction.UNPUBLISH),
    null
  );
  const states = {
    [PublicationAction.SAVE]: saveState,
    [PublicationAction.PUBLISH]: publishState,
    [PublicationAction.PUBLISH_CHANGES]: publishChangesState,
    [PublicationAction.DISCARD_CHANGES]: discardChangesState,
    [PublicationAction.UNPUBLISH]: unpublishState,
  };
  const pendingFlags = {
    [PublicationAction.SAVE]: isSaving,
    [PublicationAction.PUBLISH]: isPublishing,
    [PublicationAction.PUBLISH_CHANGES]: isPublishingChanges,
    [PublicationAction.DISCARD_CHANGES]: isDiscardingChanges,
    [PublicationAction.UNPUBLISH]: isUnpublishing,
  };
  const allFormActions = {
    [PublicationAction.SAVE]: save,
    [PublicationAction.PUBLISH]: publish,
    [PublicationAction.PUBLISH_CHANGES]: publishChanges,
    [PublicationAction.DISCARD_CHANGES]: discardChanges,
    [PublicationAction.UNPUBLISH]: unpublish,
  };
  const [record, setRecord] = useState(initialRecord);
  const [result, setResult] = useState(() => findInitialResult(states));
  const [handledStates, setHandledStates] = useState(states);
  const changedAction = ACTIONS.find(
    action => states[action] !== handledStates[action]
  );
  const pendingAction = ACTIONS.find(action => pendingFlags[action]) ?? null;
  const panelTitleRef = useRef(null);

  useEffect(() => {
    if (result?.state.ok && result.action !== PublicationAction.SAVE) {
      panelTitleRef.current?.focus();
    }
  }, [result]);

  if (changedAction) {
    const state = states[changedAction];

    setHandledStates({ ...handledStates, [changedAction]: state });
    setResult(toCurrentResult(changedAction, state));

    if (state.ok) {
      setRecord(state.data.record);
    }
  }

  return {
    record,
    result,
    isConflict: result?.state.code === ErrorCode.CONFLICT,
    pendingAction,
    panelTitleRef,
    formActions: pickPassedActions(allFormActions, serverActions),
  };
}

export { usePublicationActions };
