const CONFORM_INTENT_NAME = '__intent__';

const isFieldValidationSubmit = event =>
  event.submitter?.name === CONFORM_INTENT_NAME;

export { isFieldValidationSubmit };
