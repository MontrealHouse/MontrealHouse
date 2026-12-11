import 'server-only';

import { requireEnv } from '@/lib/env';

const CLOUD_NAME_VARIABLE = 'CLOUDINARY_CLOUD_NAME';

const getCloudName = () => requireEnv(CLOUD_NAME_VARIABLE);

const getCloudNameOrNull = () => process.env[CLOUD_NAME_VARIABLE] || null;

export { getCloudName, getCloudNameOrNull };
