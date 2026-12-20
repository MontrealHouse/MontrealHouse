import { ZodError } from 'zod';

const toSegment = segment =>
  typeof segment === 'number' ? `[${segment}]` : `.${segment}`;

const toFieldName = path => path.map(toSegment).join('').replace(/^\./, '');

const toDetails = error =>
  error instanceof ZodError
    ? error.issues.map(issue => ({
        path: toFieldName(issue.path),
        messageKey: issue.message,
      }))
    : [];

export { toDetails };
