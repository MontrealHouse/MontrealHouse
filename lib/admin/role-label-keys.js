import { AdminRole } from '@/prisma/generated/enums';

const ROLE_LABEL_KEYS = {
  [AdminRole.SUPERADMIN]: 'roles.superadmin',
  [AdminRole.MARKETING]: 'roles.marketing',
};

export { ROLE_LABEL_KEYS };
