import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';

import { OUTLINE_ACTION_CLASS } from '@/components/admin/ui/action-classes';
import { EditorMarkType } from '@/components/admin/ui/rich-text-editor/editor-mark-type';
import { Button } from '@/components/ui/button/button';
import { ButtonSize } from '@/components/ui/button/button-size';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Input } from '@/components/ui/input/input';
import { AdminMessages } from '@/lib/admin/messages';
import {
  closeOnViewportChange,
  POPOVER_MAX_INLINE_SIZE,
  POPOVER_OPEN_STATE,
} from '@/lib/ui/popover';
import { getHrefRefusal } from '@/lib/validation/rich-text/rich-text-href-policy';

const ENTER_KEY = 'Enter';

function LinkField({ editor, id, onOpenChange, position, ref, triggerRef }) {
  const translate = useTranslations(AdminMessages.RICH_TEXT_EDITOR.namespace);
  const inputRef = useRef(null);
  const [href, setHref] = useState('');
  const [refusalKey, setRefusalKey] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isOnLink, setIsOnLink] = useState(false);
  const errorText = refusalKey ? translate(`link.${refusalKey}`) : undefined;
  const style = { maxInlineSize: POPOVER_MAX_INLINE_SIZE, ...position };

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    return closeOnViewportChange({
      popover: ref.current,
      trigger: triggerRef.current,
    });
  }, [isOpen, ref, triggerRef]);

  const handleToggle = event => {
    const isNowOpen = event.newState === POPOVER_OPEN_STATE;

    setIsOpen(isNowOpen);
    onOpenChange(isNowOpen);

    if (!isNowOpen) {
      return;
    }

    const currentHref = editor.getAttributes(EditorMarkType.LINK).href ?? '';

    setHref(currentHref);
    setRefusalKey(null);
    setIsOnLink(Boolean(currentHref));
    inputRef.current.focus();
  };

  const closeIntoText = changeLink => {
    const isChanged = changeLink(
      editor.chain().focus().extendMarkRange(EditorMarkType.LINK)
    ).run();

    if (isChanged) {
      ref.current.hidePopover();
    }
  };

  const handleApply = () => {
    const trimmedHref = href.trim();
    const refusal = getHrefRefusal(trimmedHref);

    if (refusal) {
      setRefusalKey(refusal);
      return;
    }

    closeIntoText(chain => chain.setLink({ href: trimmedHref }));
  };

  const handleRemove = () => {
    closeIntoText(chain => chain.unsetLink());
  };

  const handleChange = event => {
    setHref(event.target.value);
    setRefusalKey(null);
  };

  const handleKeyDown = event => {
    if (event.key !== ENTER_KEY) {
      return;
    }

    event.preventDefault();
    handleApply();
  };

  return (
    <div
      ref={ref}
      aria-label={translate('link.label')}
      className="fixed inset-auto m-0 w-admin-link-field flex-col gap-layout-12 border border-line bg-white p-layout-12 text-foreground shadow-floating open:flex"
      id={id}
      popover="auto"
      role="dialog"
      style={style}
      onToggle={handleToggle}
    >
      <Input
        ref={inputRef}
        errorText={errorText}
        helperText={translate('link.helper')}
        label={translate('link.label')}
        type="text"
        value={href}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
      />
      <div className="flex gap-layout-8">
        <Button
          variant={ButtonVariant.OUTLINE}
          size={ButtonSize.SMALL}
          className={OUTLINE_ACTION_CLASS}
          onClick={handleApply}
        >
          {translate('link.apply')}
        </Button>
        {isOnLink ? (
          <Button
            variant={ButtonVariant.OUTLINE}
            size={ButtonSize.SMALL}
            className={OUTLINE_ACTION_CLASS}
            onClick={handleRemove}
          >
            {translate('link.remove')}
          </Button>
        ) : null}
      </div>
    </div>
  );
}

export { LinkField };
