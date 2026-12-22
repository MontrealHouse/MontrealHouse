import 'server-only';

import { LogEvent } from '@/lib/logging/log-event';
import { logger } from '@/lib/logging/logger';
import { deliverToCrm } from '@/lib/outbox/deliver-to-crm';
import { DeliveryOutcome } from '@/lib/outbox/delivery-attempt';

const log = logger.child({ module: 'send-submission' });

const sendSubmission = async ({ leadId, expectedAttempts }) => {
  try {
    return await deliverToCrm({ leadId, expectedAttempts });
  } catch (err) {
    log.error(
      { event: LogEvent.CRM_DELIVERY_CRASHED, leadId, err },
      'CRM delivery crashed'
    );

    return DeliveryOutcome.FAILED;
  }
};

export { sendSubmission };
