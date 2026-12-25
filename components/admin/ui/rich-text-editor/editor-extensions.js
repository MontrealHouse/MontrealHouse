import { Blockquote } from '@tiptap/extension-blockquote';
import {
  ListItem,
  OrderedList,
  orderedListInputRegex,
} from '@tiptap/extension-list';
import { NodeSelection, TextSelection } from '@tiptap/pm/state';
import { mergeAttributes, wrappingInputRule } from '@tiptap/react';
import { StarterKit } from '@tiptap/starter-kit';

import { EditorNodeType } from '@/components/admin/ui/rich-text-editor/editor-node-type';
import {
  isQuote,
  QUOTE_DEPTH,
  QuoteAttribution,
} from '@/components/admin/ui/rich-text-editor/quote-attribution';
import { RichTextHeadingLevel } from '@/lib/validation/rich-text/rich-text-heading-level';
import { isAllowedHref } from '@/lib/validation/rich-text/rich-text-href-policy';

const isNextListNumber = (match, list) =>
  list.childCount + 1 === Number(match[1]);

const OneParagraphListItem = ListItem.extend({
  content: EditorNodeType.PARAGRAPH,
});

const findSelectedQuote = selection => {
  if (selection instanceof NodeSelection && isQuote(selection.node)) {
    return {
      quote: selection.node,
      quoteStart: selection.from,
      cursorOffset: 0,
    };
  }

  const { $from } = selection;

  if ($from.depth < QUOTE_DEPTH || !isQuote($from.node(QUOTE_DEPTH))) {
    return null;
  }

  return {
    quote: $from.node(QUOTE_DEPTH),
    quoteStart: $from.before(QUOTE_DEPTH),
    cursorOffset: $from.index(QUOTE_DEPTH) === 0 ? $from.parentOffset : 0,
  };
};

const unwrapQuote = (transaction, paragraphType) => {
  const selected = findSelectedQuote(transaction.selection);

  if (!selected) {
    return false;
  }

  const { quote, quoteStart, cursorOffset } = selected;
  const paragraphs = [];

  quote.forEach((child, offset, index) => {
    if (index === 0 || child.content.size > 0) {
      paragraphs.push(paragraphType.create(null, child.content));
    }
  });

  transaction.replaceWith(quoteStart, quoteStart + quote.nodeSize, paragraphs);
  transaction.setSelection(
    TextSelection.create(transaction.doc, quoteStart + 1 + cursorOffset)
  );

  return true;
};

const QuoteWithAttribution = Blockquote.extend({
  content: `${EditorNodeType.PARAGRAPH} ${EditorNodeType.QUOTE_ATTRIBUTION}?`,
  addCommands() {
    return {
      ...this.parent?.(),
      toggleBlockquote:
        () =>
        ({ commands, editor }) =>
          editor.isActive(this.name)
            ? commands.command(({ tr: transaction }) =>
                unwrapQuote(
                  transaction,
                  editor.schema.nodes[EditorNodeType.PARAGRAPH]
                )
              )
            : commands.wrapIn(this.name),
    };
  },
});

const OrderedListFromOne = OrderedList.extend({
  addAttributes() {
    return {};
  },
  renderHTML({ HTMLAttributes }) {
    return [
      'ol',
      mergeAttributes(this.options.HTMLAttributes, HTMLAttributes),
      0,
    ];
  },
  addInputRules() {
    return [
      wrappingInputRule({
        find: orderedListInputRegex,
        type: this.type,
        joinPredicate: isNextListNumber,
      }),
    ];
  },
});

const createEditorExtensions = quoteTexts => [
  StarterKit.configure({
    blockquote: false,
    code: false,
    codeBlock: false,
    hardBreak: false,
    heading: { levels: Object.values(RichTextHeadingLevel) },
    horizontalRule: false,
    italic: false,
    link: {
      autolink: false,
      HTMLAttributes: { rel: null, target: null },
      isAllowedUri: isAllowedHref,
      linkOnPaste: false,
      openOnClick: false,
      shouldAutoLink: () => false,
    },
    listItem: false,
    orderedList: false,
    strike: false,
    underline: false,
  }),
  OneParagraphListItem,
  OrderedListFromOne,
  QuoteWithAttribution,
  QuoteAttribution.configure(quoteTexts),
];

export { createEditorExtensions };
