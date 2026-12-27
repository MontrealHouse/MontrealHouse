import { useEditorState } from '@tiptap/react';
import { useTranslations } from 'next-intl';
import { Fragment, useId, useRef, useState } from 'react';

import { EditorMarkType } from '@/components/admin/ui/rich-text-editor/editor-mark-type';
import { EditorNodeType } from '@/components/admin/ui/rich-text-editor/editor-node-type';
import { LinkField } from '@/components/admin/ui/rich-text-editor/link-field';
import { ToolbarButton } from '@/components/admin/ui/rich-text-editor/toolbar-button';
import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';
import { AdminMessages } from '@/lib/admin/messages';
import { findItemForKey } from '@/lib/ui/focus';
import { getPopoverPosition } from '@/lib/ui/popover';
import { RichTextHeadingLevel } from '@/lib/validation/rich-text/rich-text-heading-level';

const TOOLBAR_ITEM_SELECTOR = '[data-toolbar-item]';
const LINK_ITEM_KEY = 'link';
const LINK_FIELD_POPUP = 'dialog';

const TOOLBAR_GROUPS = [
  [
    {
      key: 'bold',
      iconName: AdminIconName.BOLD,
      isActive: editor => editor.isActive(EditorMarkType.BOLD),
      run: chain => chain.toggleBold(),
    },
    {
      key: LINK_ITEM_KEY,
      iconName: AdminIconName.LINK,
      isActive: editor => editor.isActive(EditorMarkType.LINK),
    },
  ],
  [
    {
      key: 'heading2',
      iconName: AdminIconName.HEADING_2,
      isActive: editor =>
        editor.isActive(EditorNodeType.HEADING, {
          level: RichTextHeadingLevel.H2,
        }),
      run: chain => chain.toggleHeading({ level: RichTextHeadingLevel.H2 }),
    },
    {
      key: 'heading3',
      iconName: AdminIconName.HEADING_3,
      isActive: editor =>
        editor.isActive(EditorNodeType.HEADING, {
          level: RichTextHeadingLevel.H3,
        }),
      run: chain => chain.toggleHeading({ level: RichTextHeadingLevel.H3 }),
    },
  ],
  [
    {
      key: 'bulletList',
      iconName: AdminIconName.LIST,
      isActive: editor => editor.isActive(EditorNodeType.BULLET_LIST),
      run: chain => chain.toggleBulletList(),
    },
    {
      key: 'orderedList',
      iconName: AdminIconName.LIST_ORDERED,
      isActive: editor => editor.isActive(EditorNodeType.ORDERED_LIST),
      run: chain => chain.toggleOrderedList(),
    },
    {
      key: 'quote',
      iconName: AdminIconName.TEXT_QUOTE,
      unavailableLabelKey: 'quoteUnavailable',
      isActive: editor => editor.isActive(EditorNodeType.QUOTE),
      run: chain => chain.toggleBlockquote(),
    },
  ],
];

const TOOLBAR_ITEMS = TOOLBAR_GROUPS.flat();
const FIRST_ITEM_KEY = TOOLBAR_ITEMS[0].key;

const canSetLink = editor =>
  (!editor.state.selection.empty || editor.isActive(EditorMarkType.LINK)) &&
  editor.can().setMark(EditorMarkType.LINK);

const isItemAvailable = (editor, item) =>
  item.key === LINK_ITEM_KEY
    ? canSetLink(editor)
    : item.run(editor.can().chain()).run();

const selectToolbarState = ({ editor }) => {
  if (!editor) {
    return null;
  }

  return {
    availableItems: Object.fromEntries(
      TOOLBAR_ITEMS.map(item => [item.key, isItemAvailable(editor, item)])
    ),
    activeItems: Object.fromEntries(
      TOOLBAR_ITEMS.map(item => [item.key, item.isActive(editor)])
    ),
  };
};

function EditorToolbar({ editor }) {
  const translate = useTranslations(AdminMessages.RICH_TEXT_EDITOR.namespace);
  const [focusedKey, setFocusedKey] = useState(FIRST_ITEM_KEY);
  const linkFieldRef = useRef(null);
  const linkTriggerRef = useRef(null);
  const linkFieldId = useId();
  const [isLinkFieldOpen, setIsLinkFieldOpen] = useState(false);
  const [linkFieldPosition, setLinkFieldPosition] = useState({});
  const toolbarState = useEditorState({ editor, selector: selectToolbarState });

  const openLinkField = trigger => {
    const linkField = linkFieldRef.current;

    linkTriggerRef.current = trigger;
    linkField.showPopover();
    setLinkFieldPosition(
      getPopoverPosition({
        popoverBounds: linkField.getBoundingClientRect(),
        triggerBounds: trigger.getBoundingClientRect(),
      })
    );
  };

  const handleKeyDown = event => {
    const item = findItemForKey(event, TOOLBAR_ITEM_SELECTOR);

    if (!item) {
      return;
    }

    event.preventDefault();
    item.focus();
  };

  const renderItem = item => {
    const tabIndex = item.key === focusedKey ? 0 : -1;
    const isLinkItem = item.key === LINK_ITEM_KEY;
    const isItemActive = toolbarState?.activeItems[item.key] ?? false;
    const isUnavailable = !(toolbarState?.availableItems[item.key] ?? false);
    const ariaDisabled = isUnavailable || undefined;
    const ariaHasPopup = isLinkItem ? LINK_FIELD_POPUP : undefined;
    const ariaExpanded = isLinkItem ? isLinkFieldOpen : undefined;
    const ariaControls = isLinkItem ? linkFieldId : undefined;
    const isPressed = isLinkItem ? undefined : isItemActive;
    const labelKey =
      isUnavailable && item.unavailableLabelKey
        ? item.unavailableLabelKey
        : item.key;

    const handleClick = event => {
      if (!editor || isUnavailable) {
        return;
      }

      if (isLinkItem) {
        openLinkField(event.currentTarget);
        return;
      }

      item.run(editor.chain().focus()).run();
    };

    const handleFocus = () => {
      setFocusedKey(item.key);
    };

    return (
      <ToolbarButton
        key={item.key}
        aria-controls={ariaControls}
        aria-disabled={ariaDisabled}
        aria-expanded={ariaExpanded}
        aria-haspopup={ariaHasPopup}
        iconName={item.iconName}
        isActive={isItemActive}
        isPressed={isPressed}
        label={translate(`toolbar.${labelKey}`)}
        tabIndex={tabIndex}
        onClick={handleClick}
        onFocus={handleFocus}
      />
    );
  };

  return (
    <>
      <div
        aria-label={translate('toolbarLabel')}
        className="sticky top-0 z-1 flex flex-wrap items-center gap-layout-4 border-b border-line bg-white p-layout-8 inert:bg-grey"
        role="toolbar"
        onKeyDown={handleKeyDown}
      >
        {TOOLBAR_GROUPS.map((group, index) => (
          <Fragment key={group[0].key}>
            {index > 0 ? (
              <span
                aria-orientation="vertical"
                className="h-icon-20 w-px bg-line"
                role="separator"
              />
            ) : null}
            {group.map(renderItem)}
          </Fragment>
        ))}
      </div>
      <LinkField
        ref={linkFieldRef}
        editor={editor}
        id={linkFieldId}
        position={linkFieldPosition}
        triggerRef={linkTriggerRef}
        onOpenChange={setIsLinkFieldOpen}
      />
    </>
  );
}

export { EditorToolbar };
