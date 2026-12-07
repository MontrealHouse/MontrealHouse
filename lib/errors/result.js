const createFailure = (code, details) =>
  details ? { ok: false, code, details } : { ok: false, code };

export { createFailure };
