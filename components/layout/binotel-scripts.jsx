import Script from 'next/script';

const WIDGET_URL =
  /^https:\/\/widgets\.binotel\.com\/[a-z0-9_-]+\/widgets\/[a-z0-9_-]+\.js$/i;

function getBinotelScriptUrl(value) {
  return value && WIDGET_URL.test(value) ? value : null;
}

function BinotelScripts({ callbackUrl }) {
  const scriptUrls = [
    getBinotelScriptUrl(process.env.BINOTEL_CALL_TRACKING_URL),
    callbackUrl,
  ];

  return scriptUrls
    .filter(Boolean)
    .map(url => <Script key={url} src={url} strategy="afterInteractive" />);
}

export { BinotelScripts, getBinotelScriptUrl };
