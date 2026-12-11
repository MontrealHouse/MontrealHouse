import 'server-only';

import { getCloudNameOrNull } from '@/lib/cloudinary/cloud-name';
import { LogEvent } from '@/lib/logging/log-event';
import { logger } from '@/lib/logging/logger';

const log = logger.child({ module: 'media-delivery' });

const getMediaConfig = () => {
  const cloudName = getCloudNameOrNull();

  if (!cloudName) {
    log.warn(
      { event: LogEvent.MEDIA_CLOUD_NAME_MISSING },
      'media is not configured'
    );
  }

  return { cloudName };
};

export { getMediaConfig };
