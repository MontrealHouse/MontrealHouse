'use server';

import { hasChanges, toUpdateDiff } from '@/lib/admin/entity/content-diff';
import { runMutation } from '@/lib/admin/entity/run-mutation';
import { requireAdmin } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';
import { ErrorCode } from '@/lib/errors/error-code';
import { createFailure } from '@/lib/errors/result';
import {
  NEWS_TYPE_ENTITY,
  toNameTranslations,
} from '@/lib/news-types/news-type-entity';
import { refuseTakenTypeNames } from '@/lib/news-types/refuse-taken-type-names';
import { writeUnlessUniqueConflict } from '@/lib/news-types/write-unless-unique-conflict';
import { withFormAction } from '@/lib/server/with-form-action';
import { catalogUpdateSchema } from '@/lib/validation/catalog/catalog-schemas';

const ACTION_NAME = 'update-type-action';

const toComparable = ({ isActive, names }) => ({
  isActive,
  translations: toNameTranslations(names),
});

const decideTypeChange =
  ({ id, isActive, names, signature }) =>
  async (current, transaction) => {
    if (signature !== current.signature) {
      return createFailure(ErrorCode.CONFLICT);
    }

    const refusal = await refuseTakenTypeNames(transaction, {
      names,
      exceptId: id,
    });

    if (refusal) {
      return refusal;
    }

    const after = toComparable({ isActive, names });
    const diff = toUpdateDiff(toComparable(current), after);

    return hasChanges(diff)
      ? {
          data: { isActive },
          translations: after.translations,
          diff,
          hasPublicChanges: Boolean(diff.translations),
        }
      : null;
  };

const updateType = (content, session) =>
  writeUnlessUniqueConflict(
    () =>
      runMutation(
        NEWS_TYPE_ENTITY,
        { id: content.id, userId: session.userId },
        decideTypeChange(content)
      ),
    { names: content.names, exceptId: content.id }
  );

const updateTypeAction = withFormAction(
  ACTION_NAME,
  {
    schema: catalogUpdateSchema,
    authorize: () => requireAdmin(Permission.MANAGE_NEWS_TYPES),
  },
  updateType
);

export { updateTypeAction };
