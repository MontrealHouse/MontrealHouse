import 'server-only';

import { db } from '@/lib/db';

const ACCOUNT_SELECT = {
  id: true,
  email: true,
  role: true,
  isActive: true,
  lastLoginAt: true,
  createdAt: true,
};

const listAccounts = () =>
  db.adminUser.findMany({
    select: ACCOUNT_SELECT,
    orderBy: { createdAt: 'asc' },
  });

const getAccount = (id, client = db) =>
  client.adminUser.findUnique({ where: { id }, select: ACCOUNT_SELECT });

export { ACCOUNT_SELECT, getAccount, listAccounts };
