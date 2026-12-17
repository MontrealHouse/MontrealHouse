'use client';

import Link from 'next/link';

import { OUTLINE_ACTION_CLASS } from '@/components/admin/ui/action-classes';
import { useTableFocus } from '@/components/admin/ui/table/table-focus/use-table-focus';
import { getButtonClasses } from '@/components/ui/button/button-classes';
import { ButtonSize } from '@/components/ui/button/button-size';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { cn } from '@/lib/cn';

const PAGE_LINK_CLASSES = 'min-w-layout-44 justify-center px-layout-8';
const OTHER_PAGE_CLASSES = cn(PAGE_LINK_CLASSES, OUTLINE_ACTION_CLASS);

function PageNumberLink({ href, isCurrent, label, number }) {
  const { requestResultCountFocus } = useTableFocus();
  const ariaCurrent = isCurrent ? 'page' : undefined;
  const variant = isCurrent ? ButtonVariant.SOLID : ButtonVariant.OUTLINE;
  const pageClassName = isCurrent ? PAGE_LINK_CLASSES : OTHER_PAGE_CLASSES;

  return (
    <Link
      href={href}
      aria-current={ariaCurrent}
      aria-label={label}
      className={getButtonClasses({
        className: pageClassName,
        size: ButtonSize.SMALL,
        variant,
      })}
      onNavigate={requestResultCountFocus}
    >
      {number}
    </Link>
  );
}

export { PageNumberLink };
