'use client';

import Link from 'next/link';

import { useTableFocus } from '@/components/admin/ui/table/table-focus/use-table-focus';
import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { Button } from '@/components/ui/button/button';
import { getButtonClasses } from '@/components/ui/button/button-classes';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { IconSize } from '@/components/ui/icon/icon-size';

const PREVIOUS_NEXT_CLASSES = 'size-layout-44';

function PreviousNextLink({ href, icon, label }) {
  const { requestResultCountFocus } = useTableFocus();
  const arrowIcon = <AdminIcon name={icon} size={IconSize.SIZE_16} />;

  if (!href) {
    return (
      <Button
        disabled
        aria-label={label}
        className={PREVIOUS_NEXT_CLASSES}
        variant={ButtonVariant.ICON}
      >
        {arrowIcon}
      </Button>
    );
  }

  return (
    <Link
      href={href}
      aria-label={label}
      className={getButtonClasses({
        className: PREVIOUS_NEXT_CLASSES,
        variant: ButtonVariant.ICON,
      })}
      onNavigate={requestResultCountFocus}
    >
      {arrowIcon}
    </Link>
  );
}

export { PreviousNextLink };
