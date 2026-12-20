'use client';

import { MessengerLauncher } from './messenger-launcher';
import { useMessengerChannels } from './use-messenger-channels';

function MessengerWidget({ widgetId, language }) {
  const channels = useMessengerChannels(widgetId, language);

  return channels.length > 0 ? <MessengerLauncher channels={channels} /> : null;
}

export { MessengerWidget };
