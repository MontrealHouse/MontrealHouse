'use client';

import { SiteMap } from '@/components/home/shared/site-map/site-map';
import { cn } from '@/lib/cn';

import { LocationDiagram } from './location-diagram';

import styles from './location-map.module.css';

function LocationMap({ fallbackFocusId, labels, locale }) {
  return (
    <figure
      className={cn(
        styles.frame,
        'flex min-w-0 flex-col lg:col-span-4 lg:col-start-5'
      )}
    >
      <SiteMap
        className={styles.map}
        fallbackFocusId={fallbackFocusId}
        labels={labels}
        locale={locale}
      >
        <LocationDiagram labels={labels} />
      </SiteMap>
    </figure>
  );
}

export { LocationMap };
