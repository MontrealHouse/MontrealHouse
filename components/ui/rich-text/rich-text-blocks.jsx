import { Fragment } from 'react';

import { Heading2 } from '@/components/ui/heading-2/heading-2';
import { Heading3 } from '@/components/ui/heading-3/heading-3';
import { Paragraph } from '@/components/ui/paragraph/paragraph';
import { RichTextInline } from '@/components/ui/rich-text/rich-text-inline';
import { cn } from '@/lib/cn';
import { requireEntry } from '@/lib/helpers/require-entry';
import { RichTextBlockType } from '@/lib/validation/rich-text/rich-text-block-type';
import { RichTextHeadingLevel } from '@/lib/validation/rich-text/rich-text-heading-level';

const BlockSpacing = {
  NONE: '',
  TIGHT: 'mt-layout-12',
  FLOW: 'mt-layout-20 md:mt-layout-28',
  SECTION: 'mt-layout-36 md:mt-layout-48',
};

const SET_APART_TYPES = new Set([
  RichTextBlockType.HEADING,
  RichTextBlockType.QUOTE,
]);

const HEADINGS_BY_LEVEL = {
  [RichTextHeadingLevel.H2]: { Heading: Heading2, className: 'text-h3' },
  [RichTextHeadingLevel.H3]: {
    Heading: Heading3,
    className: 'text-panel-title',
  },
};

const ATTRIBUTION_PREFIX = '— ';

const BLOCK_RENDERERS = {
  [RichTextBlockType.PARAGRAPH]: renderParagraph,
  [RichTextBlockType.HEADING]: renderHeading,
  [RichTextBlockType.LIST]: renderList,
  [RichTextBlockType.QUOTE]: renderQuote,
};

const getBlockSpacing = (previous, current) => {
  if (!previous) {
    return BlockSpacing.NONE;
  }

  if (previous.type === RichTextBlockType.HEADING) {
    return BlockSpacing.TIGHT;
  }

  const isSetApart =
    SET_APART_TYPES.has(current.type) ||
    previous.type === RichTextBlockType.QUOTE;

  return isSetApart ? BlockSpacing.SECTION : BlockSpacing.FLOW;
};

function renderParagraph(block, className) {
  return (
    <Paragraph className={className}>
      <RichTextInline nodes={block.children} />
    </Paragraph>
  );
}

function renderHeading(block, className, isBeforeSectionHeading) {
  const level = isBeforeSectionHeading ? RichTextHeadingLevel.H2 : block.level;
  const { Heading } = HEADINGS_BY_LEVEL[level];
  const { className: roleClassName } = HEADINGS_BY_LEVEL[block.level];

  return (
    <Heading className={cn(roleClassName, className)}>
      <RichTextInline nodes={block.children} />
    </Heading>
  );
}

function renderList(block, className) {
  const ListTag = block.isOrdered ? 'ol' : 'ul';
  const listClassName = block.isOrdered
    ? 'list-decimal ps-layout-36'
    : 'list-[square] ps-layout-28';

  return (
    <ListTag className={cn(listClassName, 'marker:text-foreground', className)}>
      {block.items.map((nodes, index) => (
        <li key={index} className="mt-layout-12 first:mt-0">
          <RichTextInline nodes={nodes} />
        </li>
      ))}
    </ListTag>
  );
}

function renderQuote(block, className) {
  return (
    <figure className={className}>
      <blockquote className="text-panel-title">
        <p>
          <RichTextInline nodes={block.children} />
        </p>
      </blockquote>
      {block.attribution ? (
        <figcaption className="mt-layout-12 text-label text-muted uppercase">
          {ATTRIBUTION_PREFIX}
          {block.attribution}
        </figcaption>
      ) : null}
    </figure>
  );
}

function renderBlock(block, className, isBeforeSectionHeading) {
  return requireEntry(BLOCK_RENDERERS, block.type, 'rich text block')(
    block,
    className,
    isBeforeSectionHeading
  );
}

function RichTextBlocks({ blocks }) {
  const firstSectionHeading = blocks.findIndex(
    block =>
      block.type === RichTextBlockType.HEADING &&
      block.level === RichTextHeadingLevel.H2
  );

  return blocks.map((block, index) => (
    <Fragment key={index}>
      {renderBlock(
        block,
        getBlockSpacing(blocks[index - 1], block),
        firstSectionHeading < 0 || index < firstSectionHeading
      )}
    </Fragment>
  ));
}

export { RichTextBlocks };
