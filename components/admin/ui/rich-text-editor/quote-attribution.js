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

const findQuoteEndsWithoutAttribution = doc => {
  const ends = [];

  doc.forEach((node, offset) => {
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

const createQuoteDecorations = (doc, options) => {
  const decorations = [];

  doc.forEach((node, offset) => {
    if (isQuote(node)) {
      decorations.push(...getQuoteDecorations(node, offset, options));
    }
  });

  return DecorationSet.create(doc, decorations);
};

const moveCursorOutOfQuote = (tr, paragraphType) => {
  const quoteEnd = tr.selection.$from.after(QUOTE_DEPTH);

  tr.insert(quoteEnd, paragraphType.create());
  tr.setSelection(TextSelection.create(tr.doc, quoteEnd + 1));

  return true;
};

const moveCursorToAttribution = tr => {
  const attributionStart = tr.selection.$from.after(ATTRIBUTION_DEPTH) + 1;

  tr.setSelection(TextSelection.create(tr.doc, attributionStart));

  return true;
};

const handleEnterInQuote = (tr, paragraphType) => {
  const { $from, empty } = tr.selection;

  if (
    !empty ||
    $from.depth !== ATTRIBUTION_DEPTH ||
    !isQuote($from.node(QUOTE_DEPTH))
  ) {
    return false;
  }

  return isAttribution($from.parent)
    ? moveCursorOutOfQuote(tr, paragraphType)
    : moveCursorToAttribution(tr);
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

const moveCursorBefore = (tr, position) => {
  tr.setSelection(Selection.near(tr.doc.resolve(position), -1));

  return true;
};

const moveCursorAfter = (tr, position) => {
  tr.setSelection(Selection.near(tr.doc.resolve(position), 1));

  return true;
};

const removeEmptyBlock = (tr, $from) => {
  const blockStart = $from.before(QUOTE_DEPTH);

  tr.delete(blockStart, $from.after(QUOTE_DEPTH));

  return moveCursorBefore(tr, blockStart - 1);
};

const handleBackspaceInQuote = tr => {
  const { $from, empty } = tr.selection;

  if (!empty) {
    return false;
  }

  if (isAtBlockStartAfterQuote($from)) {
    return $from.parent.content.size === 0
      ? removeEmptyBlock(tr, $from)
      : moveCursorBefore(tr, $from.before(QUOTE_DEPTH) - 1);
  }

  if (isAtAttributionStart($from)) {
    return moveCursorBefore(tr, $from.before(ATTRIBUTION_DEPTH));
  }

  return false;
};

const handleDeleteInQuote = tr => {
  const { $from, empty } = tr.selection;

  if (!empty) {
    return false;
  }

  if (isAtQuoteTextEnd($from)) {
    return moveCursorAfter(tr, $from.after(ATTRIBUTION_DEPTH));
  }

  if (!isAtAttributionEnd($from)) {
    return false;
  }

  const quoteEnd = $from.after(QUOTE_DEPTH);

  if (quoteEnd < tr.doc.content.size) {
    moveCursorAfter(tr, quoteEnd);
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
        editor.commands.command(({ tr }) =>
          handleEnterInQuote(tr, editor.schema.nodes[EditorNodeType.PARAGRAPH])
        ),
      Backspace: ({ editor }) =>
        editor.commands.command(({ tr }) => handleBackspaceInQuote(tr)),
      Delete: ({ editor }) =>
        editor.commands.command(({ tr }) => handleDeleteInQuote(tr)),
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

          const { tr } = newState;

          for (const end of ends.toReversed()) {
            tr.insert(end, type.create());
          }

          return tr;
        },
        props: {
          decorations: state => createQuoteDecorations(state.doc, options),
        },
      }),
    ];
  },
});

export { isQuote, QUOTE_DEPTH, QuoteAttribution };
