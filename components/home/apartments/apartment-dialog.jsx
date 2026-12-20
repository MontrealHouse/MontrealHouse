'use client';

import Image from 'next/image';
import { useRef } from 'react';

import { useLeadEntry } from '@/components/forms/lead-form/lead-entry-provider';
import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { LinkButton } from '@/components/ui/link-button/link-button';
import { Modal } from '@/components/ui/modal/modal';
import { AnalyticsEvent } from '@/lib/analytics/events';
import { cn } from '@/lib/cn';
import { LeadEntry } from '@/lib/validation/leads/lead-entry';

import { ApartmentFacts } from './apartment-facts';
import { APARTMENT_CATALOGUE_URL } from './apartments-data';

import styles from './apartments.module.css';

const CONTACTS_ANCHOR = '#contacts';

function ApartmentDialog({ isOpen, labels, moduleUrl, onClose, opener, plan }) {
  const shouldOpenCallback = useRef(false);
  const { open } = useLeadEntry();

  const handleRequestCallback = () => {
    shouldOpenCallback.current = true;
    onClose();
  };

  const handleClosed = () => {
    if (!shouldOpenCallback.current) {
      return;
    }

    shouldOpenCallback.current = false;
    open(LeadEntry.CALLBACK);
    if (window.location.hash === CONTACTS_ANCHOR) {
      document.querySelector(CONTACTS_ANCHOR)?.scrollIntoView();
    } else {
      window.location.hash = CONTACTS_ANCHOR;
    }
  };

  return (
    <Modal
      title={plan.room}
      isOpen={isOpen}
      lockScroll
      closeLabel={labels.close}
      onClose={onClose}
      onClosed={handleClosed}
      opener={opener}
      className={cn(
        styles.dialog,
        'm-auto max-w-none overflow-auto border-0 bg-brown text-grey surface-dark'
      )}
      contentClassName={cn(styles.dialogContent, 'relative grid gap-0 p-0')}
      headerClassName={cn(
        styles.dialogHeader,
        'col-start-1 row-start-2 block gap-0'
      )}
      titleClassName="text-h3"
      closeClassName="absolute inset-e-layout-12 inset-bs-layout-12 z-1 border-blush/40 text-blush hover:not-disabled:bg-blush hover:not-disabled:text-brown focus-visible:outline-blush"
    >
      <div
        className={cn(
          styles.dialogPhoto,
          'col-start-1 row-start-1 grid place-items-center'
        )}
      >
        <Image
          {...plan.image}
          alt={plan.imageAlt}
          sizes="(min-width: 760px) 560px, 100vw"
          className={styles.dialogImage}
        />
      </div>
      <div
        className={cn(
          styles.dialogDetails,
          'col-start-1 row-start-3 grid content-start justify-items-start gap-layout-16'
        )}
      >
        <p className="text-layout-dialog-area">
          {plan.area} <span className="text-[0.5em]">{labels.areaUnit}</span>
        </p>
        <ApartmentFacts
          section={plan.section}
          facts={labels.facts}
          className="gap-x-layout-16 gap-y-layout-6 text-functional text-blush-muted"
        />
        <div className="mt-layout-8 grid justify-items-start gap-layout-12">
          <LinkButton
            href={moduleUrl ?? APARTMENT_CATALOGUE_URL}
            variant={ButtonVariant.LIGHT}
            hasArrow
            data-track={moduleUrl ? AnalyticsEvent.OPEN_3D_MODULE : undefined}
          >
            {labels.chooseApartment}
          </LinkButton>
          <Button
            variant={ButtonVariant.LIGHT}
            hasArrow
            onClick={handleRequestCallback}
          >
            {labels.requestCall}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

export { ApartmentDialog };
