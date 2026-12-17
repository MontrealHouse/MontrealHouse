'use client';

import { useId } from 'react';

import { DESTRUCTIVE_ICON_ACTION_CLASS } from '@/components/admin/ui/action-classes';
import { Tooltip } from '@/components/admin/ui/tooltip';
import { TooltipAlign } from '@/components/admin/ui/tooltip-align';
import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';
import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { IconSize } from '@/components/ui/icon/icon-size';

function DeleteRowButton({ blockedReason, label, onClick }) {
  const reasonId = useId();
  const isBlocked = Boolean(blockedReason);

  if (!isBlocked) {
    return (
      <Button
        variant={ButtonVariant.ICON}
        aria-label={label}
        className={DESTRUCTIVE_ICON_ACTION_CLASS}
        onClick={onClick}
      >
        <AdminIcon name={AdminIconName.TRASH} size={IconSize.SIZE_18} />
      </Button>
    );
  }

  return (
    <Tooltip align={TooltipAlign.END} id={reasonId} label={blockedReason}>
      <Button
        variant={ButtonVariant.ICON}
        aria-label={label}
        aria-describedby={reasonId}
        aria-disabled
        className={DESTRUCTIVE_ICON_ACTION_CLASS}
      >
        <AdminIcon name={AdminIconName.TRASH} size={IconSize.SIZE_18} />
      </Button>
    </Tooltip>
  );
}

export { DeleteRowButton };
