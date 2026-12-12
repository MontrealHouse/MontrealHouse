import { EditorMarkType } from '@/components/admin/ui/rich-text-editor/editor-mark-type';
import { EditorNodeType } from '@/components/admin/ui/rich-text-editor/editor-node-type';
import { RichTextBlockType } from '@/lib/validation/rich-text/rich-text-block-type';
import { richTextBodySchema } from '@/lib/validation/rich-text/rich-text-body-schemas';

const EMPTY_DOCUMENT_CONTENT = [{ type: EditorNodeType.PARAGRAPH }];

const toMarks = node => {
  const marks = [];

  if (node.bold) {
    marks.push({ type: EditorMarkType.BOLD });
  }

  if (node.href) {
    marks.push({ type: EditorMarkType.LINK, attrs: { href: node.href } });
  }

  return marks;
};

const toTextNode = node => {
  const marks = toMarks(node);
  const textNode = { type: EditorNodeType.TEXT, text: node.text };

  return marks.length === 0 ? textNode : { ...textNode, marks };
};

const toParagraph = nodes => ({
  type: EditorNodeType.PARAGRAPH,
  content: nodes.map(toTextNode),
});

const toAttribution = attribution => ({
  type: EditorNodeType.QUOTE_ATTRIBUTION,
  ...(attribution
    ? { content: [{ type: EditorNodeType.TEXT, text: attribution }] }
    : {}),
});

const toListItem = nodes => ({
  type: EditorNodeType.LIST_ITEM,
  content: [toParagraph(nodes)],
});

const BLOCK_CONVERTERS = {
  [RichTextBlockType.PARAGRAPH]: block => toParagraph(block.children),
  [RichTextBlockType.HEADING]: block => ({
    type: EditorNodeType.HEADING,
    attrs: { level: block.level },
    content: block.children.map(toTextNode),
  }),
  [RichTextBlockType.LIST]: block => ({
    type: block.isOrdered
      ? EditorNodeType.ORDERED_LIST
      : EditorNodeType.BULLET_LIST,
    content: block.items.map(toListItem),
  }),
  [RichTextBlockType.QUOTE]: block => ({
    type: EditorNodeType.QUOTE,
    content: [toParagraph(block.children), toAttribution(block.attribution)],
  }),
};

const toEditorBlock = block => BLOCK_CONVERTERS[block.type](block);

const toEditorDocument = body => {
  const blocks = richTextBodySchema.parse(body ?? []);
  const content =
    blocks.length === 0 ? EMPTY_DOCUMENT_CONTENT : blocks.map(toEditorBlock);

  return { type: EditorNodeType.DOCUMENT, content };
};

export { toEditorDocument };
