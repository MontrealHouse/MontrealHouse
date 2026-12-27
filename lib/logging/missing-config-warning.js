const createMissingConfigWarning = (log, event, message) => {
  let isReported = false;

  const report = (fields = {}) => {
    if (isReported) {
      return;
    }

    isReported = true;
    log.warn({ event, ...fields }, message);
  };

  const reset = () => {
    isReported = false;
  };

  return { report, reset };
};

export { createMissingConfigWarning };
