'use client';

import { useTranslations } from 'next-intl';
import { useId, useState } from 'react';

import { UNAVAILABLE_ICON_ACTION_CLASS } from '@/components/admin/ui/action-classes';
import { DeleteRowButton } from '@/components/admin/ui/table/delete-row-button';
import { DeleteRowDialog } from '@/components/admin/ui/table/delete-row-dialog';
import { Tooltip } from '@/components/admin/ui/tooltip';
import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';
import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { IconSize } from '@/components/ui/icon/icon-size';
import { AdminMessages } from '@/lib/admin/messages';
import { deleteNewsAction } from '@/lib/news/delete-news-action';
import { MutationField } from '@/lib/validation/mutation-field';
import { PublishStatus } from '@/prisma/generated/enums';

function NewsRowActions({ news }) {
  const translate = useTranslations(AdminMessages.NEWS_LIST.namespace);
  const notOnSiteId = useId();
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const title = news.title ?? translate('noTitle');
  const isPublished = news.status === PublishStatus.PUBLISHED;
  const deleteBlockedReason = isPublished
    ? translate('unpublishFirst')
    : undefined;

  const handleDeleteOpen = () => {
    setIsDeleteOpen(true);
  };

  const handleDeleteClose = () => {
    setIsDeleteOpen(false);
  };

  return (
    <div className="flex items-center gap-layout-8">
      <Tooltip id={notOnSiteId} label={translate('notOnSite')}>
        <Button
          variant={ButtonVariant.ICON}
          aria-label={translate('openOnSite', { title })}
          aria-describedby={notOnSiteId}
          aria-disabled
          className={UNAVAILABLE_ICON_ACTION_CLASS}
        >
          <AdminIcon
            name={AdminIconName.ARROW_UP_RIGHT}
            size={IconSize.SIZE_18}
          />
        </Button>
      </Tooltip>
      <DeleteRowButton
        blockedReason={deleteBlockedReason}
        label={translate('delete', { title })}
        onClick={handleDeleteOpen}
      />
      {isDeleteOpen ? (
        <DeleteRowDialog
          action={deleteNewsAction}
          dialog={{
            title: translate('deleteTitle'),
            entityLabel: translate('deleteEntity', { title }),
            consequence: translate('deleteConsequence'),
          }}
          fields={
            <>
              <input type="hidden" name={MutationField.ID} value={news.id} />
              <input
                type="hidden"
                name={MutationField.VERSION}
                value={news.version}
              />
            </>
          }
          onClose={handleDeleteClose}
        />
      ) : null}
    </div>
  );
}

export { NewsRowActions };
