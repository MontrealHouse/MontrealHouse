import { z } from 'zod';

import { idSchema } from '@/lib/validation/mutation-schemas';
import { PositionField } from '@/lib/validation/position-field';

const MIN_POSITION = 1;

const positionFormSchema = z.object({
  [PositionField.ID]: idSchema,
  [PositionField.POSITION]: z.int().min(MIN_POSITION),
});

export { positionFormSchema };
