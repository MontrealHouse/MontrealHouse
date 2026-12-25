import { useTranslations } from 'next-intl';
import { useId } from 'react';

import { PRIMARY_ACTION_CLASS } from '@/components/admin/ui/action-classes';
import { PANEL_NOTE_CLASS } from '@/components/admin/ui/panel-note-class';
import { RecordDates } from '@/components/admin/ui/record-dates';
import { Button } from '@/components/ui/button/button';
import { ButtonSize } from '@/components/ui/button/button-size';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { AdminMessages } from '@/lib/admin/messages';
import { cn } from '@/lib/cn';

const NO_DATES = [];

function SavePanel({
  conflict,
  dates = NO_DATES,
  formId,
  isPending,
  isSaveDisabled = false,
  note,
  progress,
  result,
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
      {note ? <p className="text-functional text-foreground">{note}</p> : null}
      <div className="flex flex-col">
        <div role="status">
          {progress ? (
            <p className="mb-layout-24 text-functional text-muted">
              {progress}
            </p>
          ) : null}
          {conflict ? <div className="mb-layout-24">{conflict}</div> : null}
          {result ? (
            <div className={cn('mb-layout-24', PANEL_NOTE_CLASS)}>{result}</div>
          ) : null}
        </div>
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
      </div>
      <RecordDates rows={dates} />
    </aside>
  );
}

export { SavePanel };
