import { BinotelScripts } from '@/components/layout/binotel-scripts';

import { MessengerWidget } from './messenger-widget';

const WIDGET_ID = /^[a-f0-9]{32}$/i;

function ContactWidgets({ language }) {
  const widgetId = process.env.G_PLUS_MESSENGER_WIDGET_ID?.trim();
  const hasMessenger = WIDGET_ID.test(widgetId ?? '');

  return (
    <>
      <BinotelScripts />
      {hasMessenger ? (
        <MessengerWidget widgetId={widgetId} language={language.gPlusLocale} />
      ) : null}
    </>
  );
}

export { ContactWidgets };
