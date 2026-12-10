import { requireAdmin } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';
import { signUpload } from '@/lib/cloudinary/sign-upload';
import { createSuccess, createValidationFailure } from '@/lib/errors/result';
import { toDetails } from '@/lib/errors/to-details';
import { withRoute } from '@/lib/server/with-route';
import { uploadSignatureRequestSchema } from '@/lib/validation/media/upload-signature-request-schema';

const ROUTE_NAME = 'cloudinary-sign-route';

const readBody = request => request.json().catch(() => ({}));

const handleSign = async request => {
  await requireAdmin(Permission.MANAGE_MEDIA);

  const parsed = uploadSignatureRequestSchema.safeParse(
    await readBody(request)
  );

  if (!parsed.success) {
    return createValidationFailure(toDetails(parsed.error));
  }

  return createSuccess(signUpload(parsed.data.folder));
};

const POST = withRoute(ROUTE_NAME, handleSign);

export { POST };
