import { cn } from '@/lib/cn';
import { toIsoDate } from '@/lib/helpers/iso-date';
import { formatSiteDate } from '@/lib/i18n/site-date';
import { toTypeHashtag } from '@/lib/news-types/type-hashtag';

function NewsMeta({ className, dateClassName, locale, publishedOn, typeName }) {
  return (
    <p className={cn('flex flex-wrap items-center gap-layout-8', className)}>
      {typeName ? (
        <span className="border border-line px-layout-8 py-layout-4 text-label text-foreground uppercase">
          {toTypeHashtag(typeName)}
        </span>
      ) : null}
      <time
        dateTime={toIsoDate(publishedOn)}
        className={cn('text-muted tabular-nums', dateClassName)}
      >
        {formatSiteDate(publishedOn, locale)}
      </time>
    </p>
  );
}

export { NewsMeta };
