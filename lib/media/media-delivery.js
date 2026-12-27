import 'server-only';

import { getCloudNameOrNull } from '@/lib/cloudinary/cloud-name';
import { toImageLoader } from '@/lib/cloudinary/image-loader';
import { LogEvent } from '@/lib/logging/log-event';
import { logger } from '@/lib/logging/logger';
import { createMissingConfigWarning } from '@/lib/logging/missing-config-warning';

const log = logger.child({ module: 'media-delivery' });
const missingCloudNameWarning = createMissingConfigWarning(
  log,
  LogEvent.MEDIA_CLOUD_NAME_MISSING,
  'media is not configured'
);

const getMediaConfig = () => {
  const cloudName = getCloudNameOrNull();

  if (!cloudName) {
    missingCloudNameWarning.report();
  }

  return { cloudName };
};

const getMediaUrl = (image, width) => {
  const { cloudName } = getMediaConfig();

  return cloudName
    ? toImageLoader(cloudName)({ src: image.publicId, width })
    : null;
};

export { getMediaConfig, getMediaUrl };
