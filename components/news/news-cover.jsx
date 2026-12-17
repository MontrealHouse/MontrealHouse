import { RevealBlock } from '@/components/home/shared/reveal-block';
import { MediaImage } from '@/components/ui/media-image/media-image';
import { cn } from '@/lib/cn';

const COVER_SIZES = '100vw';

function NewsCover({ className, cover }) {
  return (
    <figure
      className={cn(
        'relative aspect-4/3 bg-brown outline-1 outline-offset-7 outline-line-strong outline-solid md:aspect-3/2 lg:aspect-2/1 lg:outline-offset-11 xl:outline-offset-15',
        className
      )}
    >
      {cover ? (
        <RevealBlock as="span" hasClip className="absolute inset-0">
          <MediaImage
            image={cover.image}
            alt={cover.alt}
            fill
            sizes={COVER_SIZES}
            loading="eager"
            fetchPriority="high"
            className="object-cover"
          />
        </RevealBlock>
      ) : null}
    </figure>
  );
}

export { NewsCover };
