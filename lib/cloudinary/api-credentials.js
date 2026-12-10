import 'server-only';

import { getCloudName } from '@/lib/cloudinary/cloud-name';
import { requireEnv } from '@/lib/env';

const getApiCredentials = () => ({
  cloud_name: getCloudName(),
  api_key: requireEnv('CLOUDINARY_API_KEY'),
  api_secret: requireEnv('CLOUDINARY_API_SECRET'),
});

export { getApiCredentials };
