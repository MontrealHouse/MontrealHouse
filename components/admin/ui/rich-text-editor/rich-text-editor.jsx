'use client';

import { EditorContent, useEditor } from '@tiptap/react';
import { useTranslations } from 'next-intl';
import { useMemo, useState } from 'react';

import { createEditorExtensions } from '@/components/admin/ui/rich-text-editor/editor-extensions';
import { EditorNodeType } from '@/components/admin/ui/rich-text-editor/editor-node-type';
import { EditorToolbar } from '@/components/admin/ui/rich-text-editor/editor-toolbar';
import { fromEditorDocument } from '@/components/admin/ui/rich-text-editor/from-editor-document';
import { toEditorDocument } from '@/components/admin/ui/rich-text-editor/to-editor-document';
import { getFieldDescription } from '@/components/ui/field-description';
import { FieldFrame } from '@/components/ui/field/field-frame';
import { useControlId } from '@/components/ui/use-control-id';
import { AdminMessages } from '@/lib/admin/messages';
import { cn } from '@/lib/cn';

import styles from './rich-text-editor.module.css';

const isOneEmptyParagraph = doc =>
  doc.childCount === 1 &&
  doc.firstChild.type.name === EditorNodeType.PARAGRAPH &&
  doc.firstChild.content.size === 0;

function RichTextEditor({
  errorText,
  helperText,
  id,
  label,
  lang,
  onChange,
  placeholder,
  requirementLabel,
  value = null,
}) {
  const translate = useTranslations(AdminMessages.RICH_TEXT_EDITOR.namespace);
  const controlId = useControlId(id);
  const [extensions] = useState(() =>
    createEditorExtensions({
      attributionPlaceholder: translate('quote.attributionPlaceholder'),
      emptyQuoteHint: translate('quote.emptyHint'),
    })
  );
  const [initialContent] = useState(() => toEditorDocument(value));
  const { descriptionIds, labelId } = getFieldDescription({
    errorText,
    helperText,
    id: controlId,
  });
  const placeholderText = placeholder ?? translate('placeholder');
  const isInvalid = Boolean(errorText);
  const [isEmpty, setIsEmpty] = useState(
    () => value === null || value.length === 0
  );
  const editorProps = useMemo(() => {
    const attributes = {
      'aria-labelledby': labelId,
      'aria-multiline': 'true',
      class: cn(
        styles.content,
        'p-layout-20 text-article text-foreground focus-visible:outline-none inert:text-muted'
      ),
    };

    if (isEmpty) {
      attributes['aria-placeholder'] = placeholderText;
    }

    if (descriptionIds) {
      attributes['aria-describedby'] = descriptionIds;
    }

    if (isInvalid) {
      attributes['aria-invalid'] = 'true';
    }

    if (lang) {
      attributes.lang = lang;
    }

    return { attributes };
  }, [descriptionIds, isEmpty, isInvalid, labelId, lang, placeholderText]);

  function handleUpdate({ editor: changedEditor }) {
    setIsEmpty(isOneEmptyParagraph(changedEditor.state.doc));
    onChange(fromEditorDocument(changedEditor.getJSON()));
  }

  const editor = useEditor({
    content: initialContent,
    editorProps,
    extensions,
    immediatelyRender: false,
    onUpdate: handleUpdate,
  });

  return (
    <FieldFrame
      errorText={errorText}
      helperText={helperText}
      id={controlId}
      isFormField={false}
      label={label}
      requirementLabel={requirementLabel}
    >
      <div
        className={cn(
          'border border-line bg-white transition-colors duration-control ease-smooth focus-within:border-primary hover:border-muted inert:bg-grey has-[[contenteditable]:focus-visible]:outline-(length:--focus-ring-width) has-[[contenteditable]:focus-visible]:outline-offset-(--focus-ring-offset) has-[[contenteditable]:focus-visible]:outline-[color:var(--focus-ring-color,currentColor)] has-[[contenteditable]:focus-visible]:outline-solid',
          isInvalid &&
            'border-s-3 border-primary focus-within:border-primary hover:border-primary'
        )}
      >
        <EditorToolbar editor={editor} />
        <div className="relative">
          <EditorContent className="grid min-h-admin-editor" editor={editor} />
          {isEmpty ? (
            <p
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 p-layout-20 text-article text-muted"
            >
              {placeholderText}
            </p>
          ) : null}
        </div>
      </div>
    </FieldFrame>
  );
}

export { RichTextEditor };
