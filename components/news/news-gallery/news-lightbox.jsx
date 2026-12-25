'use client';

import { useRef } from 'react';

import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';
import { MediaImage } from '@/components/ui/media-image/media-image';
import { useDialog } from '@/components/ui/modal/use-dialog';
import { PreviousNextControls } from '@/components/ui/previous-next-controls/previous-next-controls';

const PREVIOUS = -1;
const NEXT = 1;
const SWIPE_THRESHOLD = 40;
const COUNT_DIGITS = 2;
const COUNT_PAD = '0';
const PHOTO_SIZES = '100vw';
const STEP_KEYS = { ArrowLeft: PREVIOUS, ArrowRight: NEXT };

const formatCount = value => String(value).padStart(COUNT_DIGITS, COUNT_PAD);

function NewsLightbox({
  index,
  labels,
  onClose,
  onIndexChange,
  opener,
  photos,
}) {
  const swipeStartRef = useRef(null);
  const isOpen = index !== null;
  const {
    dialogRef,
    handleBackdropClick,
    handleCancel,
    handleKeyDown,
    handlePointerCancel,
    handlePointerDown,
  } = useDialog({ isOpen, onClose, opener, shouldLockScroll: true });
  const photo = isOpen ? photos[index] : null;

  const step = direction => {
    onIndexChange((index + direction + photos.length) % photos.length);
  };

  const handleDialogKeyDown = event => {
    if (Object.hasOwn(STEP_KEYS, event.key)) {
      step(STEP_KEYS[event.key]);
    }

    handleKeyDown(event);
  };

  const handleSwipeStart = event => {
    swipeStartRef.current = event.clientX;
  };

  const handleSwipeEnd = event => {
    if (swipeStartRef.current === null) {
      return;
    }

    const distance = event.clientX - swipeStartRef.current;

    swipeStartRef.current = null;

    if (Math.abs(distance) > SWIPE_THRESHOLD) {
      step(distance < 0 ? NEXT : PREVIOUS);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={labels.dialog}
      className="m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-brown p-(--page-padding) text-blush backdrop:bg-brown open:grid open:grid-rows-[minmax(0,1fr)_auto] open:gap-(--page-padding)"
      onCancel={handleCancel}
      onClick={handleBackdropClick}
      onKeyDown={handleDialogKeyDown}
      onPointerCancel={handlePointerCancel}
      onPointerDown={handlePointerDown}
    >
      {photo ? (
        <>
          <div
            className="relative min-h-0 touch-pan-y"
            onPointerDown={handleSwipeStart}
            onPointerUp={handleSwipeEnd}
          >
            <MediaImage
              key={photo.image.publicId}
              image={photo.image}
              alt={photo.alt}
              fill
              sizes={PHOTO_SIZES}
              draggable={false}
              className="object-contain"
            />
          </div>
          <div className="flex items-center gap-layout-6">
            <p aria-live="polite" className="text-functional tabular-nums">
              {formatCount(index + 1)} / {formatCount(photos.length)}
            </p>
            <p className="min-w-0 flex-1 px-layout-16 text-functional text-blush-muted lg:px-layout-24 xl:px-layout-32">
              {photo.alt}
            </p>
            <PreviousNextControls
              previousLabel={labels.previous}
              nextLabel={labels.next}
              onPrevious={() => step(PREVIOUS)}
              onNext={() => step(NEXT)}
            />
            <Button
              variant={ButtonVariant.ICON_LIGHT}
              className="focus-visible:outline-blush"
              aria-label={labels.close}
              onClick={onClose}
            >
              <Icon name={IconName.CLOSE} />
            </Button>
          </div>
        </>
      ) : null}
    </dialog>
  );
}

export { NewsLightbox };
