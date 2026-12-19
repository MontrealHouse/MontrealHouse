'use client';

import { cn } from '@/lib/cn';

import { NewsEmptyMessage } from './news-empty-message';
import { NewsEmptyPhoto } from './news-empty-photo';
import { useNewsEmptyEntrance } from './use-news-empty-entrance';

import styles from './news-empty.module.css';

const PANEL_CLASS = cn(
  styles.panel,
  'flex flex-col md:border md:border-be-0 md:border-line-strong'
);

function NewsEmpty({ socialLabel, text, title }) {
  const frameRef = useNewsEmptyEntrance();

  return (
    <div
      ref={frameRef}
      className={cn(
        styles.frame,
        'relative grid border border-be-0 border-line-strong md:grid-cols-2 md:gap-gutter md:border-0'
      )}
    >
      <div
        className={cn(
          PANEL_CLASS,
          'items-start px-layout-16 pt-layout-24 md:px-layout-24 md:pb-layout-16 lg:px-layout-36 lg:pt-layout-36 lg:pb-layout-24 xl:px-layout-48 xl:pt-layout-48 xl:pb-layout-32'
        )}
      >
        <NewsEmptyMessage socialLabel={socialLabel} text={text} title={title} />
      </div>
      <div
        className={cn(
          PANEL_CLASS,
          'px-layout-16 pt-layout-24 md:pt-layout-16 lg:px-layout-24 lg:pt-layout-24 xl:px-layout-32 xl:pt-layout-32'
        )}
      >
        <NewsEmptyPhoto />
      </div>
    </div>
  );
}

export { NewsEmpty };
