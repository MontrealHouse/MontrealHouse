import 'server-only';

import { getCloudName } from '@/lib/cloudinary/cloud-name';
import { requireEnv } from '@/lib/env';

const getApiCredentials = () => ({
  cloudName: getCloudName(),
  apiKey: requireEnv('CLOUDINARY_API_KEY'),
  apiSecret: requireEnv('CLOUDINARY_API_SECRET'),
});

export { getApiCredentials };
