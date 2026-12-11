import { z } from 'zod';

import { ImagePointerField } from '@/lib/validation/media/image-pointer-field';

const ImagePointerErrorKey = {
  INVALID: 'fields.imageInvalid',
};

const INVALID_IMAGE_ERROR = { error: ImagePointerErrorKey.INVALID };
const PUBLIC_ID_ILLEGAL_PATTERN = /[?&#\\%<>+\p{Cc}]/u;
const FOLDER_SEPARATOR = '/';
const PATH_STEP_SEGMENTS = new Set(['.', '..']);
const MAX_PUBLIC_ID_LENGTH = 255;
const POINTER_FIELDS = Object.values(ImagePointerField);

const isBlank = value => value === undefined || value === null || value === '';

const isPublicIdSegment = segment =>
  segment.length > 0 &&
  segment === segment.trim() &&
  !PATH_STEP_SEGMENTS.has(segment);

const isPublicId = value =>
  !PUBLIC_ID_ILLEGAL_PATTERN.test(value) &&
  value.split(FOLDER_SEPARATOR).every(isPublicIdSegment);

const toOptionalText = value =>
  isBlank(value) ? undefined : String(value).trim();

const toOptionalNumber = value => (isBlank(value) ? undefined : Number(value));

const toPointerInput = value => (isBlank(value) ? {} : value);

const countFilled = pointer =>
  POINTER_FIELDS.filter(field => pointer[field] !== undefined).length;

const isWholeOrEmpty = pointer => {
  const filled = countFilled(pointer);

  return filled === 0 || filled === POINTER_FIELDS.length;
};

const toPointer = pointer =>
  countFilled(pointer) === 0
    ? null
    : Object.fromEntries(POINTER_FIELDS.map(field => [field, pointer[field]]));

const toPointerFolder = publicId => {
  const segments = publicId.split(FOLDER_SEPARATOR);

  return segments.length > 1 ? segments[0] : null;
};

const isInAnyFolder = (publicId, folders) =>
  folders.includes(toPointerFolder(publicId));

const publicIdTextSchema = z
  .string(INVALID_IMAGE_ERROR)
  .max(MAX_PUBLIC_ID_LENGTH, INVALID_IMAGE_ERROR)
  .refine(isPublicId, INVALID_IMAGE_ERROR);

const dimensionNumberSchema = z
  .int32(INVALID_IMAGE_ERROR)
  .positive(INVALID_IMAGE_ERROR);

const publicIdSchema = z.preprocess(
  toOptionalText,
  publicIdTextSchema.optional()
);

const dimensionSchema = z.preprocess(
  toOptionalNumber,
  dimensionNumberSchema.optional()
);

const requiredDimensionSchema = z.preprocess(
  toOptionalNumber,
  dimensionNumberSchema
);

const imagePointerSchema = z
  .preprocess(
    toPointerInput,
    z.object(
      {
        [ImagePointerField.PUBLIC_ID]: publicIdSchema,
        [ImagePointerField.WIDTH]: dimensionSchema,
        [ImagePointerField.HEIGHT]: dimensionSchema,
      },
      INVALID_IMAGE_ERROR
    )
  )
  .refine(isWholeOrEmpty, INVALID_IMAGE_ERROR)
  .transform(toPointer);

const createFolderImagePointerShape = folders => ({
  [ImagePointerField.PUBLIC_ID]: z.preprocess(
    toOptionalText,
    publicIdTextSchema.refine(
      publicId => isInAnyFolder(publicId, folders),
      INVALID_IMAGE_ERROR
    )
  ),
  [ImagePointerField.WIDTH]: requiredDimensionSchema,
  [ImagePointerField.HEIGHT]: requiredDimensionSchema,
});

export {
  createFolderImagePointerShape,
  FOLDER_SEPARATOR,
  imagePointerSchema,
  PUBLIC_ID_ILLEGAL_PATTERN,
};
