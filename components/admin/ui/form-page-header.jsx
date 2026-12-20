import { OUTLINE_ACTION_LINK_CLASSES } from '@/components/admin/ui/action-classes';
import { LeaveGuardLink } from '@/components/admin/ui/unsaved-changes/leave-guard-link';
import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';
import { Heading1 } from '@/components/ui/heading-1/heading-1';
import { IconSize } from '@/components/ui/icon/icon-size';

function FormPageHeader({ backHref, backLabel, subtitle, title }) {
  return (
    <header className="flex flex-col items-start gap-layout-16">
      <LeaveGuardLink href={backHref} className={OUTLINE_ACTION_LINK_CLASSES}>
        <AdminIcon name={AdminIconName.CHEVRON_LEFT} size={IconSize.SIZE_16} />
        {backLabel}
      </LeaveGuardLink>
      <div className="flex min-w-0 flex-col gap-layout-16">
        <Heading1 className="text-card-title-large break-words text-foreground uppercase">
          {title}
        </Heading1>
        {subtitle ? (
          <p className="text-body break-words text-muted">{subtitle}</p>
        ) : null}
      </div>
    </header>
  );
}

export { FormPageHeader };
