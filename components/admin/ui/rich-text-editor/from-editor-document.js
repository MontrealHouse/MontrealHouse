import { EditorMarkType } from '@/components/admin/ui/rich-text-editor/editor-mark-type';
import { EditorNodeType } from '@/components/admin/ui/rich-text-editor/editor-node-type';
import { RichTextBlockType } from '@/lib/validation/rich-text/rich-text-block-type';
import { richTextBodySchema } from '@/lib/validation/rich-text/rich-text-body-schemas';

const findMark = (node, type) => node.marks?.find(mark => mark.type === type);

const toTextNode = node => {
  const textNode = { text: node.text };
  const link = findMark(node, EditorMarkType.LINK);

  if (findMark(node, EditorMarkType.BOLD)) {
    textNode.bold = true;
  }

  if (link) {
    textNode.href = link.attrs.href;
  }

  return textNode;
};

const toTextNodes = textBlock => (textBlock.content ?? []).map(toTextNode);

const toInnerParagraphNodes = node => toTextNodes(node.content[0]);

const toAttribution = quote => {
  const attribution = quote.content[1];

  return attribution
    ? toTextNodes(attribution)
        .map(node => node.text)
        .join('')
    : null;
};

const toList = (list, isOrdered) => ({
  type: RichTextBlockType.LIST,
  isOrdered,
  items: list.content.map(toInnerParagraphNodes),
});

const BLOCK_CONVERTERS = {
  [EditorNodeType.PARAGRAPH]: node => ({
    type: RichTextBlockType.PARAGRAPH,
    children: toTextNodes(node),
  }),
  [EditorNodeType.HEADING]: node => ({
    type: RichTextBlockType.HEADING,
    level: node.attrs.level,
    children: toTextNodes(node),
  }),
  [EditorNodeType.BULLET_LIST]: node => toList(node, false),
  [EditorNodeType.ORDERED_LIST]: node => toList(node, true),
  [EditorNodeType.QUOTE]: node => ({
    type: RichTextBlockType.QUOTE,
    children: toInnerParagraphNodes(node),
    attribution: toAttribution(node),
  }),
};

const toBodyBlock = node => BLOCK_CONVERTERS[node.type](node);

const fromEditorDocument = editorDocument =>
  richTextBodySchema.parse((editorDocument.content ?? []).map(toBodyBlock));

export { fromEditorDocument };
