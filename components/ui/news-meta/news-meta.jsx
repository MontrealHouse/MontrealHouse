import { cn } from '@/lib/cn';
import { toIsoDate } from '@/lib/helpers/iso-date';
import { toTypeHashtag } from '@/lib/news-types/type-hashtag';

function NewsMeta({
  className,
  dateClassName,
  dateLabel,
  publishedOn,
  typeName,
}) {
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
        {dateLabel}
      </time>
    </p>
  );
}

export { NewsMeta };
