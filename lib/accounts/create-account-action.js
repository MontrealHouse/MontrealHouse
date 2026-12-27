'use server';

import { revalidatePath } from 'next/cache';
import { redirect, RedirectType } from 'next/navigation';

import { audit } from '@/lib/admin/audit';
import { AuditEntity } from '@/lib/admin/audit-entity';
import { ADMIN_ACCOUNTS_PATH, getAdminAccountPath } from '@/lib/admin/routes';
import { requireAdmin } from '@/lib/auth/guard';
import { hash } from '@/lib/auth/password';
import { Permission } from '@/lib/auth/permissions';
import { db } from '@/lib/db';
import { createFieldFailure } from '@/lib/errors/result';
import { isUniqueViolation } from '@/lib/errors/unique-violation';
import { withFormAction } from '@/lib/server/with-form-action';
import { AccountErrorKey } from '@/lib/validation/accounts/account-error-key';
import { AccountField } from '@/lib/validation/accounts/account-field';
import { accountCreateSchema } from '@/lib/validation/accounts/account-form-schema';
import { AdminRole, AuditAction } from '@/prisma/generated/enums';

const ACTION_NAME = 'create-account-action';
const insertAccount = (data, userId) =>
  db.$transaction(async transaction => {
    const account = await transaction.adminUser.create({
      data,
      select: { id: true },
    });

    await audit(transaction, {
      userId,
      entity: AuditEntity.ADMIN_USER,
      entityId: account.id,
      action: AuditAction.CREATE,
      diff: { email: data.email, role: data.role },
    });

    return account;
  });

const insertUnlessEmailTaken = async (data, userId) => {
  try {
    return await insertAccount(data, userId);
  } catch (err) {
    if (isUniqueViolation(err)) {
      return null;
    }

    throw err;
  }
};

const createAccount = async ({ email, password, isActive }, session) => {
  const data = {
    email,
    isActive,
    role: AdminRole.MARKETING,
    passwordHash: await hash(password),
  };
  const account = await insertUnlessEmailTaken(data, session.userId);

  if (!account) {
    return createFieldFailure(AccountField.EMAIL, AccountErrorKey.EMAIL_TAKEN);
  }

  revalidatePath(ADMIN_ACCOUNTS_PATH);
  redirect(getAdminAccountPath(account.id), RedirectType.replace);
};

const createAccountAction = withFormAction(
  ACTION_NAME,
  {
    schema: accountCreateSchema,
    authorize: () => requireAdmin(Permission.MANAGE_ACCOUNTS),
    hideFields: [AccountField.PASSWORD],
  },
  createAccount
);

export { createAccountAction };
