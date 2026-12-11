const requireEntry = (entries, key, kind) => {
  if (!Object.hasOwn(entries, key)) {
    throw new Error(`Unknown ${kind}: ${key}`);
  }

  return entries[key];
};

export { requireEntry };
