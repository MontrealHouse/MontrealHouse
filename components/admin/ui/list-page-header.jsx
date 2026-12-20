import Link from 'next/link';

import { PRIMARY_ACTION_CLASS } from '@/components/admin/ui/action-classes';
import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';
import { getButtonClasses } from '@/components/ui/button/button-classes';
import { ButtonSize } from '@/components/ui/button/button-size';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Heading1 } from '@/components/ui/heading-1/heading-1';
import { IconSize } from '@/components/ui/icon/icon-size';

const CREATE_LINK_CLASSES = getButtonClasses({
  className: PRIMARY_ACTION_CLASS,
  size: ButtonSize.SMALL,
  variant: ButtonVariant.SOLID,
});

function ListPageHeader({ createHref, createLabel, description, title }) {
  return (
    <header className="flex flex-wrap items-start justify-between gap-layout-24">
      <div className="flex min-w-0 flex-1 flex-col gap-layout-16">
        <Heading1 className="text-card-title-large text-foreground uppercase">
          {title}
        </Heading1>
        <p className="text-body text-muted">{description}</p>
      </div>
      {createHref ? (
        <Link href={createHref} className={CREATE_LINK_CLASSES}>
          <AdminIcon name={AdminIconName.PLUS} size={IconSize.SIZE_18} />
          {createLabel}
        </Link>
      ) : null}
    </header>
  );
}

export { ListPageHeader };
