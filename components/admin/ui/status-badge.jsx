import { getTranslations } from 'next-intl/server';

import { Badge } from '@/components/ui/badge/badge';
import { BadgeVariant } from '@/components/ui/badge/badge-variant';
import { AdminMessages } from '@/lib/admin/messages';
import { PublishStatus } from '@/prisma/generated/enums';

const STATUS_LABEL_KEYS = {
  [PublishStatus.DRAFT]: 'status.draft',
  [PublishStatus.PUBLISHED]: 'status.published',
};

async function StatusBadge({ status }) {
  const translate = await getTranslations(AdminMessages.TABLE);

  return (
    <Badge variant={BadgeVariant.NEUTRAL}>
      {translate(STATUS_LABEL_KEYS[status])}
    </Badge>
  );
}

export { StatusBadge };
