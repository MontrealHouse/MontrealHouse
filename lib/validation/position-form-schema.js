import { z } from 'zod';

import { idSchema } from '@/lib/validation/mutation-schemas';
import { PositionField } from '@/lib/validation/position-field';

const MIN_POSITION = 1;
const ORDER_SIGNATURE_PATTERN = /^[0-9a-f]{64}$/u;

const positionFormSchema = z.object({
  [PositionField.ID]: idSchema,
  [PositionField.POSITION]: z.int().min(MIN_POSITION),
  [PositionField.ORDER_SIGNATURE]: z.string().regex(ORDER_SIGNATURE_PATTERN),
});

export { positionFormSchema };
