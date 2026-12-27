import { z } from 'zod';

const CHECKBOX_ON_VALUE = 'on';

const isCheckedValue = value => value === true || value === CHECKBOX_ON_VALUE;

const checkboxSchema = z.preprocess(isCheckedValue, z.boolean());

export { CHECKBOX_ON_VALUE, checkboxSchema };
