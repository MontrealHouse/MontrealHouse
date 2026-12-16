const TERRACES_IMAGE = {
  src: '/images/landing/terraces/terrace-night.webp',
  sizes: '(min-width: 768px) max(100vw, 178svh), 222vw',
};

const LOUVRE_FIN_COUNT = 12;
const LOUVRE_STAGGER = 0.5;
const LOUVRE_OVERLAP = 0.0006;

const TERRACES_FINS = Array.from({ length: LOUVRE_FIN_COUNT }, (_, index) => {
  const isLast = index === LOUVRE_FIN_COUNT - 1;

  return {
    start: index / LOUVRE_FIN_COUNT,
    width: 1 / LOUVRE_FIN_COUNT + (isLast ? 0 : LOUVRE_OVERLAP),
    delay: (index / (LOUVRE_FIN_COUNT - 1)) * LOUVRE_STAGGER,
    isLast,
  };
});

export { TERRACES_FINS, TERRACES_IMAGE };
