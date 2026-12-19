import { getTranslations } from 'next-intl/server';
import Image from 'next/image';

import { SiteNavigation } from '@/components/layout/shared/site-navigation';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { LinkButton } from '@/components/ui/link-button/link-button';
import { cn } from '@/lib/cn';
import { getEnabledLocale } from '@/lib/i18n/locales';
import { Link } from '@/lib/i18n/navigation';
import { APARTMENTS_HREF } from '@/lib/site/navigation';

import { StatusPath } from './status-path';
import { StatusScreen } from './status-screen';

import styles from './status-screen.module.css';

const LOUVRE_PANELS = 9;
const LOUVRE_WIDTH = 1 / LOUVRE_PANELS;
const STATUS_IMAGE_SIZES = '(min-width: 1024px) 50vw, 100vw';

async function NotFoundScreen({ locale, requestedPath }) {
  const [translate, contacts, landing] = await Promise.all([
    getTranslations({ locale, namespace: 'Errors.notFoundPage' }),
    getTranslations({ locale, namespace: 'Landing.contacts' }),
    getTranslations({ locale, namespace: 'Landing' }),
  ]);

  const [, prefix] = requestedPath?.split('/') ?? [];
  const languageHref = getEnabledLocale(prefix)
    ? requestedPath.slice(prefix.length + 1) || '/'
    : requestedPath;

  return (
    <StatusScreen
      languageHref={languageHref}
      title={{
        label: translate('label'),
        firstLine: translate('firstLine'),
        secondLine: translate('secondLine'),
        lead: translate('lead'),
      }}
      media={
        <div className={styles.facade}>
          <Image
            src="/images/status/facade.webp"
            alt={translate('photoAlt')}
            fill
            preload
            sizes={STATUS_IMAGE_SIZES}
            className={styles.facadeImage}
          />
          <svg
            className={styles.digits}
            viewBox="0 0 1000 423"
            aria-hidden="true"
          >
            <defs>
              <mask
                id="status-digits-mask"
                maskUnits="userSpaceOnUse"
                width="1000"
                height="423"
              >
                <rect width="1000" height="423" fill="white" />
                <text
                  x="-18.54 320.65 660.68"
                  y="423"
                  fontSize="566.82"
                  fill="black"
                >
                  404
                </text>
              </mask>
              <clipPath id="status-louvre" clipPathUnits="objectBoundingBox">
                {Array.from({ length: LOUVRE_PANELS }, (_, index) => (
                  <rect
                    key={index}
                    x={index * LOUVRE_WIDTH}
                    width={LOUVRE_WIDTH}
                    height="1"
                    className={styles.louvrePanel}
                    style={{ '--status-panel': index }}
                  />
                ))}
              </clipPath>
            </defs>
            <rect
              width="1000"
              height="423"
              fill="var(--color-background)"
              mask="url(#status-digits-mask)"
            />
          </svg>
        </div>
      }
      footer={
        <SiteNavigation
          label={translate('sections')}
          heading={
            <p className="mb-layout-4 text-status-detail text-muted uppercase">
              {translate('sections')}
            </p>
          }
          isNumbered
          listClassName={cn(
            styles.links,
            'grid border-bs border-line nav-language:grid-cols-2'
          )}
          linkClassName="flex min-h-layout-36 items-baseline gap-layout-12 border-be border-line py-layout-8 text-body-small font-semibold hover:underline focus-visible:underline"
        />
      }
    >
      <dl className={cn(styles.plate, 'w-full border-bs border-line')}>
        <div
          className={cn(styles.plateRow, 'grid min-w-0 border-be border-line')}
        >
          <dt className="text-status-detail text-muted uppercase">
            {translate('requested')}
          </dt>
          <dd className="min-w-0 text-status-address text-muted">
            <StatusPath requestedPath={requestedPath} />
          </dd>
        </div>
        <div
          className={cn(styles.plateRow, 'grid min-w-0 border-be border-line')}
        >
          <dt className="text-status-detail text-muted uppercase">
            {translate('location')}
          </dt>
          <dd className="min-w-0 text-status-address">
            <Link
              className="hover:underline focus-visible:underline"
              href={{ pathname: '/', hash: 'location' }}
            >
              {contacts('address.value')}
            </Link>
          </dd>
        </div>
      </dl>
      <div className={styles.actions}>
        <LinkButton href="/" hasArrow variant={ButtonVariant.SOLID}>
          {translate('home')}
        </LinkButton>
        <LinkButton href={APARTMENTS_HREF} variant={ButtonVariant.OUTLINE}>
          {landing('apartments.label')}
        </LinkButton>
      </div>
    </StatusScreen>
  );
}

export { NotFoundScreen };
