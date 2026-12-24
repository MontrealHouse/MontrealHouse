import 'server-only';

import {
  DELETE_DEADLINE_SECONDS,
  deleteLibraryFile,
} from '@/lib/cloudinary/delete-library-file';
import {
  SEARCH_DEADLINE_SECONDS,
  searchLibrary,
} from '@/lib/cloudinary/library-search';
import { ErrorCode } from '@/lib/errors/error-code';
import { HTTPError } from '@/lib/errors/http-error';
import { createFailure, createSuccess } from '@/lib/errors/result';
import { addMinutes } from '@/lib/helpers/add-minutes';
import {
  HOURS_PER_DAY,
  MILLISECONDS_PER_SECOND,
  MINUTES_PER_HOUR,
} from '@/lib/helpers/time-units';
import { LogEvent } from '@/lib/logging/log-event';
import { logger } from '@/lib/logging/logger';
import {
  findUnknownPointerColumns,
  readMediaReferences,
} from '@/lib/media/media-references';
import { IMAGE_FOLDERS } from '@/lib/media/upload-folder';

const UNUSED_FILE_MIN_AGE_DAYS = 7;
const UNUSED_FILE_MIN_AGE_MINUTES =
  UNUSED_FILE_MIN_AGE_DAYS * HOURS_PER_DAY * MINUTES_PER_HOUR;
const SEARCH_PAGE_SIZE = 500;
const ACTION_TIME_RESERVE_SECONDS = 20;
const FINISH_MARGIN_SECONDS = 10;
const DELETE_SWITCH_VARIABLE = 'MEDIA_CLEANUP_DELETE_ENABLED';
const DELETE_SWITCH_ON = 'true';
const EMPTY_SUMMARY = { deleted: 0, skipped: 0, failed: 0, deferred: 0 };

const log = logger.child({ module: 'cleanup-unused-files' });

const isDeleteEnabled = () =>
  process.env[DELETE_SWITCH_VARIABLE] === DELETE_SWITCH_ON;

const createStopError = (
  event,
  fields = {},
  code = ErrorCode.INTERNAL_SERVER_ERROR
) => {
  log.error({ event, ...fields }, 'media cleanup stopped');

  return new HTTPError({ code });
};

const createTimeCheck = maxDurationSeconds => {
  const endsAt =
    Date.now() +
    (maxDurationSeconds - ACTION_TIME_RESERVE_SECONDS - FINISH_MARGIN_SECONDS) *
      MILLISECONDS_PER_SECOND;

  return stepSeconds =>
    endsAt - Date.now() >= stepSeconds * MILLISECONDS_PER_SECOND;
};

const stopOnUnknownPointerColumns = async () => {
  const unknownColumns = await findUnknownPointerColumns();

  if (unknownColumns.length > 0) {
    throw createStopError(LogEvent.MEDIA_CLEANUP_UNKNOWN_POINTER, {
      columns: unknownColumns.map(({ table, column }) => `${table}.${column}`),
    });
  }
};

const readReferencesOrStop = async () => {
  const references = await readMediaReferences();

  if (references.size === 0) {
    throw createStopError(LogEvent.MEDIA_CLEANUP_NO_REFERENCES);
  }

  return references;
};

const searchPage = async (folder, cursor) => {
  try {
    return await searchLibrary({ folder, cursor, pageSize: SEARCH_PAGE_SIZE });
  } catch (err) {
    if (!(err instanceof HTTPError)) {
      throw err;
    }

    throw createStopError(
      LogEvent.MEDIA_CLEANUP_INCOMPLETE_LIST,
      { code: err.code },
      err.code
    );
  }
};

const listFolderFiles = async (folder, hasTimeFor) => {
  const files = [];
  let cursor = null;

  do {
    if (!hasTimeFor(SEARCH_DEADLINE_SECONDS)) {
      throw createStopError(LogEvent.MEDIA_CLEANUP_INCOMPLETE_LIST, {
        code: ErrorCode.INTERNAL_SERVER_ERROR,
      });
    }

    const page = await searchPage(folder, cursor);

    files.push(...page.files);
    cursor = page.nextCursor;
  } while (cursor);

  return files;
};

const listAllFiles = async hasTimeFor => {
  const files = [];

  for (const folder of IMAGE_FOLDERS) {
    files.push(...(await listFolderFiles(folder, hasTimeFor)));
  }

  return files;
};

const isUnusedAndOld = (file, references, uploadedBefore) =>
  new Date(file.createdAt) < uploadedBefore && !references.has(file.publicId);

const toCandidate = ({ publicId, bytes, createdAt }) => ({
  publicId,
  bytes,
  uploadedAt: createdAt,
});

const deleteCandidate = async candidate => {
  try {
    await deleteLibraryFile(candidate.publicId);

    return true;
  } catch (err) {
    if (!(err instanceof HTTPError)) {
      throw err;
    }

    log.warn(
      {
        event: LogEvent.MEDIA_CLEANUP_DELETE_FAILED,
        code: err.code,
        statusCode: err.details?.statusCode,
      },
      'media file delete failed'
    );

    return false;
  }
};

const deleteCandidates = async (candidates, hasTimeFor) => {
  const summary = { ...EMPTY_SUMMARY };
  const references = await readMediaReferences();

  for (const candidate of candidates) {
    if (references.has(candidate.publicId)) {
      summary.skipped += 1;
      continue;
    }

    if (!hasTimeFor(DELETE_DEADLINE_SECONDS)) {
      summary.deferred += 1;
      continue;
    }

    const isDeleted = await deleteCandidate(candidate);

    if (isDeleted) {
      summary.deleted += 1;
    } else {
      summary.failed += 1;
    }
  }

  return summary;
};

const cleanupUnusedFiles = async ({ apply, maxDurationSeconds }) => {
  if (apply && !isDeleteEnabled()) {
    log.warn(
      { event: LogEvent.MEDIA_CLEANUP_DELETE_DISABLED },
      'media cleanup delete is switched off'
    );

    return createFailure(ErrorCode.FORBIDDEN);
  }

  const hasTimeFor = createTimeCheck(maxDurationSeconds);

  await stopOnUnknownPointerColumns();

  const references = await readReferencesOrStop();
  const uploadedBefore = addMinutes(new Date(), -UNUSED_FILE_MIN_AGE_MINUTES);
  const files = await listAllFiles(hasTimeFor);
  const candidates = files
    .filter(file => isUnusedAndOld(file, references, uploadedBefore))
    .map(toCandidate);
  const found = candidates.length;

  if (!apply) {
    log.info(
      { event: LogEvent.MEDIA_CLEANUP_RUN, found },
      'media cleanup listed'
    );

    return createSuccess({ found, candidates });
  }

  const summary = await deleteCandidates(candidates, hasTimeFor);

  log.info(
    { event: LogEvent.MEDIA_CLEANUP_RUN, found, ...summary },
    'media cleanup run'
  );

  return createSuccess({ found, ...summary });
};

export { cleanupUnusedFiles };
