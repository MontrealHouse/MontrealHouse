import 'server-only';

import { randomBytes } from 'node:crypto';

import { cookies } from 'next/headers';
import { cache } from 'react';

import { audit } from '@/lib/admin/audit';
import { AuditEntity } from '@/lib/admin/audit-entity';
import { ADMIN_ROOT } from '@/lib/admin/routes';
import { SESSION_COOKIE_NAME } from '@/lib/auth/session-cookie';
import { db } from '@/lib/db';
import { isProduction } from '@/lib/env';
import { toLookupKey } from '@/lib/helpers/lookup-key';
import {
  MILLISECONDS_PER_SECOND,
  MINUTES_PER_HOUR,
  SECONDS_PER_MINUTE,
} from '@/lib/helpers/time-units';
import { AuditAction } from '@/prisma/generated/enums';

const TOKEN_BYTES = 32;
const TOKEN_ENCODING = 'base64url';
const SESSION_COOKIE_SAME_SITE = 'lax';
const SESSION_LIFETIME_HOURS = 24;
const SESSION_LIFETIME_SECONDS =
  SESSION_LIFETIME_HOURS * MINUTES_PER_HOUR * SECONDS_PER_MINUTE;

const ADMIN_FIELDS = {
  id: true,
  email: true,
  role: true,
  isActive: true,
  lastLoginAt: true,
};

const toExpiry = () =>
  new Date(Date.now() + SESSION_LIFETIME_SECONDS * MILLISECONDS_PER_SECOND);

const readToken = async () => {
  const cookieStore = await cookies();

  return cookieStore.get(SESSION_COOKIE_NAME)?.value ?? null;
};

const createSession = async (transaction, userId) => {
  const token = randomBytes(TOKEN_BYTES).toString(TOKEN_ENCODING);
  const sessionId = toLookupKey(token);

  await transaction.session.create({
    data: { id: sessionId, userId, expiresAt: toExpiry() },
  });

  return { id: sessionId, token };
};

const deleteExpiredSessions = (transaction, now) =>
  transaction.session.deleteMany({ where: { expiresAt: { lte: now } } });

const setSessionCookie = async token => {
  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: isProduction,
    sameSite: SESSION_COOKIE_SAME_SITE,
    path: ADMIN_ROOT,
    maxAge: SESSION_LIFETIME_SECONDS,
  });
};

const getSession = cache(async () => {
  const token = await readToken();

  if (!token) {
    return null;
  }

  const session = await db.session.findUnique({
    where: { id: toLookupKey(token) },
    select: {
      id: true,
      userId: true,
      expiresAt: true,
      user: { select: ADMIN_FIELDS },
    },
  });

  if (!session || session.expiresAt <= new Date() || !session.user.isActive) {
    return null;
  }

  return session;
});

const clearSessionCookie = async () => {
  const cookieStore = await cookies();

  cookieStore.delete({ name: SESSION_COOKIE_NAME, path: ADMIN_ROOT });
};

const deleteSessionRow = (sessionId, userId) =>
  db.$transaction(async transaction => {
    const { count } = await transaction.session.deleteMany({
      where: { id: sessionId },
    });

    if (count > 0 && userId) {
      await audit(transaction, {
        userId,
        entity: AuditEntity.SESSION,
        entityId: sessionId,
        action: AuditAction.DELETE,
      });
    }
  });

const destroySession = async () => {
  const token = await readToken();

  try {
    if (token) {
      const session = await getSession();

      await deleteSessionRow(toLookupKey(token), session?.userId);
    }
  } finally {
    await clearSessionCookie();
  }
};

export {
  clearSessionCookie,
  createSession,
  deleteExpiredSessions,
  destroySession,
  getSession,
  setSessionCookie,
};
