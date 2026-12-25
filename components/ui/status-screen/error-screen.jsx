'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

import { SITE_MAP_URL } from '@/components/home/shared/site-map/site-map-data';
import { SitePhone } from '@/components/layout/shared/site-phone';
import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { LinkButton } from '@/components/ui/link-button/link-button';
import { cn } from '@/lib/cn';
import { MOTION_REDUCED_QUERY } from '@/lib/ui/motion-query';

import { StatusScreen } from './status-screen';

import styles from './status-screen.module.css';

const STRIP_OFFSETS = [
  '0.35',
  '-0.8',
  '0.55',
  '-0.2',
  '1',
  '-0.6',
  '0.25',
  '-0.95',
];
const DUSK_PHOTO = '/images/landing/hero/hero.webp';
const STATUS_IMAGE_SIZES = '(min-width: 1024px) 50vw, 100vw';
const RETRY_DELAY_MS = 1300;

function ErrorScreen({ onRetry, retryHref }) {
  const translate = useTranslations('Errors.serverErrorPage');
  const translateContacts = useTranslations('Landing.contacts');
  const [isAligning, setIsAligning] = useState(false);
  const retryTimerRef = useRef(null);

  useEffect(() => () => window.clearTimeout(retryTimerRef.current), []);

  const handleRetry = event => {
    event.preventDefault();
    const refresh = onRetry ?? (() => window.location.reload());

    if (window.matchMedia(MOTION_REDUCED_QUERY).matches) {
      refresh();

      return;
    }

    setIsAligning(true);
    retryTimerRef.current = window.setTimeout(() => {
      setIsAligning(false);
      refresh();
    }, RETRY_DELAY_MS);
  };

  return (
    <StatusScreen
      isDark
      languageHref={retryHref}
      title={{
        label: translate('label'),
        firstLine: translate('firstLine'),
        secondLine: translate('secondLine'),
        lead: translate('lead'),
      }}
      media={
        <div className={cn(styles.dusk, isAligning && styles.aligning)}>
          <Image
            src={DUSK_PHOTO}
            alt={translate('photoAlt')}
            fill
            sizes={STATUS_IMAGE_SIZES}
            className={styles.duskImage}
          />
          <div aria-hidden="true" className={styles.strips}>
            {STRIP_OFFSETS.map((offset, index) => (
              <div
                key={offset}
                className={styles.strip}
                style={{ '--status-strip': index, '--status-offset': offset }}
              >
                <div className={styles.stripImage}>
                  <Image
                    src={DUSK_PHOTO}
                    alt=""
                    fill
                    sizes={STATUS_IMAGE_SIZES}
                    className={styles.duskImage}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      }
      footer={
        <div className="grid justify-items-start">
          <SitePhone
            className={cn(
              styles.contactPhone,
              'text-status-phone tabular-nums hover:underline focus-visible:underline'
            )}
          />
          <dl
            className={cn(
              styles.contactInfo,
              'grid w-full border-bs border-line nav-language:grid-cols-2'
            )}
          >
            <div>
              <dt className="mb-layout-4 text-status-detail text-muted uppercase">
                {translateContacts('hours.label')}
              </dt>
              <dd className="text-body-small">
                {translateContacts('hours.weekdays')}
                <br />
                {translateContacts('hours.weekends')}
              </dd>
            </div>
            <div>
              <dt className="mb-layout-4 text-status-detail text-muted uppercase">
                {translateContacts('address.label')}
              </dt>
              <dd className="text-body-small">
                <a
                  href={SITE_MAP_URL}
                  target="_blank"
                  rel="noopener"
                  className="hover:underline focus-visible:underline"
                >
                  {translateContacts('address.value')}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      }
    >
      <div className={styles.actions}>
        {retryHref ? (
          <LinkButton
            href={retryHref}
            hasArrow
            onClick={handleRetry}
            aria-busy={isAligning}
            variant={ButtonVariant.SOLID}
          >
            {translate('retry')}
          </LinkButton>
        ) : (
          <Button
            hasArrow
            isPending={isAligning}
            onClick={handleRetry}
            variant={ButtonVariant.SOLID}
          >
            {translate('retry')}
          </Button>
        )}
        <LinkButton href="/" variant={ButtonVariant.OUTLINE}>
          {translate('home')}
        </LinkButton>
      </div>
    </StatusScreen>
  );
}

export { ErrorScreen };
