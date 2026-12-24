import 'server-only';

import { getCloudName } from '@/lib/cloudinary/cloud-name';
import { requireEnv } from '@/lib/env';

const getApiCredentials = () => ({
  cloudName: getCloudName(),
  apiKey: requireEnv('CLOUDINARY_API_KEY'),
  apiSecret: requireEnv('CLOUDINARY_API_SECRET'),
});

const getSdkCredentials = () => {
  const { cloudName, apiKey, apiSecret } = getApiCredentials();

  return { cloud_name: cloudName, api_key: apiKey, api_secret: apiSecret };
};

export { getApiCredentials, getSdkCredentials };
