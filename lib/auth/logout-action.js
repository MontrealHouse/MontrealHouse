'use server';

import { redirect } from 'next/navigation';

import { ADMIN_LOGIN_PATH } from '@/lib/admin/routes';
import { destroySession } from '@/lib/auth/session';
import { LogEvent } from '@/lib/logging/log-event';
import { logger } from '@/lib/logging/logger';
import { withAction } from '@/lib/server/with-action';

const ACTION_NAME = 'logout-action';

const log = logger.child({ module: ACTION_NAME });

const logout = async () => {
  try {
    await destroySession();
  } catch (err) {
    log.error({ event: LogEvent.LOGOUT_FAILED, err }, 'sign-out failed');
  }

  redirect(ADMIN_LOGIN_PATH);
};

const logoutAction = withAction(ACTION_NAME, logout);

export { logoutAction };
