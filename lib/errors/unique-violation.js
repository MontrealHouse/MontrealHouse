const UNIQUE_VIOLATION_CODE = 'P2002';

const isUniqueViolation = err => err?.code === UNIQUE_VIOLATION_CODE;

export { isUniqueViolation };
