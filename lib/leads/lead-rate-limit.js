import 'server-only';

import { db } from '@/lib/db';
import {
  deleteExpiredAttemptWindows,
  reserveAttempt,
} from '@/lib/helpers/attempt-window';
import { getClientIp } from '@/lib/helpers/client-ip';
import { toLookupKey } from '@/lib/helpers/lookup-key';
import { LogEvent } from '@/lib/logging/log-event';
import { logger } from '@/lib/logging/logger';
import {
  LEAD_ADDRESS_ATTEMPT_LIMIT,
  LEAD_ATTEMPT_WINDOW_MINUTES,
} from '@/lib/validation/leads/lead-attempt-policy';

const ADDRESS_KEY_PREFIX = 'lead-address:';

const log = logger.child({ module: 'lead-rate-limit' });

const reserveLeadAttempt = async () => {
  const address = await getClientIp();
  const count = await reserveAttempt(
    toLookupKey(`${ADDRESS_KEY_PREFIX}${address}`),
    LEAD_ATTEMPT_WINDOW_MINUTES
  );

  return count <= LEAD_ADDRESS_ATTEMPT_LIMIT;
};

const sweepExpiredLeadAttempts = async () => {
  try {
    await deleteExpiredAttemptWindows(db, new Date());
  } catch (err) {
    log.warn(
      { event: LogEvent.ATTEMPT_SWEEP_FAILED, err },
      'expired attempt windows not removed'
    );
  }
};

export { reserveLeadAttempt, sweepExpiredLeadAttempts };
