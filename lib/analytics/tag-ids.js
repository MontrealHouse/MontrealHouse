const GA4_ID = /^G-[A-Z0-9]+$/;
const GOOGLE_ADS_ID = /^AW-[0-9]+$/;
const META_PIXEL_ID = /^[0-9]+$/;

function readId(value, format) {
  const id = value?.trim();

  return id && format.test(id) ? id : undefined;
}

const googleTagIds = [
  readId(process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID, GA4_ID),
  readId(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID, GOOGLE_ADS_ID),
].filter(Boolean);

const metaPixelId = readId(
  process.env.NEXT_PUBLIC_META_PIXEL_ID,
  META_PIXEL_ID
);

export { googleTagIds, metaPixelId };
