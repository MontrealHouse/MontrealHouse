import { getTranslations } from 'next-intl/server';

import { SidebarLink } from '@/components/admin/layout/sidebar/sidebar-link';
import { AdminMessages } from '@/lib/admin/messages';
import { SIDEBAR_GROUPS } from '@/lib/admin/sidebar-groups';
import { hasPermission } from '@/lib/auth/permissions';
import { getSession } from '@/lib/auth/session';

const GROUP_LABEL_SUFFIX = 'sidebar-group';

const toVisibleGroups = role =>
  SIDEBAR_GROUPS.map(group => ({
    ...group,
    links: group.links.filter(({ permission }) =>
      hasPermission(role, permission)
    ),
  })).filter(({ links }) => links.length > 0);

async function Sidebar() {
  const session = await getSession();

  if (!session) {
    return null;
  }

  const translate = await getTranslations(AdminMessages.SHELL);
  const groups = toVisibleGroups(session.user.role);

  return (
    <nav aria-label={translate('navLabel')} className="flex flex-col gap-4">
      {groups.map(({ id, labelKey: groupLabelKey, links }) => {
        const groupLabelId = groupLabelKey
          ? `${id}-${GROUP_LABEL_SUFFIX}`
          : undefined;

        return (
          <div key={id} className="flex flex-col gap-1">
            {groupLabelKey ? (
              <p id={groupLabelId} className="uppercase">
                {translate(groupLabelKey)}
              </p>
            ) : null}
            <ul
              role="list"
              aria-labelledby={groupLabelId}
              className="flex flex-col gap-1"
            >
              {links.map(({ href, labelKey }) => (
                <li key={href}>
                  <SidebarLink href={href}>{translate(labelKey)}</SidebarLink>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}

export { Sidebar };
