import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';

import { NewsForm } from '@/components/admin/news/news-form';
import { FormPageHeader } from '@/components/admin/ui/form-page-header';
import { PublicationAction } from '@/components/admin/ui/publication-form/publication-action';
import { AdminMessages } from '@/lib/admin/messages';
import { getPageMetadata } from '@/lib/admin/page-metadata';
import { ADMIN_NEWS_PATH } from '@/lib/admin/routes';
import { requireAdminPage } from '@/lib/auth/guard';
import { hasPermission, Permission } from '@/lib/auth/permissions';
import { defaultLocale } from '@/lib/i18n/locales';
import { getFormTypeOptions } from '@/lib/news-types/get-type-options';
import { discardNewsChangesAction } from '@/lib/news/discard-news-changes-action';
import { publishNewsAction } from '@/lib/news/publish-news-action';
import { publishNewsChangesAction } from '@/lib/news/publish-news-changes-action';
import { getNewsForEdit } from '@/lib/news/read-news-for-edit';
import { unpublishNewsAction } from '@/lib/news/unpublish-news-action';
import { updateNewsAction } from '@/lib/news/update-news-action';
import { idSchema } from '@/lib/validation/mutation-schemas';
import { NewsField } from '@/lib/validation/news/news-field';
import { NewsTranslationField } from '@/lib/validation/news/news-translation-field';

export async function generateMetadata() {
  return getPageMetadata(AdminMessages.NEWS, 'editTitle');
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

  const unpublishActions = hasPermission(
    session.user.role,
    Permission.UNPUBLISH_NEWS
  )
    ? { [PublicationAction.UNPUBLISH]: unpublishNewsAction }
    : {};
  const actions = {
    [PublicationAction.SAVE]: updateNewsAction,
    [PublicationAction.PUBLISH]: publishNewsAction,
    [PublicationAction.PUBLISH_CHANGES]: publishNewsChangesAction,
    [PublicationAction.DISCARD_CHANGES]: discardNewsChangesAction,
    ...unpublishActions,
  };

  return (
    <div className="flex flex-col gap-layout-32">
      <FormPageHeader
        backHref={ADMIN_NEWS_PATH}
        backLabel={translate('back')}
        title={translate('editTitle')}
        subtitle={title}
      />
      <NewsForm
        actions={actions}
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
