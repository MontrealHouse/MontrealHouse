import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';

import { NewsForm } from '@/components/admin/news/news-form';
import { FormPageHeader } from '@/components/admin/ui/form-page-header';
import { AdminMessages } from '@/lib/admin/messages';
import { ADMIN_NEWS_PATH } from '@/lib/admin/routes';
import { requireAdminPage } from '@/lib/auth/guard';
import { hasPermission, Permission } from '@/lib/auth/permissions';
import { defaultLocale } from '@/lib/i18n/locales';
import { getFormTypeOptions } from '@/lib/news-types/get-type-options';
import { getNewsForEdit } from '@/lib/news/read-news-for-edit';
import { updateNewsAction } from '@/lib/news/update-news-action';
import { idSchema } from '@/lib/validation/mutation-schemas';
import { NewsField } from '@/lib/validation/news/news-field';
import { NewsTranslationField } from '@/lib/validation/news/news-translation-field';

export async function generateMetadata() {
  const translate = await getTranslations(AdminMessages.NEWS);

  return { title: translate('editTitle') };
}

export default async function AdminEditNewsPage({ params }) {
  const session = await requireAdminPage(Permission.MANAGE_NEWS);

  const { id } = await params;
  const parsedId = idSchema.safeParse(id);

  if (!parsedId.success) {
    notFound();
  }

  const news = await getNewsForEdit(parsedId.data);

  if (!news) {
    notFound();
  }

  const [translate, typeOptions] = await Promise.all([
    getTranslations(AdminMessages.NEWS),
    getFormTypeOptions(news.content[NewsField.TYPE_ID]),
  ]);
  const title =
    news.content[NewsField.TRANSLATIONS][defaultLocale]?.[
      NewsTranslationField.TITLE
    ] ?? translate('list.noTitle');

  return (
    <div className="flex flex-col gap-layout-32">
      <FormPageHeader
        backHref={ADMIN_NEWS_PATH}
        backLabel={translate('back')}
        title={translate('editTitle')}
        subtitle={title}
      />
      <NewsForm
        action={updateNewsAction}
        canManageTypes={hasPermission(
          session.user.role,
          Permission.MANAGE_NEWS_TYPES
        )}
        record={news}
        typeOptions={typeOptions}
      />
    </div>
  );
}
