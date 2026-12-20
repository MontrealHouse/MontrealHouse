import { useTranslations } from 'next-intl';

import { Badge } from '@/components/ui/badge/badge';
import { BadgeVariant } from '@/components/ui/badge/badge-variant';
import { AdminMessages } from '@/lib/admin/messages';
import { PublishStatus } from '@/prisma/generated/enums';

const STATUS_LABEL_KEYS = {
  [PublishStatus.DRAFT]: 'status.draft',
  [PublishStatus.PUBLISHED]: 'status.published',
};

function StatusBadge({ hasDraft = false, status }) {
  const translate = useTranslations(AdminMessages.TABLE.namespace);
  const hasPendingChanges = hasDraft && status === PublishStatus.PUBLISHED;

  return (
    <span className="inline-flex flex-col items-start gap-layout-4">
      <Badge variant={BadgeVariant.NEUTRAL}>
        {translate(STATUS_LABEL_KEYS[status])}
      </Badge>
      {hasPendingChanges ? (
        <span className="text-fine whitespace-nowrap text-muted">
          {translate('status.changesPending')}
        </span>
      ) : null}
    </span>
  );
}

export { StatusBadge };
