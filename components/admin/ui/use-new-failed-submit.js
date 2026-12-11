import { useState } from 'react';

function useNewFailedSubmit(failedSubmit, onNewFailedSubmit) {
  const [handledAttempt, setHandledAttempt] = useState(failedSubmit.attempt);

  if (failedSubmit.attempt !== handledAttempt) {
    setHandledAttempt(failedSubmit.attempt);
    onNewFailedSubmit(failedSubmit.errors ?? {});
  }
}

export { useNewFailedSubmit };
