import { BinotelScripts } from '@/components/layout/binotel-scripts';

import { MessengerWidget } from './messenger-widget';

const WIDGET_ID = /^[a-f0-9]{32}$/i;
const WIDGET_HOST = 'crm.g-plus.app';
const WIDGET_PATH = '/api/actions';

function getMessengerEndpoint(value) {
  const url = URL.parse(value?.trim() ?? '');

  if (
    url?.protocol !== 'https:' ||
    url.host !== WIDGET_HOST ||
    url.pathname !== WIDGET_PATH ||
    url.username ||
    url.password ||
    url.search ||
    url.hash
  ) {
    return null;
  }

  return url.href;
}

function ContactWidgets({ language }) {
  const widgetId = process.env.G_PLUS_MESSENGER_WIDGET_ID?.trim();
  const endpoint = getMessengerEndpoint(process.env.G_PLUS_MESSENGER_ENDPOINT);
  const hasMessenger = endpoint && WIDGET_ID.test(widgetId ?? '');

  return (
    <>
      <BinotelScripts />
      {hasMessenger ? (
        <MessengerWidget
          endpoint={endpoint}
          widgetId={widgetId}
          language={language.gPlusLocale}
        />
      ) : null}
    </>
  );
}

export { ContactWidgets };
