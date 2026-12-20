'use server';

import { after } from 'next/server';

import { db } from '@/lib/db';
import { ErrorCode } from '@/lib/errors/error-code';
import { createFailure, createSuccess } from '@/lib/errors/result';
import { getEnabledLocale } from '@/lib/i18n/locales';
import { isHoneypotFilled } from '@/lib/leads/honeypot';
import {
  reserveLeadAttempt,
  sweepExpiredLeadAttempts,
} from '@/lib/leads/lead-rate-limit';
import { readTrackingFields } from '@/lib/leads/lead-tracking';
import { LogEvent } from '@/lib/logging/log-event';
import { logger } from '@/lib/logging/logger';
import { sendSubmission } from '@/lib/outbox/send-submission';
import { withFormAction } from '@/lib/server/with-form-action';
import { LeadField } from '@/lib/validation/leads/lead-field';
import { leadFormSchema } from '@/lib/validation/leads/lead-form-schema';

const ACTION_NAME = 'submit-lead-action';

const log = logger.child({ module: ACTION_NAME });

const toLeadData = (values, tracking, locale) => ({
  firstName: values[LeadField.FIRST_NAME],
  lastName: values[LeadField.LAST_NAME],
  phone: values[LeadField.PHONE],
  callTime: values[LeadField.CALL_TIME],
  purpose: values[LeadField.PURPOSE],
  interest: values[LeadField.INTEREST],
  entry: values[LeadField.ENTRY],
  locale,
  ...tracking,
});

const storeLead = async (values, locale) => {
  const canSubmit = await reserveLeadAttempt();

  if (!canSubmit) {
    log.warn({ event: LogEvent.LEAD_RATE_LIMITED }, 'lead refused');

    return createFailure(ErrorCode.RATE_LIMITED);
  }

  const tracking = await readTrackingFields(values);

  const { id } = await db.lead.create({
    data: toLeadData(values, tracking, locale),
    select: { id: true },
  });
  after(() => sendSubmission({ leadId: id, expectedAttempts: 0 }));
  after(sweepExpiredLeadAttempts);

  return createSuccess({
    entry: values[LeadField.ENTRY],
    interest: values[LeadField.INTEREST],
    purpose: values[LeadField.PURPOSE],
  });
};

const readLocale = formData =>
  formData instanceof FormData ? formData.get(LeadField.LOCALE) : null;

const submitLeadAction = async (previousState, formData) => {
  const locale = readLocale(formData);

  if (!getEnabledLocale(locale)) {
    log.warn(
      { event: LogEvent.ACTION_REFUSED, code: ErrorCode.NOT_FOUND },
      'unknown locale'
    );

    return createFailure(ErrorCode.NOT_FOUND);
  }

  if (isHoneypotFilled(formData)) {
    log.info({ event: LogEvent.FORM_TRAPPED }, 'honeypot field filled');

    return createSuccess();
  }

  const runAction = withFormAction(
    ACTION_NAME,
    { schema: leadFormSchema },
    values => storeLead(values, locale)
  );

  return runAction(previousState, formData);
};

export { submitLeadAction };
