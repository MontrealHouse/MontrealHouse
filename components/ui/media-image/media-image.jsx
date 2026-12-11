'use client';

import Image from 'next/image';
import { useState } from 'react';

import { useMediaConfig } from '@/components/ui/media-image/media-config-provider';
import { toImageLoader } from '@/lib/cloudinary/image-loader';

function MediaImage({ alt, fallback = null, fill = false, image, ...props }) {
  const config = useMediaConfig();
  const [failedPublicId, setFailedPublicId] = useState(null);
  const cloudName = config?.cloudName;

  if (!cloudName || failedPublicId === image.publicId) {
    return fallback;
  }

  const size = fill ? {} : { width: image.width, height: image.height };
  const handleError = () => setFailedPublicId(image.publicId);

  return (
    <Image
      {...props}
      {...size}
      alt={alt}
      fill={fill}
      loader={toImageLoader(cloudName)}
      onError={handleError}
      src={image.publicId}
    />
  );
}

export { MediaImage };
