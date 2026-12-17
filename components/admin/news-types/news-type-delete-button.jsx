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
  const t = useTranslations(AdminMessages.NEWS_TYPES.namespace);
  const [isOpen, setIsOpen] = useState(false);
  const isUsed = type.usageCount > NO_USAGE;
  const blockedReason = isUsed
    ? t('usedBy', { count: type.usageCount })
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
        label={t('deleteLabel', { name: type.title })}
        onClick={handleOpen}
      />
      {isOpen ? (
        <DeleteRowDialog
          action={deleteTypeAction}
          dialog={{
            title: t('deleteTitle'),
            entityLabel: t('typeName', { name: type.title }),
            consequence: t('deleteConsequence'),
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
