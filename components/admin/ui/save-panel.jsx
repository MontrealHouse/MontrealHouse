import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useId } from 'react';

import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { AdminMessages } from '@/lib/admin/messages';

const NO_DATES = [];

function SavePanel({
  cancelHref,
  children,
  dates = NO_DATES,
  formId,
  isPending,
  isSaveDisabled = false,
  title,
}) {
  const translate = useTranslations(AdminMessages.FORM.namespace);
  const titleId = useId();
  const saveLabel = isPending ? translate('saving') : translate('save');

  return (
    <aside
      aria-labelledby={titleId}
      className="flex w-full flex-col gap-4 border p-4 lg:w-80 lg:shrink-0"
    >
      <h2 id={titleId}>{title}</h2>
      {children}
      <Button
        variant={ButtonVariant.OUTLINE}
        type="submit"
        form={formId}
        isPending={isPending}
        disabled={isSaveDisabled}
      >
        {saveLabel}
      </Button>
      <Link href={cancelHref} className="self-start underline">
        {translate('cancel')}
      </Link>
      {dates.length > 0 ? (
        <dl className="flex flex-col gap-2">
          {dates.map(({ key, label, value }) => (
            <div key={key}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
    </aside>
  );
}

export { SavePanel };
