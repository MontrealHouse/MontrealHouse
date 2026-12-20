import Script from 'next/script';

import { googleTagIds, metaPixelId } from './tag-ids';

function readScriptUrl(value, origin, pathname) {
  const url = URL.parse(value?.trim() ?? '');

  if (
    url?.origin !== origin ||
    url.pathname !== pathname ||
    url.username ||
    url.password ||
    url.search ||
    url.hash
  ) {
    return null;
  }

  return url;
}

function GoogleTag() {
  const [primaryId] = googleTagIds;

  if (!primaryId) {
    return null;
  }

  const scriptUrl = readScriptUrl(
    process.env.GOOGLE_TAG_SCRIPT_URL,
    'https://www.googletagmanager.com',
    '/gtag/js'
  );

  if (!scriptUrl) {
    return null;
  }

  scriptUrl.searchParams.set('id', primaryId);

  return (
    <>
      <Script id="google-tag-config" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          window.gtag = function () { window.dataLayer.push(arguments); };
          window.gtag('js', new Date());
          ${googleTagIds.map(id => `window.gtag('config', ${JSON.stringify(id)});`).join('\n')}
        `}
      </Script>
      <Script src={scriptUrl.href} strategy="afterInteractive" />
    </>
  );
}

function MetaPixel() {
  if (!metaPixelId) {
    return null;
  }

  const scriptUrl = readScriptUrl(
    process.env.META_PIXEL_SCRIPT_URL,
    'https://connect.facebook.net',
    '/en_US/fbevents.js'
  );

  if (!scriptUrl) {
    return null;
  }

  return (
    <>
      <Script id="meta-pixel-config" strategy="afterInteractive">
        {`
          if (!window.fbq) {
            const pixel = function () {
              if (pixel.callMethod) {
                pixel.callMethod.apply(pixel, arguments);
              } else {
                pixel.queue.push(arguments);
              }
            };
            pixel.push = pixel;
            pixel.loaded = true;
            pixel.version = '2.0';
            pixel.queue = [];
            window.fbq = pixel;
            window._fbq = window._fbq || pixel;
          }
          window.fbq('init', ${JSON.stringify(metaPixelId)});
          window.fbq('track', 'PageView');
        `}
      </Script>
      <Script src={scriptUrl.href} strategy="afterInteractive" />
    </>
  );
}

function AnalyticsTags() {
  return (
    <>
      <GoogleTag />
      <MetaPixel />
    </>
  );
}

export { AnalyticsTags };
