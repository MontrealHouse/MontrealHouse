import 'server-only';

import { retryOnUniqueConflict } from '@/lib/admin/entity/retry-on-unique-conflict';
import { db } from '@/lib/db';
import { refuseTakenTypeNames } from '@/lib/news-types/refuse-taken-type-names';

const writeUnlessUniqueConflict = (write, typeNames) =>
  retryOnUniqueConflict(write, {
    refuse: () => refuseTakenTypeNames(db, typeNames),
  });

export { writeUnlessUniqueConflict };
