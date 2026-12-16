'use client';

import { useTranslations } from 'next-intl';
import { useId, useState } from 'react';

import { DeleteRowDialog } from '@/components/admin/ui/table/delete-row-dialog';
import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';
import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { IconSize } from '@/components/ui/icon/icon-size';
import { AdminMessages } from '@/lib/admin/messages';
import { deleteTypeAction } from '@/lib/news-types/delete-type-action';
import { CatalogField } from '@/lib/validation/catalog/catalog-field';

const NO_USAGE = 0;

function NewsTypeDeleteButton({ type }) {
  const t = useTranslations(AdminMessages.NEWS_TYPES.namespace);
  const reasonId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const isUsed = type.usageCount > NO_USAGE;
  const describedBy = isUsed ? reasonId : undefined;
  const ariaDisabled = isUsed ? true : undefined;

  const handleClick = () => {
    if (!isUsed) {
      setIsOpen(true);
    }
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <>
      <Button
        variant={ButtonVariant.ICON}
        aria-label={t('deleteLabel', { name: type.title })}
        aria-describedby={describedBy}
        aria-disabled={ariaDisabled}
        className="aria-disabled:cursor-default aria-disabled:opacity-45 aria-disabled:hover:border-line aria-disabled:hover:bg-transparent aria-disabled:hover:text-foreground"
        onClick={handleClick}
      >
        <AdminIcon name={AdminIconName.TRASH} size={IconSize.SIZE_18} />
      </Button>
      {isUsed ? (
        <span id={reasonId} className="sr-only">
          {t('usedBy', { count: type.usageCount })}
        </span>
      ) : null}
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
