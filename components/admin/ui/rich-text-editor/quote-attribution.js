import { Plugin, Selection, TextSelection } from '@tiptap/pm/state';
import { Decoration, DecorationSet } from '@tiptap/pm/view';
import { Node } from '@tiptap/react';

import { EditorNodeType } from '@/components/admin/ui/rich-text-editor/editor-node-type';

const ATTRIBUTION_ATTRIBUTE = 'data-attribution';
const EMPTY_ATTRIBUTE = 'data-empty';
const PLACEHOLDER_ATTRIBUTE = 'data-placeholder';
const HINT_ATTRIBUTE = 'data-hint';
const ATTRIBUTION_CLASS = 'text-functional';
const HINT_CLASS = 'after:text-fine';
const PARSE_PRIORITY = 60;
const QUOTE_DEPTH = 1;
const ATTRIBUTION_DEPTH = 2;

const isQuote = node => node.type.name === EditorNodeType.QUOTE;

const isAttribution = node =>
  node?.type.name === EditorNodeType.QUOTE_ATTRIBUTION;

const hasText = node => node.textContent.trim() !== '';

const findQuoteEndsWithoutAttribution = editorDocument => {
  const ends = [];

  editorDocument.forEach((node, offset) => {
    if (isQuote(node) && !isAttribution(node.lastChild)) {
      ends.push(offset + node.nodeSize - 1);
    }
  });

  return ends;
};

const getQuoteDecorations = (quote, offset, options) => {
  const decorations = [];
  const attribution = quote.lastChild;

  if (!isAttribution(attribution)) {
    return decorations;
  }

  if (attribution.content.size === 0) {
    const attributionStart = offset + quote.nodeSize - 1 - attribution.nodeSize;

    decorations.push(
      Decoration.node(
        attributionStart,
        attributionStart + attribution.nodeSize,
        {
          [EMPTY_ATTRIBUTE]: '',
          [PLACEHOLDER_ATTRIBUTE]: options.attributionPlaceholder,
        }
      )
    );
  }

  if (!hasText(quote.firstChild) && hasText(attribution)) {
    decorations.push(
      Decoration.node(offset, offset + quote.nodeSize, {
        class: HINT_CLASS,
        [HINT_ATTRIBUTE]: options.emptyQuoteHint,
      })
    );
  }

  return decorations;
};

const createQuoteDecorations = (editorDocument, options) => {
  const decorations = [];

  editorDocument.forEach((node, offset) => {
    if (isQuote(node)) {
      decorations.push(...getQuoteDecorations(node, offset, options));
    }
  });

  return DecorationSet.create(editorDocument, decorations);
};

const moveCursorOutOfQuote = (transaction, paragraphType) => {
  const quoteEnd = transaction.selection.$from.after(QUOTE_DEPTH);

  transaction.insert(quoteEnd, paragraphType.create());
  transaction.setSelection(TextSelection.create(transaction.doc, quoteEnd + 1));

  return true;
};

const moveCursorToAttribution = transaction => {
  const attributionStart =
    transaction.selection.$from.after(ATTRIBUTION_DEPTH) + 1;

  transaction.setSelection(
    TextSelection.create(transaction.doc, attributionStart)
  );

  return true;
};

const handleEnterInQuote = (transaction, paragraphType) => {
  const { $from, empty } = transaction.selection;

  if (
    !empty ||
    $from.depth !== ATTRIBUTION_DEPTH ||
    !isQuote($from.node(QUOTE_DEPTH))
  ) {
    return false;
  }

  return isAttribution($from.parent)
    ? moveCursorOutOfQuote(transaction, paragraphType)
    : moveCursorToAttribution(transaction);
};

const isAtBlockStartAfterQuote = $from => {
  if ($from.depth !== QUOTE_DEPTH || $from.parentOffset !== 0) {
    return false;
  }

  const blockBefore = $from.doc.resolve($from.before(QUOTE_DEPTH)).nodeBefore;

  return blockBefore !== null && isQuote(blockBefore);
};

const isAtAttributionStart = $from =>
  isAttribution($from.parent) && $from.parentOffset === 0;

const isAtQuoteTextEnd = $from =>
  $from.depth === ATTRIBUTION_DEPTH &&
  isQuote($from.node(QUOTE_DEPTH)) &&
  !isAttribution($from.parent) &&
  $from.parentOffset === $from.parent.content.size;

const isAtAttributionEnd = $from =>
  isAttribution($from.parent) &&
  $from.parentOffset === $from.parent.content.size;

const moveCursorBefore = (transaction, position) => {
  transaction.setSelection(
    Selection.near(transaction.doc.resolve(position), -1)
  );

  return true;
};

const moveCursorAfter = (transaction, position) => {
  transaction.setSelection(
    Selection.near(transaction.doc.resolve(position), 1)
  );

  return true;
};

const removeEmptyBlock = (transaction, $from) => {
  const blockStart = $from.before(QUOTE_DEPTH);

  transaction.delete(blockStart, $from.after(QUOTE_DEPTH));

  return moveCursorBefore(transaction, blockStart - 1);
};

const handleBackspaceInQuote = transaction => {
  const { $from, empty } = transaction.selection;

  if (!empty) {
    return false;
  }

  if (isAtBlockStartAfterQuote($from)) {
    return $from.parent.content.size === 0
      ? removeEmptyBlock(transaction, $from)
      : moveCursorBefore(transaction, $from.before(QUOTE_DEPTH) - 1);
  }

  if (isAtAttributionStart($from)) {
    return moveCursorBefore(transaction, $from.before(ATTRIBUTION_DEPTH));
  }

  return false;
};

const handleDeleteInQuote = transaction => {
  const { $from, empty } = transaction.selection;

  if (!empty) {
    return false;
  }

  if (isAtQuoteTextEnd($from)) {
    return moveCursorAfter(transaction, $from.after(ATTRIBUTION_DEPTH));
  }

  if (!isAtAttributionEnd($from)) {
    return false;
  }

  const quoteEnd = $from.after(QUOTE_DEPTH);

  if (quoteEnd < transaction.doc.content.size) {
    moveCursorAfter(transaction, quoteEnd);
  }

  return true;
};

const QuoteAttribution = Node.create({
  name: EditorNodeType.QUOTE_ATTRIBUTION,
  content: 'text*',
  marks: '',
  defining: true,
  addOptions() {
    return { attributionPlaceholder: '', emptyQuoteHint: '' };
  },
  parseHTML() {
    return [{ tag: `p[${ATTRIBUTION_ATTRIBUTE}]`, priority: PARSE_PRIORITY }];
  },
  renderHTML() {
    return ['p', { class: ATTRIBUTION_CLASS, [ATTRIBUTION_ATTRIBUTE]: '' }, 0];
  },
  addKeyboardShortcuts() {
    return {
      Enter: ({ editor }) =>
        editor.commands.command(({ tr: transaction }) =>
          handleEnterInQuote(
            transaction,
            editor.schema.nodes[EditorNodeType.PARAGRAPH]
          )
        ),
      Backspace: ({ editor }) =>
        editor.commands.command(({ tr: transaction }) =>
          handleBackspaceInQuote(transaction)
        ),
      Delete: ({ editor }) =>
        editor.commands.command(({ tr: transaction }) =>
          handleDeleteInQuote(transaction)
        ),
    };
  },
  addProseMirrorPlugins() {
    const { options, type } = this;

    return [
      new Plugin({
        appendTransaction: (transactions, oldState, newState) => {
          if (!transactions.some(transaction => transaction.docChanged)) {
            return null;
          }

          const ends = findQuoteEndsWithoutAttribution(newState.doc);

          if (ends.length === 0) {
            return null;
          }

          const { tr: transaction } = newState;

          for (const end of ends.toReversed()) {
            transaction.insert(end, type.create());
          }

          return transaction;
        },
        props: {
          decorations: state => createQuoteDecorations(state.doc, options),
        },
      }),
    ];
  },
});

export { isQuote, QUOTE_DEPTH, QuoteAttribution };
