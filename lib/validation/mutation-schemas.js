import { z } from 'zod';

const CHECKBOX_ON_VALUE = 'on';

const isCheckedValue = value => value === true || value === CHECKBOX_ON_VALUE;

const idSchema = z.uuid();

const versionSchema = z.int().nonnegative();

const checkboxSchema = z.preprocess(isCheckedValue, z.boolean());

export { checkboxSchema, idSchema, versionSchema };
