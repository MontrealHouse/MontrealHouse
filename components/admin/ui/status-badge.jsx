import { useTranslations } from 'next-intl';

import { Badge } from '@/components/ui/badge/badge';
import { BadgeVariant } from '@/components/ui/badge/badge-variant';
import { AdminMessages } from '@/lib/admin/messages';
import { PublishStatus } from '@/prisma/generated/enums';

const STATUS_LABEL_KEYS = {
  [PublishStatus.DRAFT]: 'status.draft',
  [PublishStatus.PUBLISHED]: 'status.published',
};

function StatusBadge({ status }) {
  const translate = useTranslations(AdminMessages.TABLE.namespace);

  return (
    <Badge variant={BadgeVariant.NEUTRAL}>
      {translate(STATUS_LABEL_KEYS[status])}
    </Badge>
  );
}

export { StatusBadge };
