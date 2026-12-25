'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useActionState, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

import { HoneypotField } from '@/components/forms/lead-form/honeypot-field';
import { useLeadEntry } from '@/components/forms/lead-form/lead-entry-provider';
import { LEAD_FORM_DEFAULTS } from '@/components/forms/lead-form/lead-form-defaults';
import { LeadThankYouSign } from '@/components/forms/lead-form/lead-thank-you-sign';
import { LeadTrackingFields } from '@/components/forms/lead-form/lead-tracking-fields';
import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { CheckboxVariant } from '@/components/ui/checkbox/checkbox-variant';
import { FieldVariant } from '@/components/ui/field/field-variant';
import { CheckboxFormField } from '@/components/ui/form/checkbox-form-field';
import { ChipGroupFormField } from '@/components/ui/form/chip-group-form-field';
import { FormField } from '@/components/ui/form/form-field';
import { useAppForm } from '@/components/ui/form/use-app-form';
import { AnalyticsEvent } from '@/lib/analytics/events';
import { track } from '@/lib/analytics/track';
import { cn } from '@/lib/cn';
import { ErrorCode } from '@/lib/errors/error-code';
import { isFailure } from '@/lib/errors/result';
import { ERROR_MESSAGES_NAMESPACE } from '@/lib/i18n/error-messages';
import { Link } from '@/lib/i18n/navigation';
import { submitLeadAction } from '@/lib/leads/submit-lead-action';
import { LEGAL_ROUTES } from '@/lib/site/legal-routes';
import { ERROR_MESSAGE_VALUES } from '@/lib/validation/error-message-values';
import { LEAD_ATTEMPT_WINDOW_MINUTES } from '@/lib/validation/leads/lead-attempt-policy';
import { LeadEntry } from '@/lib/validation/leads/lead-entry';
import { LeadField } from '@/lib/validation/leads/lead-field';
import { leadFormSchema } from '@/lib/validation/leads/lead-form-schema';
import { LeadInterest } from '@/lib/validation/leads/lead-interest';
import {
  CALL_TIME_OPTIONS,
  INTEREST_OPTIONS,
  LEAD_FORM_MESSAGES_NAMESPACE,
  PURPOSE_OPTIONS,
} from '@/lib/validation/leads/lead-options';

import styles from './lead-form.module.css';

const VALIDATE_ON_SUBMIT = 'onSubmit';
const REVALIDATE_ON_INPUT = 'onInput';
const RATE_LIMITED_VALUES = {
  ...ERROR_MESSAGE_VALUES,
  attemptWindowMinutes: LEAD_ATTEMPT_WINDOW_MINUTES,
};

const TITLE_KEYS = {
  [LeadEntry.CALLBACK]: 'title.callback',
  [LeadEntry.CONSULTATION]: 'title.consultation',
  [LeadEntry.OFFER]: 'title.offer',
  [LeadEntry.PARKING]: 'title.parking',
};

const FORM_CLASS = 'col-start-1 row-start-1 flex flex-col gap-gutter';
const ERROR_CLASS = 'text-fine';
const REQUIRED_MARK = ' *';

const toChipOptions = (options, translate) =>
  options.map(({ value, labelKey }) => ({ value, label: translate(labelKey) }));

const addRequiredMark = label => (
  <>
    {label}
    <span aria-hidden="true">{REQUIRED_MARK}</span>
  </>
);

const selectEntryInterest = (form, interestName, kind) => {
  if (kind === LeadEntry.PARKING) {
    form.update({ name: interestName, value: LeadInterest.PARKING });
  }
};

const focusThankYou = node => {
  node?.focus({ preventScroll: true });
};

const getFailureCode = state =>
  isFailure(state) && state.code !== ErrorCode.VALIDATION_FAILED
    ? state.code
    : undefined;

function LeadForm({ permalink }) {
  const locale = useLocale();
  const translate = useTranslations(LEAD_FORM_MESSAGES_NAMESPACE);
  const translateErrors = useTranslations(ERROR_MESSAGES_NAMESPACE);
  const { entry, register } = useLeadEntry();
  const [state, formAction, isPending] = useActionState(
    submitLeadAction,
    null,
    permalink
  );
  const [form, fields, formProps] = useAppForm({
    action: formAction,
    schema: leadFormSchema,
    lastResult: state?.submission ?? null,
    defaultValue: LEAD_FORM_DEFAULTS,
    shouldValidate: VALIDATE_ON_SUBMIT,
    shouldRevalidate: REVALIDATE_ON_INPUT,
  });
  const formRef = useRef(null);
  const [dismissedState, setDismissedState] = useState(null);
  const interestName = fields[LeadField.INTEREST].name;
  const firstNameName = fields[LeadField.FIRST_NAME].name;
  const trackedSubmissionRef = useRef(null);

  useEffect(
    () => register(kind => selectEntryInterest(form, interestName, kind)),
    [register, form, interestName]
  );

  useEffect(() => {
    if (!state?.ok || !state.data || trackedSubmissionRef.current === state) {
      return;
    }

    trackedSubmissionRef.current = state;
    track(AnalyticsEvent.FORM_SUBMIT, state.data);
  }, [state]);

  const handleSendAnother = () => {
    flushSync(() => setDismissedState(state));
    selectEntryInterest(form, interestName, entry);
    formRef.current?.elements.namedItem(firstNameName)?.focus();
  };

  const isDone = Boolean(state?.ok) && state !== dismissedState;
  const failureCode = getFailureCode(state);
  const isRateLimited = failureCode === ErrorCode.RATE_LIMITED;
  const hasGeneralError = Boolean(failureCode) && !isRateLimited;
  const titleId = `${form.id}-title`;
  const formClassName = cn(FORM_CLASS, isDone && 'invisible');
  const formAriaHidden = isDone ? true : undefined;
  const pendingText = isPending ? translate('submitting') : null;

  return (
    <div className="grid">
      <form
        {...formProps}
        ref={formRef}
        action={formAction}
        aria-labelledby={titleId}
        aria-hidden={formAriaHidden}
        inert={isDone}
        className={formClassName}
      >
        <p
          id={titleId}
          className="mb-layout-8 text-panel-title lg:mb-layout-12 xl:mb-layout-16"
        >
          {translate(TITLE_KEYS[entry])}
        </p>
        <div className="grid gap-gutter md:grid-cols-2">
          <FormField
            field={fields[LeadField.FIRST_NAME]}
            label={addRequiredMark(translate('firstName'))}
            variant={FieldVariant.UNDERLINE}
            autoComplete="given-name"
          />
          <FormField
            field={fields[LeadField.LAST_NAME]}
            label={translate('lastName')}
            variant={FieldVariant.UNDERLINE}
            autoComplete="family-name"
          />
        </div>
        <FormField
          field={fields[LeadField.PHONE]}
          label={addRequiredMark(translate('phone'))}
          variant={FieldVariant.UNDERLINE}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
        />
        <ChipGroupFormField
          field={fields[LeadField.CALL_TIME]}
          legend={translate('callTime.label')}
          options={toChipOptions(CALL_TIME_OPTIONS, translate)}
        />
        <ChipGroupFormField
          field={fields[LeadField.PURPOSE]}
          legend={translate('purpose.label')}
          options={toChipOptions(PURPOSE_OPTIONS, translate)}
        />
        <ChipGroupFormField
          field={fields[LeadField.INTEREST]}
          legend={translate('interest.label')}
          options={toChipOptions(INTEREST_OPTIONS, translate)}
        />
        <CheckboxFormField
          field={fields[LeadField.CONSENT]}
          label={addRequiredMark(
            translate.rich('consent', {
              consentLink: chunks => (
                <Link
                  href={LEGAL_ROUTES.consent.href}
                  target="_blank"
                  rel="noopener"
                  className="underline underline-offset-3"
                >
                  {chunks}
                </Link>
              ),
            })
          )}
          variant={CheckboxVariant.SQUARE}
        />
        <input type="hidden" name={LeadField.ENTRY} value={entry} />
        <input type="hidden" name={LeadField.LOCALE} value={locale} />
        <LeadTrackingFields />
        <HoneypotField />
        {hasGeneralError ? (
          <p role="alert" className={ERROR_CLASS}>
            {translateErrors(ErrorCode.INTERNAL_SERVER_ERROR)}
          </p>
        ) : null}
        <Button
          type="submit"
          variant={ButtonVariant.LIGHT}
          hasArrow
          isPending={isPending}
          className="w-full"
        >
          {translate('requestCall')}
        </Button>
        {isRateLimited ? (
          <p role="alert" className={ERROR_CLASS}>
            {translateErrors(ErrorCode.RATE_LIMITED, RATE_LIMITED_VALUES)}
          </p>
        ) : null}
        <p role="status" className="sr-only">
          {pendingText}
        </p>
      </form>
      {isDone ? (
        <div
          ref={focusThankYou}
          tabIndex={-1}
          className="col-start-1 row-start-1 flex flex-col items-start justify-center gap-layout-12 lg:gap-layout-18 xl:gap-layout-24"
        >
          <LeadThankYouSign />
          <p className={cn(styles.thankYouText, 'text-input')}>
            {translate('success')}
          </p>
          <Button variant={ButtonVariant.TEXT} onClick={handleSendAnother}>
            {translate('sendAnother')}
          </Button>
        </div>
      ) : null}
    </div>
  );
}

export { LeadForm };
