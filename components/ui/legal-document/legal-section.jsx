import { Heading2 } from '@/components/ui/heading-2/heading-2';
import { RichTextBlocks } from '@/components/ui/rich-text/rich-text-blocks';

import { LegalContacts } from './legal-contacts';

function LegalSection({ contentsItem, section }) {
  const { heading, blocks, contacts } = section;
  const { id, label, number } = contentsItem;
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      tabIndex={-1}
      className="mt-layout-40 grid scroll-mbs-[calc(var(--spacing-header)+var(--spacing-layout-16))] items-start gap-x-layout-16 first:mt-0 nav-language:grid-cols-[3.5rem_minmax(0,34em)] lg:mt-layout-56 xl:grid-cols-[4.5rem_minmax(0,34em)] xl:gap-x-layout-24"
    >
      <span
        aria-hidden="true"
        className="mb-layout-8 text-label text-muted tabular-nums nav-language:mb-0 nav-language:text-number"
      >
        {number}
      </span>
      <div className="min-w-0">
        <Heading2 id={headingId} className="mb-layout-16 text-h3">
          <span className="sr-only">{heading.slice(0, -label.length)}</span>
          {label}
        </Heading2>
        <RichTextBlocks blocks={blocks} />
        {contacts ? <LegalContacts contacts={contacts} /> : null}
      </div>
    </section>
  );
}

export { LegalSection };
