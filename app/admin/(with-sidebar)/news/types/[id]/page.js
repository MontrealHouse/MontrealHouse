import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';

import { NewsTypeForm } from '@/components/admin/news-types/news-type-form';
import { FormPageHeader } from '@/components/admin/ui/form-page-header';
import { AdminMessages } from '@/lib/admin/messages';
import { getPageMetadata } from '@/lib/admin/page-metadata';
import { ADMIN_NEWS_TYPES_PATH } from '@/lib/admin/routes';
import { requireAdminPage } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';
import { defaultLocale } from '@/lib/i18n/locales';
import { getTypeForEdit } from '@/lib/news-types/read-type-for-edit';
import { updateTypeAction } from '@/lib/news-types/update-type-action';
import { idSchema } from '@/lib/validation/mutation-schemas';

export async function generateMetadata() {
  return getPageMetadata(AdminMessages.NEWS_TYPES, 'editTitle');
}

export default async function AdminEditNewsTypePage({ params }) {
  await requireAdminPage(Permission.MANAGE_NEWS_TYPES);

  const { id } = await params;
  const parsedId = idSchema.safeParse(id);

  if (!parsedId.success) {
    notFound();
  }

  const [translate, type] = await Promise.all([
    getTranslations(AdminMessages.NEWS_TYPES),
    getTypeForEdit(parsedId.data),
  ]);

  if (!type) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-layout-32">
      <FormPageHeader
        backHref={ADMIN_NEWS_TYPES_PATH}
        backLabel={translate('back')}
        title={translate('editTitle')}
        subtitle={type.names[defaultLocale]}
      />
      <NewsTypeForm action={updateTypeAction} record={type} />
    </div>
  );
}
