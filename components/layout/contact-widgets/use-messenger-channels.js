import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const CHANNEL_SELECTOR =
  '#r-emb a.select-item[href]:not(.callback-button-open, .chat-widget-open)';
const PAGE_PLACEHOLDER = /%7Bcurrent_url%7D|\{current_url\}/gi;
const CHANNEL_PROTOCOLS = new Set([
  'https:',
  'tg:',
  'viber:',
  'fb-messenger:',
  'whatsapp:',
]);

function getChannels(markup, pageUrl) {
  const template = document.createElement('template');

  // Read only linked channels from the inert template. Its scripts and styles
  // are never mounted or evaluated.
  template.innerHTML = markup;

  const channels = new Map();

  for (const link of template.content.querySelectorAll(CHANNEL_SELECTOR)) {
    const label = link.textContent.trim();
    const target = link
      .getAttribute('href')
      .replace(PAGE_PLACEHOLDER, encodeURIComponent(pageUrl));
    try {
      const url = new URL(target);

      if (label && CHANNEL_PROTOCOLS.has(url.protocol)) {
        channels.set(url.href, {
          href: url.href,
          label: /^facebook messenger$/i.test(label) ? 'Facebook' : label,
          isWeb: url.protocol === 'https:',
        });
      }
    } catch {
      // A channel needs an absolute URL.
    }
  }

  return [...channels.values()];
}

async function loadChannels({ endpoint, widgetId, language, signal }) {
  const { origin, pathname } = window.location;
  const pageUrl = origin + pathname;
  const response = await fetch(endpoint, {
    method: 'POST',
    body: new URLSearchParams({
      action: 'get-callback-widget',
      lang: language,
      token: widgetId,
      session_key: '',
      url: pageUrl,
    }),
    credentials: 'omit',
    signal,
  });

  if (!response.ok) {
    return [];
  }

  const data = await response.json();

  return data.success === true && typeof data.html === 'string'
    ? getChannels(data.html, pageUrl)
    : [];
}

function useMessengerChannels({ endpoint, widgetId, language }) {
  const pathname = usePathname();
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!endpoint || !widgetId) {
      return;
    }

    const request = new AbortController();

    loadChannels({ endpoint, widgetId, language, signal: request.signal })
      .then(channels => {
        if (!request.signal.aborted) {
          setResult({ endpoint, widgetId, language, pathname, channels });
        }
      })
      .catch(() => {
        // The dock uses its fallback links when the CRM is unavailable.
      });

    return () => request.abort();
  }, [endpoint, widgetId, language, pathname]);

  return result?.endpoint === endpoint &&
    result.widgetId === widgetId &&
    result.language === language &&
    result.pathname === pathname
    ? result.channels
    : [];
}

export { useMessengerChannels };
