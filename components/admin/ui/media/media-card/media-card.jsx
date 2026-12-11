import { useTranslations } from 'next-intl';

import { Badge } from '@/components/ui/badge/badge';
import { BadgeVariant } from '@/components/ui/badge/badge-variant';
import { AdminMessages } from '@/lib/admin/messages';
import { cn } from '@/lib/cn';
import { MediaType } from '@/lib/validation/media/media-type';

const MEDIA_TYPE_BADGE_VARIANTS = {
  [MediaType.IMAGE]: BadgeVariant.MEDIA_IMAGE,
};

function MediaCard({
  actions,
  children,
  className,
  controls,
  isOpen = false,
  leading,
  mediaType,
  preview,
  summary,
}) {
  const translate = useTranslations(AdminMessages.MEDIA_CARD.namespace);

  return (
    <div
      className={cn(
        'flex items-start gap-brand-16 rounded-12 border border-line bg-white p-brand-12',
        className
      )}
    >
      {leading}
      {preview}
      <div className="flex min-w-0 flex-1 flex-col gap-brand-12">
        <div className="flex flex-wrap items-end gap-brand-16">
          {summary}
          {controls}
          <div className="flex flex-col items-end justify-between gap-brand-8 self-stretch">
            <Badge variant={MEDIA_TYPE_BADGE_VARIANTS[mediaType]}>
              {translate(`type.${mediaType}`)}
            </Badge>
            {actions}
          </div>
        </div>
        {children ? (
          <div hidden={!isOpen} className="flex flex-col gap-brand-12">
            {children}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export { MediaCard };
