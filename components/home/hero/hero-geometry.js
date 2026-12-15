const GRID_COLUMNS = 8;
const OUTER_GUTTERS = 2;
const NOTCH_COLUMNS = 2;
const DESKTOP_STEP_START = 0.625;
const DESKTOP_STEP_END = 0.875;
const PHONE_STEP_START = 0.52;
const PHONE_STEP_END = 0.9;
const PHONE_NOTCH_SHARE = 0.6;
const PHONE_NOTCH_HEIGHT = 86;
const PHONE_STEP_HEIGHT = 11;
const PHONE_STEP_WIDTH = 16;
const STEP_HEIGHT_SHARE = 0.017;
const STEP_WIDTH_SHARE = 0.022;
const NOTCH_HEIGHT_SHARE = 0.125;
const MIN_STEP_HEIGHT = 14;
const MAX_STEP_HEIGHT = 26;
const MIN_STEP_WIDTH = 18;
const MAX_STEP_WIDTH = 34;
const MIN_NOTCH_HEIGHT = 130;
const MAX_NOTCH_HEIGHT = 196;
const NOTCH_CLEARANCE = 1.5;
const PIN_DISTANCE = 0.85;
const HEAD_LIFT = 90;
const HEAD_FADE_RATE = 3.4;
const FRAME_FADE_RATE = 3;
const FIT_REFERENCE_SIZE = 100;
const FIT_CLEARANCE = 0.985;
const GEOMETRY_PRECISION = 1;
const DESKTOP_TITLE_LIMIT = 190;
const MOBILE_TITLE_LIMIT = 76;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const getContour = (shape, offset) => {
  const {
    width,
    height,
    top,
    margin,
    stepStart,
    stepEnd,
    stepHeight,
    stepWidth,
    notchWidth,
    notchHeight,
  } = shape;
  const start = margin - offset;
  const end = width - margin + offset;
  const upper = top - offset;
  const lower = height - margin + offset;

  return [
    [start, upper],
    [stepStart + offset, upper],
    [stepStart + offset, upper + stepHeight],
    [stepStart + stepWidth + offset, upper + stepHeight],
    [stepStart + stepWidth + offset, upper + OUTER_GUTTERS * stepHeight],
    [stepEnd - stepWidth - offset, upper + OUTER_GUTTERS * stepHeight],
    [stepEnd - stepWidth - offset, upper + stepHeight],
    [stepEnd - offset, upper + stepHeight],
    [stepEnd - offset, upper],
    [end, upper],
    [end, lower],
    [margin + notchWidth - offset, lower],
    [margin + notchWidth - offset, height - margin - notchHeight + offset],
    [start, height - margin - notchHeight + offset],
  ];
};

const fitTitle = (title, isPhone, measure) => {
  const { fontFamily, fontWeight, letterSpacing } = getComputedStyle(title);
  const referenceFont = `${fontWeight} ${FIT_REFERENCE_SIZE}px ${fontFamily}`;
  const fontSize = Number.parseFloat(getComputedStyle(title).fontSize);
  const tracking = Number.parseFloat(letterSpacing) / fontSize;
  measure.font = referenceFont;
  const text = title.textContent.trim().toUpperCase();
  const samples = isPhone ? text.split(/\s+/u) : [text];
  const widths = samples.map(
    sample =>
      measure.measureText(sample).width +
      sample.length * tracking * FIT_REFERENCE_SIZE
  );
  const limit = isPhone ? MOBILE_TITLE_LIMIT : DESKTOP_TITLE_LIMIT;
  const size =
    (title.clientWidth * FIT_REFERENCE_SIZE * FIT_CLEARANCE) /
    Math.max(...widths);
  title.style.fontSize = `${Math.min(limit, size)}px`;
};

const measureHero = (stage, head, isPhone) => {
  const { clientWidth: width, clientHeight: height } = stage;
  const computed = getComputedStyle(head);
  const padding = Number.parseFloat(computed.paddingInlineStart);
  const gap = Number.parseFloat(computed.columnGap) || padding;
  const available = width - OUTER_GUTTERS * padding;
  const column = (available - (GRID_COLUMNS - 1) * gap) / GRID_COLUMNS;
  const stepHeight = isPhone
    ? PHONE_STEP_HEIGHT
    : clamp(width * STEP_HEIGHT_SHARE, MIN_STEP_HEIGHT, MAX_STEP_HEIGHT);
  const stepWidth = isPhone
    ? PHONE_STEP_WIDTH
    : clamp(width * STEP_WIDTH_SHARE, MIN_STEP_WIDTH, MAX_STEP_WIDTH);
  const notchWidth = isPhone
    ? available * PHONE_NOTCH_SHARE
    : NOTCH_COLUMNS * (column + gap);
  const notchHeight = isPhone
    ? PHONE_NOTCH_HEIGHT
    : clamp(width * NOTCH_HEIGHT_SHARE, MIN_NOTCH_HEIGHT, MAX_NOTCH_HEIGHT);

  return {
    width,
    height,
    top: head.offsetHeight,
    padding,
    stepHeight,
    stepWidth,
    notchWidth,
    notchHeight,
    stepStart: isPhone ? PHONE_STEP_START : DESKTOP_STEP_START,
    stepEnd: isPhone ? PHONE_STEP_END : DESKTOP_STEP_END,
  };
};

const setHeroGeometry = (stage, { frame, path, layout, progress }) => {
  const remaining = 1 - progress;
  const margin = layout.padding * remaining;
  const insetWidth = layout.width - OUTER_GUTTERS * margin;
  const shape = {
    ...layout,
    top: layout.top * remaining,
    margin,
    notchHeight: layout.notchHeight * remaining,
    stepHeight: layout.stepHeight * remaining,
    stepStart: margin + insetWidth * layout.stepStart,
    stepEnd: margin + insetWidth * layout.stepEnd,
  };
  const frameOffset = layout.padding / OUTER_GUTTERS;
  const imagePoints = getContour(shape, 0).map(
    ([x, y]) =>
      `${x.toFixed(GEOMETRY_PRECISION)}px ${y.toFixed(GEOMETRY_PRECISION)}px`
  );
  const framePoints = getContour(shape, frameOffset).map(
    ([x, y]) =>
      `${x.toFixed(GEOMETRY_PRECISION)} ${y.toFixed(GEOMETRY_PRECISION)}`
  );
  const headOpacity = clamp(1 - progress * HEAD_FADE_RATE, 0, 1);

  stage.style.setProperty('--hero-cut', `polygon(${imagePoints.join(',')})`);
  stage.style.setProperty(
    '--hero-notch-width',
    `${layout.notchWidth - layout.padding - frameOffset}px`
  );
  stage.style.setProperty(
    '--hero-notch-height',
    `${layout.notchHeight - frameOffset * NOTCH_CLEARANCE}px`
  );
  stage.style.setProperty('--hero-head-opacity', headOpacity);
  stage.style.setProperty('--hero-head-events', headOpacity ? 'auto' : 'none');
  stage.style.setProperty('--hero-head-lift', `${-progress * HEAD_LIFT}px`);
  stage.style.setProperty(
    '--hero-frame-opacity',
    clamp(1 - progress * FRAME_FADE_RATE, 0, 1)
  );
  frame.setAttribute('viewBox', `0 0 ${layout.width} ${layout.height}`);
  path.setAttribute('d', `M${framePoints.join('L')}Z`);
};

const getPinProgress = (pin, stage, isPinned) => {
  if (!isPinned) {
    return 0;
  }

  const { top } = pin.getBoundingClientRect();
  const stickyOffset = Number.parseFloat(
    getComputedStyle(stage).insetBlockStart
  );
  return clamp(
    (stickyOffset - top) / (window.innerHeight * PIN_DISTANCE),
    0,
    1
  );
};

export { fitTitle, getPinProgress, measureHero, setHeroGeometry };
