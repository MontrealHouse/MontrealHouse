import { getTranslations } from 'next-intl/server';

import {
  BinotelScripts,
  getBinotelScriptUrl,
} from '@/components/layout/binotel-scripts';

import { ContactDock } from './contact-dock';

import './binotel.css';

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

async function ContactWidgets({ language }) {
  const callbackUrl = getBinotelScriptUrl(process.env.BINOTEL_CALLBACK_URL);
  const widgetId = process.env.G_PLUS_MESSENGER_WIDGET_ID?.trim();
  const endpoint = getMessengerEndpoint(process.env.G_PLUS_MESSENGER_ENDPOINT);
  const hasGPlus = endpoint && WIDGET_ID.test(widgetId ?? '');
  const messengerEndpoint = hasGPlus ? endpoint : null;
  const messengerWidgetId = hasGPlus ? widgetId : null;

  const translate = await getTranslations({
    locale: language.code,
    namespace: 'Landing.contacts.form',
  });

  return (
    <>
      <BinotelScripts callbackUrl={callbackUrl} />
      <ContactDock
        endpoint={messengerEndpoint}
        widgetId={messengerWidgetId}
        hasCallback={Boolean(callbackUrl)}
        callbackLabel={translate('requestCall')}
        phoneLabel={translate('phone')}
        language={language.gPlusLocale}
      />
    </>
  );
}

export { ContactWidgets };
