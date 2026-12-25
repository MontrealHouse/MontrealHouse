import { getTranslations } from 'next-intl/server';

import { OverviewCard } from '@/components/admin/overview/overview-card';
import { ListPageHeader } from '@/components/admin/ui/list-page-header';
import { getTableHref } from '@/components/admin/ui/table/table-href';
import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';
import { AdminMessages } from '@/lib/admin/messages';
import { getOverviewCounts } from '@/lib/admin/overview-counts';
import { getPageMetadata } from '@/lib/admin/page-metadata';
import { ADMIN_ACCOUNTS_PATH, ADMIN_NEWS_PATH } from '@/lib/admin/routes';
import { requireAdminPage } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';
import { TableFilterParam } from '@/lib/validation/table/filters/table-filter-param';

const GRID_CLASS = 'grid gap-layout-16 md:grid-cols-2 xl:grid-cols-4';
const NO_QUERY = {};
const BY_TYPE_HEADING_ID = 'overview-by-type';

const toNewsCard = (key, counts, { caption, href, icon, translate }) => {
  const detail = translate('cards.newsDetail', counts);

  return {
    key,
    caption,
    detail,
    href,
    icon,
    value: counts.total,
    accessibleName: translate('cards.label', {
      caption,
      value: counts.total,
      detail,
    }),
  };
};

const toAccountsCard = (accounts, translate) => {
  const caption = translate('cards.accounts');
  const detail = translate('cards.accountsDetail', accounts);

  return {
    key: 'accounts',
    caption,
    detail,
    href: ADMIN_ACCOUNTS_PATH,
    icon: AdminIconName.USERS,
    value: accounts.total,
    accessibleName: translate('cards.label', {
      caption,
      value: accounts.total,
      detail,
    }),
  };
};

const toTypeCaption = (type, translate) =>
  type.isActive
    ? type.name
    : translate('cards.archivedType', { name: type.name });

const toTypeCard = (type, translate) =>
  toNewsCard(type.id, type, {
    caption: toTypeCaption(type, translate),
    href: getTableHref(ADMIN_NEWS_PATH, NO_QUERY, {
      [TableFilterParam.TYPE]: type.id,
    }),
    icon: AdminIconName.TAGS,
    translate,
  });

const renderCards = cards => (
  <ul role="list" className={GRID_CLASS}>
    {cards.map(({ key, ...card }) => (
      <li key={key}>
        <OverviewCard {...card} />
      </li>
    ))}
  </ul>
);

export async function generateMetadata() {
  return getPageMetadata(AdminMessages.HOME, 'title');
}

export default async function AdminHomePage() {
  await requireAdminPage(Permission.VIEW_OVERVIEW);

  const [translate, counts] = await Promise.all([
    getTranslations(AdminMessages.HOME),
    getOverviewCounts(),
  ]);
  const newsCard = toNewsCard('news', counts.news, {
    caption: translate('cards.news'),
    href: ADMIN_NEWS_PATH,
    icon: AdminIconName.NEWSPAPER,
    translate,
  });
  const summaryCards = counts.accounts
    ? [toAccountsCard(counts.accounts, translate), newsCard]
    : [newsCard];
  const descriptionKey = counts.types ? 'description' : 'descriptionAccounts';

  return (
    <div className="flex flex-col gap-layout-32">
      <ListPageHeader
        title={translate('title')}
        description={translate(descriptionKey)}
      />
      {renderCards(summaryCards)}
      {counts.types ? (
        <section
          aria-labelledby={BY_TYPE_HEADING_ID}
          className="flex flex-col gap-layout-16"
        >
          <h2
            id={BY_TYPE_HEADING_ID}
            className="text-label text-muted uppercase"
          >
            {translate('cards.byType')}
          </h2>
          {renderCards(counts.types.map(type => toTypeCard(type, translate)))}
        </section>
      ) : null}
    </div>
  );
}
