'use server';

import { randomUUID } from 'node:crypto';

import { redirect } from 'next/navigation';

import { audit } from '@/lib/admin/audit';
import { AuditEntity } from '@/lib/admin/audit-entity';
import { getSafeNextPath } from '@/lib/auth/next-path';
import { hash, verify } from '@/lib/auth/password';
import {
  releaseLoginAttempt,
  reserveLoginAttempt,
} from '@/lib/auth/rate-limit';
import {
  createSession,
  deleteExpiredSessions,
  setSessionCookie,
} from '@/lib/auth/session';
import { db } from '@/lib/db';
import { ErrorCode } from '@/lib/errors/error-code';
import { createFailure } from '@/lib/errors/result';
import { deleteExpiredAttemptWindows } from '@/lib/helpers/attempt-window';
import { LogEvent } from '@/lib/logging/log-event';
import { logger } from '@/lib/logging/logger';
import { withFormAction } from '@/lib/server/with-form-action';
import { LoginField } from '@/lib/validation/auth/login-field';
import { loginFormSchema } from '@/lib/validation/auth/login-form-schema';
import { AuditAction } from '@/prisma/generated/enums';

const ACTION_NAME = 'login-action';

const log = logger.child({ module: ACTION_NAME });
const throwawayHash = hash(randomUUID());

const findAccount = email =>
  db.adminUser.findUnique({
    where: { email },
    select: { id: true, passwordHash: true, isActive: true },
  });

const verifyCredentials = async (account, password) => {
  const storedHash = account?.passwordHash ?? (await throwawayHash);
  const isPasswordCorrect = await verify(password, storedHash);

  return account !== null && account.isActive && isPasswordCorrect;
};

const startSession = async (account, email) => {
  const now = new Date();
  const token = await db.$transaction(async transaction => {
    const { count } = await transaction.adminUser.updateMany({
      where: {
        id: account.id,
        passwordHash: account.passwordHash,
        isActive: true,
      },
      data: { lastLoginAt: now },
    });

    if (count === 0) {
      return null;
    }

    const session = await createSession(transaction, account.id);

    await releaseLoginAttempt(transaction, email);
    await deleteExpiredSessions(transaction, now);
    await deleteExpiredAttemptWindows(transaction, now);
    await audit(transaction, {
      userId: account.id,
      entity: AuditEntity.SESSION,
      entityId: session.id,
      action: AuditAction.CREATE,
    });

    return session.token;
  });

  if (!token) {
    return false;
  }

  await setSessionCookie(token);

  return true;
};

const login = async ({ email, password, next }) => {
  const { attemptKey, canAttempt } = await reserveLoginAttempt(email);

  if (!canAttempt) {
    log.warn(
      { event: LogEvent.LOGIN_RATE_LIMITED, attemptKey },
      'login refused'
    );

    return createFailure(ErrorCode.RATE_LIMITED);
  }

  const account = await findAccount(email);
  const isSignedIn =
    (await verifyCredentials(account, password)) &&
    (await startSession(account, email));

  if (!isSignedIn) {
    log.info({ event: LogEvent.LOGIN_FAILED, attemptKey }, 'login failed');

    return createFailure(ErrorCode.INVALID_CREDENTIALS);
  }

  redirect(getSafeNextPath(next));
};

const loginAction = withFormAction(
  ACTION_NAME,
  { schema: loginFormSchema, hideFields: [LoginField.PASSWORD] },
  login
);

export { loginAction };
