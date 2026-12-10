'use server';

import { revalidatePath } from 'next/cache';

import { ACCOUNT_SELECT, getAccount } from '@/lib/accounts/queries';
import { audit } from '@/lib/admin/audit';
import { AuditEntity } from '@/lib/admin/audit-entity';
import { ADMIN_ACCOUNTS_PATH, getAdminAccountPath } from '@/lib/admin/routes';
import { requireAdmin } from '@/lib/auth/guard';
import { hash } from '@/lib/auth/password';
import { Permission } from '@/lib/auth/permissions';
import { db } from '@/lib/db';
import { AuthError } from '@/lib/errors/auth-error';
import { ErrorCode } from '@/lib/errors/error-code';
import { createFailure, createSuccess } from '@/lib/errors/result';
import { withFormAction } from '@/lib/server/with-form-action';
import { AccountField } from '@/lib/validation/accounts/account-field';
import { accountUpdateSchema } from '@/lib/validation/accounts/account-form-schema';
import { AdminRole, AuditAction } from '@/prisma/generated/enums';

const ACTION_NAME = 'update-account-action';

const NO_CHANGE = {};

const toUpdateDiff = (current, { isActive, passwordHash }) => ({
  ...(isActive === current.isActive
    ? NO_CHANGE
    : { isActive: [current.isActive, isActive] }),
  ...(passwordHash ? { password: true } : NO_CHANGE),
});

const toUpdateData = ({ isActive, passwordHash }) =>
  passwordHash ? { isActive, passwordHash } : { isActive };

const shouldEndSessions = ({ isActive, passwordHash }) =>
  !isActive || Boolean(passwordHash);

const applyUpdate = (id, change, userId) =>
  db.$transaction(async transaction => {
    const current = await getAccount(id, transaction);

    if (!current) {
      return createFailure(ErrorCode.NOT_FOUND);
    }

    if (current.role === AdminRole.SUPERADMIN) {
      throw AuthError.forbidden();
    }

    if (current.isActive !== change.isActiveOnLoad) {
      return createFailure(ErrorCode.CONFLICT);
    }

    const diff = toUpdateDiff(current, change);

    if (Object.keys(diff).length === 0) {
      return createSuccess({ record: current, hasChanges: false });
    }

    const record = await transaction.adminUser.update({
      where: { id },
      data: toUpdateData(change),
      select: ACCOUNT_SELECT,
    });

    if (shouldEndSessions(change)) {
      await transaction.session.deleteMany({ where: { userId: id } });
    }

    await audit(transaction, {
      userId,
      entity: AuditEntity.ADMIN_USER,
      entityId: id,
      action: AuditAction.UPDATE,
      diff,
    });

    return createSuccess({ record, hasChanges: true });
  });

const updateAccount = async (
  { id, isActive, isActiveOnLoad, password },
  session
) => {
  const passwordHash = password ? await hash(password) : null;
  const result = await applyUpdate(
    id,
    { isActive, isActiveOnLoad, passwordHash },
    session.userId
  );

  if (result.ok && result.data.hasChanges) {
    revalidatePath(ADMIN_ACCOUNTS_PATH);
    revalidatePath(getAdminAccountPath(id));
  }

  return result;
};

const updateAccountAction = withFormAction(
  ACTION_NAME,
  {
    schema: accountUpdateSchema,
    authorize: () => requireAdmin(Permission.MANAGE_ACCOUNTS),
    hideFields: [AccountField.PASSWORD],
  },
  updateAccount
);

export { updateAccountAction };
