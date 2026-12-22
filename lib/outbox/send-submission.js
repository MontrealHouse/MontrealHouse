import 'server-only';

import { logger } from '@/lib/logging/logger';
import { mailDestination } from '@/lib/outbox/deliver-by-mail';
import { crmDestination } from '@/lib/outbox/deliver-to-crm';
import { DeliveryOutcome } from '@/lib/outbox/delivery-attempt';

const FIRST_ATTEMPT = 0;

const DESTINATIONS = [crmDestination, mailDestination];

const log = logger.child({ module: 'send-submission' });

const sendToDestination = async (destination, { leadId, expectedAttempts }) => {
  try {
    return await destination.deliver({ leadId, expectedAttempts });
  } catch (err) {
    log.error(
      { event: destination.crashLogEntry.event, leadId, err },
      destination.crashLogEntry.message
    );

    return DeliveryOutcome.FAILED;
  }
};

const sendSubmission = ({ leadId }) =>
  Promise.all(
    DESTINATIONS.map(destination =>
      sendToDestination(destination, {
        leadId,
        expectedAttempts: FIRST_ATTEMPT,
      })
    )
  );

export { DESTINATIONS, sendSubmission, sendToDestination };
