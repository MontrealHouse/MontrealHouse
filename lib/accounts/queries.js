import 'server-only';

import { requireAdmin } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';
import { db, Prisma } from '@/lib/db';

const ACCOUNT_SELECT = {
  id: true,
  email: true,
  role: true,
  isActive: true,
  lastLoginAt: true,
  createdAt: true,
};

const listAccounts = async () => {
  await requireAdmin(Permission.MANAGE_ACCOUNTS);

  return db.adminUser.findMany({
    select: ACCOUNT_SELECT,
    orderBy: { createdAt: Prisma.SortOrder.asc },
  });
};

const getAccount = async (id, client = db) => {
  await requireAdmin(Permission.MANAGE_ACCOUNTS);

  return client.adminUser.findUnique({
    where: { id },
    select: ACCOUNT_SELECT,
  });
};

export { ACCOUNT_SELECT, getAccount, listAccounts };
