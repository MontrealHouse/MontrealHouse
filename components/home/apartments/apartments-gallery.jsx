'use client';

import { useState } from 'react';

import { LeadFormLink } from '@/components/forms/lead-form/lead-form-link';
import { ButtonSize } from '@/components/ui/button/button-size';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';
import { LinkButton } from '@/components/ui/link-button/link-button';
import { AnalyticsEvent } from '@/lib/analytics/events';
import { cn } from '@/lib/cn';
import { LeadEntry } from '@/lib/validation/leads/lead-entry';

import { ApartmentCard } from './apartment-card';
import { ApartmentDialog } from './apartment-dialog';
import {
  APARTMENT_CATALOGUE_URL,
  APARTMENTS_ACTIONS_KEY,
} from './apartments-data';

import styles from './apartments.module.css';

function ApartmentsGallery({ labels, moduleUrl, tiles }) {
  const [selection, setSelection] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenPlan = (plan, opener) => {
    setSelection({ plan, opener });
    setIsOpen(true);
  };

  const handleClosePlan = () => setIsOpen(false);

  return (
    <>
      <ul
        id="apt-cols"
        role="list"
        className={cn(styles.tiles, 'grid items-start')}
      >
        {tiles.map(tile => {
          const isActions = tile.key === APARTMENTS_ACTIONS_KEY;

          return (
            <li
              key={tile.key}
              className={cn(
                styles.column,
                tile.isStaggered && styles.staggered,
                isActions && styles.actionsColumn
              )}
              style={{ '--layout-travel': tile.travel }}
            >
              {isActions ? (
                <div
                  className={cn(
                    styles.actions,
                    'flex flex-col justify-between gap-layout-8 border border-line text-brown'
                  )}
                >
                  <Icon
                    name={IconName.SIGN}
                    className={cn(styles.sign, 'fill-current stroke-none')}
                  />
                  <div className="grid gap-layout-8">
                    <LinkButton
                      href={moduleUrl ?? APARTMENT_CATALOGUE_URL}
                      size={ButtonSize.SMALL}
                      variant={ButtonVariant.SOLID}
                      className="min-w-0 text-start whitespace-normal max-md:gap-layout-6 max-md:px-layout-8"
                      hasArrow
                      data-track={
                        moduleUrl ? AnalyticsEvent.OPEN_3D_MODULE : undefined
                      }
                    >
                      {labels.chooseApartment}
                    </LinkButton>
                    <LeadFormLink
                      entry={LeadEntry.PARKING}
                      variant={ButtonVariant.OUTLINE}
                      className="min-w-0 text-start whitespace-normal max-md:min-h-layout-44 max-md:px-layout-8 max-md:text-button-small"
                    >
                      {labels.chooseParking}
                    </LeadFormLink>
                  </div>
                </div>
              ) : (
                <ApartmentCard
                  plan={tile}
                  labels={labels}
                  onOpen={({ currentTarget }) =>
                    handleOpenPlan(tile, currentTarget)
                  }
                />
              )}
            </li>
          );
        })}
      </ul>
      {selection ? (
        <ApartmentDialog
          isOpen={isOpen}
          labels={labels}
          moduleUrl={moduleUrl}
          onClose={handleClosePlan}
          opener={selection.opener}
          plan={selection.plan}
        />
      ) : null}
    </>
  );
}

export { ApartmentsGallery };
