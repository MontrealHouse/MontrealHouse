'use client';

import { useEffect, useRef, useState } from 'react';

import { cn } from '@/lib/cn';
import { usePathname } from '@/lib/i18n/navigation';
import { HOME_HREF } from '@/lib/site/navigation';

import styles from './site-header.module.css';

function SiteHeaderFrame({ children }) {
  const pathname = usePathname();
  const scrollMarkerRef = useRef(null);
  const [isSolid, setIsSolid] = useState(false);
  const [isHeroVisible, setIsHeroVisible] = useState(true);

  useEffect(() => {
    if (typeof IntersectionObserver !== 'function') {
      return undefined;
    }

    const scrollMarker = scrollMarkerRef.current;
    const hero = document.querySelector(`main #${HOME_HREF.hash}`);
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (target === scrollMarker) {
          setIsSolid(!isIntersecting);
        } else {
          setIsHeroVisible(isIntersecting);
        }
      }
    });

    observer.observe(scrollMarker);
    if (hero) {
      observer.observe(hero);
    }

    return () => observer.disconnect();
  }, [pathname]);

  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-s-0 inset-bs-0 size-layout-8"
        ref={scrollMarkerRef}
      />
      <header
        className={cn(
          styles.header,
          'sticky inset-bs-0 z-50 h-header border-be border-transparent text-brown transition-[background-color,border-color,backdrop-filter] duration-control ease-smooth data-[solid=true]:border-brown/15 data-[solid=true]:bg-grey/90 data-[solid=true]:backdrop-blur-[14px]'
        )}
        data-hero-visible={pathname === HOME_HREF.pathname && isHeroVisible}
        data-solid={pathname !== HOME_HREF.pathname || isSolid}
      >
        <div className="site-container flex h-full items-center justify-between gap-layout-16 px-(--page-padding)">
          {children}
        </div>
      </header>
    </>
  );
}

export { SiteHeaderFrame };
