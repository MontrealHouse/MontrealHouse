import { useEffect, useRef, useState } from 'react';

import { MOTION_ALLOWED_QUERY } from '@/lib/ui/motion-query';

const NEXT = 1;
const PREVIOUS = -1;
const EDGE_TOLERANCE = 4;
const DRAG_THRESHOLD = 5;
const PRIMARY_BUTTON = 0;
const MOUSE_POINTER = 'mouse';
const SMOOTH_SCROLL = 'smooth';
const INSTANT_SCROLL = 'auto';
const NO_EDGES = { hasPrevious: false, hasNext: false };
const NEAR_END_VIEWS = 2;

const getScrollBehavior = () =>
  window.matchMedia(MOTION_ALLOWED_QUERY).matches
    ? SMOOTH_SCROLL
    : INSTANT_SCROLL;

const getStops = rail => {
  const cards = [...rail.children];
  const start = cards[0]?.offsetLeft ?? 0;
  const maxLeft = rail.scrollWidth - rail.clientWidth;

  return cards.map(card => Math.min(card.offsetLeft - start, maxLeft));
};

const findStep = (rail, direction) => {
  const stops = getStops(rail);
  const position = rail.scrollLeft;

  return direction === NEXT
    ? stops.find(stop => stop > position + EDGE_TOLERANCE)
    : stops.findLast(stop => stop < position - EDGE_TOLERANCE);
};

const findNearestStop = rail => {
  const position = rail.scrollLeft;

  return getStops(rail).reduce(
    (nearest, stop) =>
      Math.abs(stop - position) < Math.abs(nearest - position) ? stop : nearest,
    0
  );
};

const readEdges = rail => ({
  hasPrevious: rail.scrollLeft > EDGE_TOLERANCE,
  hasNext:
    rail.scrollLeft + rail.clientWidth < rail.scrollWidth - EDGE_TOLERANCE,
});

const isNearEnd = rail =>
  rail.scrollLeft + rail.clientWidth * NEAR_END_VIEWS >= rail.scrollWidth;

const updateEdges = (rail, setEdges) => {
  const edges = readEdges(rail);

  setEdges(current =>
    current.hasPrevious === edges.hasPrevious &&
    current.hasNext === edges.hasNext
      ? current
      : edges
  );
};

function useNewsRail({ canAutoLoad, onLoadMore }) {
  const railRef = useRef(null);
  const dragRef = useRef(null);
  const hasDraggedRef = useRef(false);
  const [edges, setEdges] = useState(NO_EDGES);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const rail = railRef.current;
    const syncEdges = () => updateEdges(rail, setEdges);
    const observer = new ResizeObserver(syncEdges);
    observer.observe(rail);
    const contentObserver = new MutationObserver(syncEdges);
    contentObserver.observe(rail, { childList: true });

    const handlePointerMove = ({ clientX }) => {
      const drag = dragRef.current;

      if (!drag) {
        return;
      }

      const distance = clientX - drag.startX;

      if (!hasDraggedRef.current && Math.abs(distance) > DRAG_THRESHOLD) {
        hasDraggedRef.current = true;
        setIsDragging(true);
      }

      if (hasDraggedRef.current) {
        rail.scrollLeft = drag.startLeft - distance;
      }
    };

    const handlePointerUp = () => {
      if (!dragRef.current) {
        return;
      }

      dragRef.current = null;

      if (hasDraggedRef.current) {
        setIsDragging(false);
        rail.scrollTo({
          left: findNearestStop(rail),
          behavior: getScrollBehavior(),
        });
      }
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    return () => {
      observer.disconnect();
      contentObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, []);

  const scrollByCard = direction => {
    const rail = railRef.current;
    const left = findStep(rail, direction);

    if (left === undefined) {
      if (direction === NEXT) {
        onLoadMore();
      }

      return;
    }

    rail.scrollTo({ left, behavior: getScrollBehavior() });
  };

  const handlePointerDown = ({ button, clientX, pointerType }) => {
    if (pointerType !== MOUSE_POINTER || button !== PRIMARY_BUTTON) {
      return;
    }

    dragRef.current = {
      startX: clientX,
      startLeft: railRef.current.scrollLeft,
    };
    hasDraggedRef.current = false;
  };

  const handleClickCapture = event => {
    if (hasDraggedRef.current && event.detail > 0) {
      event.preventDefault();
    }

    hasDraggedRef.current = false;
  };

  const handleDragStart = event => event.preventDefault();

  const handleScroll = () => {
    const rail = railRef.current;
    updateEdges(rail, setEdges);

    if (canAutoLoad && isNearEnd(rail)) {
      onLoadMore();
    }
  };

  return {
    railRef,
    hasNext: edges.hasNext,
    hasPrevious: edges.hasPrevious,
    isDragging,
    scrollToNext: () => scrollByCard(NEXT),
    scrollToPrevious: () => scrollByCard(PREVIOUS),
    railProps: {
      onClickCapture: handleClickCapture,
      onDragStart: handleDragStart,
      onPointerDown: handlePointerDown,
      onScroll: handleScroll,
    },
  };
}

export { useNewsRail };
