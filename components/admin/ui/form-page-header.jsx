import { LeaveGuardLink } from '@/components/admin/ui/unsaved-changes/leave-guard-link';
import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';
import { IconSize } from '@/components/ui/icon/icon-size';

function FormPageHeader({ backHref, backLabel, subtitle, title }) {
  return (
    <header className="flex flex-col items-start gap-layout-16">
      <LeaveGuardLink
        href={backHref}
        className="inline-flex min-h-layout-44 items-center gap-layout-8 border border-line bg-white px-layout-16 text-button-small text-foreground uppercase transition-colors duration-control ease-smooth hover:border-foreground hover:bg-background"
      >
        <AdminIcon name={AdminIconName.CHEVRON_LEFT} size={IconSize.SIZE_16} />
        {backLabel}
      </LeaveGuardLink>
      <div className="flex min-w-0 flex-col gap-layout-16">
        <h1 className="text-card-title-large break-words text-foreground uppercase">
          {title}
        </h1>
        {subtitle ? (
          <p className="text-body break-words text-muted">{subtitle}</p>
        ) : null}
      </div>
    </header>
  );
}

export { FormPageHeader };
