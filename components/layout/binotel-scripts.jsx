import Script from 'next/script';

const WIDGET_URL =
  /^https:\/\/widgets\.binotel\.com\/[a-z0-9_-]+\/widgets\/[a-z0-9_-]+\.js$/i;

function BinotelScripts() {
  const scriptUrls = [
    process.env.BINOTEL_CALL_TRACKING_URL,
    process.env.BINOTEL_CALLBACK_URL,
  ];

  return scriptUrls
    .filter(url => url && WIDGET_URL.test(url))
    .map(url => <Script key={url} src={url} strategy="afterInteractive" />);
}

export { BinotelScripts };
