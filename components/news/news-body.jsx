import { RichTextBlocks } from '@/components/ui/rich-text/rich-text-blocks';
import { cn } from '@/lib/cn';

function NewsBody({ blocks, className }) {
  if (blocks.length === 0) {
    return null;
  }

  return (
    <div className={cn('text-article', className)}>
      <RichTextBlocks blocks={blocks} />
    </div>
  );
}

export { NewsBody };
