import Link from 'next/link';

import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';
import { Button } from '@/components/ui/button/button';
import { ButtonSize } from '@/components/ui/button/button-size';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { FieldFrame } from '@/components/ui/field/field-frame';
import { IconSize } from '@/components/ui/icon/icon-size';

function TableSearchField({
  clearHref,
  clearLabel,
  defaultValue,
  id,
  label,
  maxLength,
  name,
  placeholder,
  submitLabel,
}) {
  return (
    <FieldFrame className="w-full max-w-admin-search" id={id} label={label}>
      <div className="flex min-h-layout-44 border border-overlay bg-white text-foreground has-[input:focus-visible]:outline-(length:--focus-ring-width) has-[input:focus-visible]:outline-offset-(--focus-ring-offset) has-[input:focus-visible]:outline-[color:var(--focus-ring-color,currentColor)] has-[input:focus-visible]:outline-solid">
        <input
          id={id}
          name={name}
          type="search"
          defaultValue={defaultValue}
          maxLength={maxLength}
          placeholder={placeholder}
          className="min-w-0 flex-1 bg-transparent px-layout-16 text-functional text-foreground placeholder:text-muted focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        {clearHref ? (
          <Link
            href={clearHref}
            aria-label={clearLabel}
            className="inline-grid size-layout-44 shrink-0 place-items-center text-muted transition-colors duration-control ease-smooth hover:text-foreground"
          >
            <AdminIcon name={AdminIconName.CLOSE} size={IconSize.SIZE_18} />
          </Link>
        ) : null}
        <Button
          type="submit"
          size={ButtonSize.SMALL}
          variant={ButtonVariant.SOLID}
        >
          {submitLabel}
        </Button>
      </div>
    </FieldFrame>
  );
}

export { TableSearchField };
