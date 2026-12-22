import { MediaImage } from '@/components/ui/media-image/media-image';
import { RevealBlock } from '@/components/ui/reveal/reveal-block';
import { cn } from '@/lib/cn';

const COVER_SIZES =
  '(min-width: 1520px) 1456px, (min-width: 1280px) calc(100vw - 64px), (min-width: 1024px) calc(100vw - 48px), calc(100vw - 32px)';

function NewsCover({ className, cover }) {
  const imageFit = cover?.isWhole ? 'object-contain' : 'object-cover';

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
            className={imageFit}
          />
        </RevealBlock>
      ) : null}
    </figure>
  );
}

export { NewsCover };
