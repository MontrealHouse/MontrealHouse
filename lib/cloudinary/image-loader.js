import { Origin } from '@/lib/cloudinary/origin';

const AUTO_QUALITY = 'auto';

const toImageLoader =
  cloudName =>
  ({ src, width, quality = AUTO_QUALITY }) => {
    const transformations = `f_auto,q_${quality},c_limit,w_${width}`;

    return `${Origin.DELIVERY}/${cloudName}/image/upload/${transformations}/${encodeURI(src)}`;
  };

export { toImageLoader };
