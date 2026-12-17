'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';

import { DeleteRowButton } from '@/components/admin/ui/table/delete-row-button';
import { DeleteRowDialog } from '@/components/admin/ui/table/delete-row-dialog';
import { AdminMessages } from '@/lib/admin/messages';
import { deleteTypeAction } from '@/lib/news-types/delete-type-action';
import { CatalogField } from '@/lib/validation/catalog/catalog-field';

const NO_USAGE = 0;

function NewsTypeDeleteButton({ type }) {
  const translate = useTranslations(AdminMessages.NEWS_TYPES.namespace);
  const [isOpen, setIsOpen] = useState(false);
  const isUsed = type.usageCount > NO_USAGE;
  const blockedReason = isUsed
    ? translate('usedBy', { count: type.usageCount })
    : undefined;

  const handleOpen = () => {
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <>
      <DeleteRowButton
        blockedReason={blockedReason}
        label={translate('deleteLabel', { name: type.title })}
        onClick={handleOpen}
      />
      {isOpen ? (
        <DeleteRowDialog
          action={deleteTypeAction}
          dialog={{
            title: translate('deleteTitle'),
            entityLabel: translate('typeName', { name: type.title }),
            consequence: translate('deleteConsequence'),
          }}
          fields={
            <input type="hidden" name={CatalogField.ID} value={type.id} />
          }
          onClose={handleClose}
        />
      ) : null}
    </>
  );
}

export { NewsTypeDeleteButton };
