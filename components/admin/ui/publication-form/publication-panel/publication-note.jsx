import { useTranslations } from 'next-intl';

import { PANEL_NOTE_CLASS } from '@/components/admin/ui/panel-note-class';
import { PublicationBlocker } from '@/components/admin/ui/publication-form/publication-panel/publication-blocker';
import { PublicationState } from '@/components/admin/ui/publication-form/publication-panel/publication-state';
import { AdminMessages } from '@/lib/admin/messages';

const NOTE_KEYS = new Set([
  PublicationState.NEW,
  PublicationState.CHANGED,
  ...Object.values(PublicationBlocker),
]);

function PublicationNote({ blocker = null, id, state }) {
  const translate = useTranslations(AdminMessages.PUBLICATION.namespace);
  const noteKey = blocker ?? state;

  if (!NOTE_KEYS.has(noteKey)) {
    return null;
  }

  return (
    <p id={id} className={PANEL_NOTE_CLASS}>
      {translate(`note.${noteKey}`)}
    </p>
  );
}

export { PublicationNote };
