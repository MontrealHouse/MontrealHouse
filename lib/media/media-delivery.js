import 'server-only';

import { getCloudNameOrNull } from '@/lib/cloudinary/cloud-name';
import { toImageLoader } from '@/lib/cloudinary/image-loader';
import { LogEvent } from '@/lib/logging/log-event';
import { logger } from '@/lib/logging/logger';

const log = logger.child({ module: 'media-delivery' });
const missingCloudNameWarning = { isLogged: false };

const getMediaConfig = () => {
  const cloudName = getCloudNameOrNull();

  if (!cloudName && !missingCloudNameWarning.isLogged) {
    missingCloudNameWarning.isLogged = true;
    log.warn(
      { event: LogEvent.MEDIA_CLOUD_NAME_MISSING },
      'media is not configured'
    );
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
