import { MediaImage } from '@/components/ui/media-image/media-image';
import { NewsMeta } from '@/components/ui/news-meta/news-meta';
import { cn } from '@/lib/cn';
import { Link } from '@/lib/i18n/navigation';
import { toNewsHref } from '@/lib/news/news-href';

function NewsCard({ className, imageClassName, news, sizes }) {
  const imageFit = news.cover?.isWhole ? 'object-contain' : 'object-cover';

  return (
    <Link
      href={toNewsHref(news.slug)}
      className={cn('group grid content-start gap-layout-12', className)}
    >
      <span
        className={cn(
          'relative block aspect-4/3 overflow-hidden bg-brown',
          imageClassName
        )}
      >
        {news.cover ? (
          <MediaImage
            image={news.cover.image}
            alt=""
            fill
            sizes={sizes}
            className={cn(
              imageFit,
              'transition-opacity duration-spatial ease-smooth group-hover:opacity-85'
            )}
          />
        ) : null}
      </span>
      <div className="grid content-start gap-layout-12">
        <NewsMeta
          className="wrap-anywhere"
          dateLabel={news.dateLabel}
          publishedOn={news.publishedOn}
          typeName={news.typeName}
          dateClassName="text-label uppercase"
        />
        <span className="line-clamp-3 text-card-title decoration-1 underline-offset-4 group-hover:underline group-focus-visible:underline">
          {news.title}
        </span>
      </div>
    </Link>
  );
}

export { NewsCard };
