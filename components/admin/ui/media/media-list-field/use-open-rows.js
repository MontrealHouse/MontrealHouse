import { useState } from 'react';

const UNTRACKED = null;

const areSameKeys = (previous, next) =>
  previous.length === next.length &&
  previous.every((key, index) => key === next[index]);

const isEveryKeyIn = (keys, known) => keys.every(key => known.has(key));

const setAll = (current, keys, isOpen) => {
  const next = new Map(current);

  for (const key of keys) {
    next.set(key, isOpen);
  }

  return next;
};

const toSyncedState = (current, previousKeys, nextKeys) => {
  const known = new Set(current.keys());

  if (previousKeys === UNTRACKED) {
    return new Map(nextKeys.map(key => [key, false]));
  }

  if (isEveryKeyIn(nextKeys, known)) {
    return new Map(nextKeys.map(key => [key, current.get(key)]));
  }

  if (isEveryKeyIn(previousKeys, new Set(nextKeys))) {
    return new Map(nextKeys.map(key => [key, current.get(key) ?? true]));
  }

  const isResetInPlace =
    previousKeys.length === nextKeys.length &&
    !nextKeys.some(key => known.has(key));

  return new Map(
    nextKeys.map((key, index) => [
      key,
      isResetInPlace ? current.get(previousKeys[index]) : false,
    ])
  );
};

function useOpenRows(keys) {
  const [openByKey, setOpenByKey] = useState(() => new Map());
  const [trackedKeys, setTrackedKeys] = useState(UNTRACKED);

  if (trackedKeys === UNTRACKED || !areSameKeys(trackedKeys, keys)) {
    setTrackedKeys(keys);
    setOpenByKey(toSyncedState(openByKey, trackedKeys, keys));
  }

  const toggle = key => {
    setOpenByKey(current => new Map(current).set(key, !current.get(key)));
  };

  const open = openKeys => {
    setOpenByKey(current => setAll(current, openKeys, true));
  };

  const closeAll = () => {
    setOpenByKey(current => setAll(current, current.keys(), false));
  };

  const isOpen = key => openByKey.get(key) ?? false;
  const hasOpen = [...openByKey.values()].some(Boolean);

  return { closeAll, hasOpen, isOpen, open, toggle };
}

export { useOpenRows };
