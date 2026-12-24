import { MILLISECONDS_PER_SECOND } from '@/lib/helpers/time-units';

const DEADLINE_MESSAGE = 'deadline exceeded';

const withDeadline = (promise, seconds) => {
  let timer;
  const deadline = new Promise((resolve, reject) => {
    timer = setTimeout(
      () => reject(new Error(DEADLINE_MESSAGE)),
      seconds * MILLISECONDS_PER_SECOND
    );
  });

  return Promise.race([promise, deadline]).finally(() => clearTimeout(timer));
};

export { withDeadline };
