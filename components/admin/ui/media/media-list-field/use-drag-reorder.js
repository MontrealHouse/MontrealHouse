import { useEffect, useState } from 'react';

import { DropPosition } from '@/components/admin/ui/media/media-list-field/drop-position';

const NO_DRAG = { from: null, insertAt: null };
const DRAG_DATA_TYPE = 'text/plain';
const MOVE_EFFECT = 'move';
const ESCAPE_KEY = 'Escape';
const KEY_DOWN_EVENT = 'keydown';
const ROW_SELECTOR = 'li';
const HALF = 2;

const toInsertIndex = (event, index) => {
  const { top, height } = event.currentTarget.getBoundingClientRect();
  const isUpperHalf = event.clientY < top + height / HALF;

  return isUpperHalf ? index : index + 1;
};

const toTargetIndex = (from, insertAt) =>
  insertAt > from ? insertAt - 1 : insertAt;

const withInsertAt = (current, insertAt) =>
  current.insertAt === insertAt ? current : { ...current, insertAt };

function useDragReorder({ onMove }) {
  const [drag, setDrag] = useState(NO_DRAG);
  const isDragging = drag.from !== null;

  useEffect(() => {
    if (!isDragging) {
      return undefined;
    }

    const handleKeyDown = event => {
      if (event.key === ESCAPE_KEY) {
        setDrag(NO_DRAG);
      }
    };

    document.addEventListener(KEY_DOWN_EVENT, handleKeyDown);

    return () => {
      document.removeEventListener(KEY_DOWN_EVENT, handleKeyDown);
    };
  }, [isDragging]);

  const getHandleProps = index => ({
    draggable: true,
    onDragStart: event => {
      event.dataTransfer.setData(DRAG_DATA_TYPE, String(index));
      event.dataTransfer.effectAllowed = MOVE_EFFECT;
      event.dataTransfer.setDragImage(
        event.currentTarget.closest(ROW_SELECTOR),
        0,
        0
      );
      setDrag({ from: index, insertAt: null });
    },
    onDragEnd: () => {
      setDrag(NO_DRAG);
    },
  });

  const getItemProps = index => ({
    onDragOver: event => {
      if (!isDragging) {
        return;
      }

      event.preventDefault();
      event.dataTransfer.dropEffect = MOVE_EFFECT;

      const insertAt = toInsertIndex(event, index);

      setDrag(current => withInsertAt(current, insertAt));
    },
    onDrop: event => {
      event.preventDefault();

      const to = toTargetIndex(drag.from, toInsertIndex(event, index));

      if (to !== drag.from) {
        onMove(drag.from, to);
      }
      setDrag(NO_DRAG);
    },
  });

  const getDropPosition = (index, count) => {
    const isOwnPlace =
      drag.insertAt === null ||
      toTargetIndex(drag.from, drag.insertAt) === drag.from;

    if (!isDragging || isOwnPlace) {
      return null;
    }

    if (drag.insertAt === index) {
      return DropPosition.BEFORE;
    }

    const isLast = index === count - 1;

    return isLast && drag.insertAt === count ? DropPosition.AFTER : null;
  };

  return {
    draggingIndex: drag.from,
    getDropPosition,
    getHandleProps,
    getItemProps,
  };
}

export { useDragReorder };
