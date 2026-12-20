const SCENE_MOTION_QUERY = '(prefers-reduced-motion: no-preference)';
const STRIP_COUNT = 8;
const STAGGER_SPREAD = 0.45;
const FULL_PERCENT = 100;
const STRIP_OVERLAP = 0.06;
const EASE_POWER = 4;
const EASE_MIDPOINT = 0.5;
const MILLISECONDS_PER_SECOND = 1000;

const clampProgress = value => Math.min(1, Math.max(0, value));

const easeStrip = progress =>
  progress < EASE_MIDPOINT
    ? (progress * 2) ** EASE_POWER / 2
    : 1 - ((1 - progress) * 2) ** EASE_POWER / 2;

function toSceneClip(progress) {
  const strips = Array.from({ length: STRIP_COUNT }, (_, index) => {
    const start = (index / (STRIP_COUNT - 1)) * STAGGER_SPREAD;
    const reveal = clampProgress((progress - start) / (1 - STAGGER_SPREAD));
    const top = FULL_PERCENT * (1 - easeStrip(reveal));
    const from = (index / STRIP_COUNT) * FULL_PERCENT;
    const to = Math.min(
      FULL_PERCENT,
      ((index + 1) / STRIP_COUNT) * FULL_PERCENT + STRIP_OVERLAP
    );

    return `${from}% 100%, ${from}% ${top}%, ${to}% ${top}%, ${to}% 100%`;
  });

  return `polygon(${strips.join(', ')})`;
}

function animateSceneWipe(image, onFinish) {
  const motion = window.matchMedia(SCENE_MOTION_QUERY);
  const durationToken = getComputedStyle(image)
    .getPropertyValue('--transition-duration-hero-scene')
    .trim();
  const durationValue = Number.parseFloat(durationToken);
  const duration = durationToken.endsWith('ms')
    ? durationValue
    : durationValue * MILLISECONDS_PER_SECOND;
  const startedAt = performance.now();
  let frame;

  function finish() {
    cancelAnimationFrame(frame);
    onFinish();
  }

  function paint(now) {
    if (!motion.matches || !(duration > 0)) {
      finish();
      return;
    }

    const progress = clampProgress((now - startedAt) / duration);
    image.style.clipPath = toSceneClip(progress);

    if (progress === 1) {
      finish();
      return;
    }

    frame = requestAnimationFrame(paint);
  }

  function handleMotionChange() {
    if (!motion.matches) {
      image.style.removeProperty('clip-path');
      finish();
    }
  }

  motion.addEventListener('change', handleMotionChange);
  frame = requestAnimationFrame(paint);

  return () => {
    cancelAnimationFrame(frame);
    motion.removeEventListener('change', handleMotionChange);
    image.style.removeProperty('clip-path');
  };
}

export { animateSceneWipe, SCENE_MOTION_QUERY };
