const LogEvent = {
  ACTION_CRASHED: 'action_crashed',
  ACTION_FAILED: 'action_failed',
  ACTION_REFUSED: 'action_refused',
  ATTEMPT_SWEEP_FAILED: 'attempt_sweep_failed',
  FORM_TRAPPED: 'form_trapped',
  LEAD_RATE_LIMITED: 'lead_rate_limited',
  LOGIN_FAILED: 'login_failed',
  LOGIN_RATE_LIMITED: 'login_rate_limited',
  LOGOUT_FAILED: 'logout_failed',
  MEDIA_CLOUD_NAME_MISSING: 'media_cloud_name_missing',
  NEWS_BODY_INVALID: 'news_body_invalid',
  PRISMA_ERROR: 'prisma_error',
  PRISMA_WARN: 'prisma_warn',
  REQUEST_ERROR: 'request_error',
  ROUTE_CRASHED: 'route_crashed',
  ROUTE_FAILED: 'route_failed',
  ROUTE_REFUSED: 'route_refused',
};

export { LogEvent };
