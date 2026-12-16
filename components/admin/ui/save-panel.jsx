import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useId } from 'react';

import {
  PRIMARY_ACTION_CLASS,
  TEXT_ACTION_CLASSES,
} from '@/components/admin/ui/action-classes';
import { Button } from '@/components/ui/button/button';
import { ButtonSize } from '@/components/ui/button/button-size';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { AdminMessages } from '@/lib/admin/messages';

const NO_DATES = [];

const CANCEL_LINK_CLASSES = `${TEXT_ACTION_CLASSES} self-start`;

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
      className="flex w-full flex-col gap-layout-24 border border-line p-layout-24 lg:w-80 lg:shrink-0"
    >
      <h2 id={titleId} className="text-panel-title text-foreground">
        {title}
      </h2>
      {children}
      <div className="flex flex-col gap-layout-12">
        <Button
          variant={ButtonVariant.SOLID}
          size={ButtonSize.SMALL}
          className={PRIMARY_ACTION_CLASS}
          type="submit"
          form={formId}
          isPending={isPending}
          disabled={isSaveDisabled}
        >
          {saveLabel}
        </Button>
        <Link href={cancelHref} className={CANCEL_LINK_CLASSES}>
          {translate('cancel')}
        </Link>
      </div>
      {dates.length > 0 ? (
        <dl className="flex flex-col gap-layout-8 text-functional">
          {dates.map(({ by, key, label, value }) => (
            <div key={key}>
              <dt className="text-muted">{label}</dt>
              <dd className="text-foreground">{value}</dd>
              {by ? <dd className="text-fine text-muted">{by}</dd> : null}
            </div>
          ))}
        </dl>
      ) : null}
    </aside>
  );
}

export { SavePanel };
