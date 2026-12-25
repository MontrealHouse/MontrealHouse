import { defaultLocale } from '@/lib/i18n/locales';
import { MOTION_REDUCED_QUERY } from '@/lib/ui/motion-query';

import {
  BUILDING_PIN,
  CAMERA_CENTER,
  makeMapGeometry,
  MAP_POINTS,
} from './site-map-geometry';
import {
  addMapLayers,
  BASEMAP_SOURCE_ID,
  createMapStyle,
} from './site-map-style';

import styles from './site-map.module.css';

const TILE_ORIGIN = 'https://tiles.openfreemap.org';
const FLAT_CAMERA = { zoom: 15.4, pitch: 0, bearing: 0 };
const INITIAL_CAMERA = { zoom: 14.7, pitch: 30, bearing: -6 };
const FINAL_CAMERA = { zoom: 15.25, pitch: 56, bearing: -20 };
const MAX_PITCH = 70;
const MAX_ZOOM_BACK = 0.6;
const TALL_ASPECT_RATIO = 1.3;
const CAMERA_DURATION_MS = 3600;
const CAMERA_EASE_POWER = 3;
const TILE_RETRY_DELAY_MS = 10000;
const SVG_NAMESPACE = 'http://www.w3.org/2000/svg';
const MARKER_OFFSET = { site: -15, metro: -12, landmark: -6, above: 5 };
const NARROW_FRAME = { width: 520, paddingRatio: 0.42 };
const TALL_FRAME = { aspect: 1.15, paddingRatio: 0.16 };
const MIN_ZOOM = 12;
const MAX_ZOOM = 18.5;
const ENTRANCE_THRESHOLD = 0.45;

const createElement = (tag, className, text) => {
  const node = document.createElement(tag);
  node.className = className;
  if (text) {
    node.textContent = text;
  }
  return node;
};

const createBrandPin = () => {
  const pin = createElement('span', styles.pin);
  const icon = document.createElementNS(SVG_NAMESPACE, 'svg');
  const path = document.createElementNS(SVG_NAMESPACE, 'path');
  icon.setAttribute('viewBox', '0 0 26 26');
  icon.setAttribute('width', '22');
  icon.setAttribute('height', '22');
  path.setAttribute('d', 'M6.5 20V6.5h5V18h3V6.5h5V20');
  icon.append(path);
  pin.append(icon);
  return pin;
};

const addMarker = (
  map,
  Marker,
  { position, anchor, offset, className, symbol, tag }
) => {
  const node = createElement('div', className);
  node.append(symbol, tag);
  new Marker({ element: node, anchor, offset }).setLngLat(position).addTo(map);
  node.setAttribute('aria-hidden', 'true');
  node.removeAttribute('role');
  node.removeAttribute('tabindex');
};

const addMarkers = (map, Marker, labels) => {
  const building = createElement('span', styles.tag);
  building.append(
    createElement('b', '', labels.buildingName),
    createElement('small', '', labels.interactiveAddress)
  );
  addMarker(map, Marker, {
    position: BUILDING_PIN,
    anchor: 'left',
    offset: [MARKER_OFFSET.site, 0],
    className: `${styles.marker} ${styles.site}`,
    symbol: createBrandPin(),
    tag: building,
  });

  MAP_POINTS.forEach(({ position, label, note, kind }) => {
    const tag = createElement('span', styles.tag, labels[label]);
    if (note) {
      tag.append(createElement('small', '', labels[note]));
    }

    const isMetro = kind === 'metro';
    const isAbove = kind === 'above';
    const symbol = isMetro
      ? createElement('span', styles.metro, labels.metroMarker)
      : createElement('span', styles.dot);
    const offset = isMetro ? MARKER_OFFSET.metro : MARKER_OFFSET.landmark;
    addMarker(map, Marker, {
      position,
      anchor: isAbove ? 'bottom' : 'left',
      offset: isAbove ? [0, MARKER_OFFSET.above] : [offset, 0],
      className: isAbove ? `${styles.marker} ${styles.above}` : styles.marker,
      symbol,
      tag,
    });
  });
};

const getCameraForFrame = (frame, isFlat) => {
  if (isFlat) {
    return { start: FLAT_CAMERA, end: FLAT_CAMERA };
  }

  const aspect = frame.clientHeight / Math.max(1, frame.clientWidth);
  const zoomBack =
    aspect > TALL_ASPECT_RATIO
      ? Math.min(MAX_ZOOM_BACK, Math.log2(aspect) / 2)
      : 0;
  return {
    start: { ...INITIAL_CAMERA, zoom: INITIAL_CAMERA.zoom - zoomBack },
    end: { ...FINAL_CAMERA, zoom: FINAL_CAMERA.zoom - zoomBack },
  };
};

const getFrameRightPadding = ({ clientWidth: width, clientHeight: height }) => {
  if (width < NARROW_FRAME.width) {
    return Math.round(width * NARROW_FRAME.paddingRatio);
  }
  return height > width * TALL_FRAME.aspect
    ? Math.round(width * TALL_FRAME.paddingRatio)
    : 0;
};

const readColors = frame => {
  const css = getComputedStyle(frame);
  const token = name => css.getPropertyValue(`--color-${name}`).trim();
  return {
    background: token('grey'),
    road: token('white'),
    building: token('white'),
    green: token('teal'),
    accent: token('primary'),
    ink: token('brown'),
    muted: token('mauve'),
  };
};

const getMapLocale = labels => ({
  'Map.Title': labels.mapCanvas,
  'NavigationControl.ZoomIn': labels.zoomIn,
  'NavigationControl.ZoomOut': labels.zoomOut,
  'NavigationControl.ResetBearing': labels.resetBearing,
  'AttributionControl.ToggleAttribution': labels.attribution,
  'CooperativeGesturesHandler.WindowsHelpText': labels.gestureWindows,
  'CooperativeGesturesHandler.MacHelpText': labels.gestureMac,
  'CooperativeGesturesHandler.MobileHelpText': labels.gestureMobile,
});

function mountSiteMap({
  library,
  frame,
  container,
  isFlat,
  locale,
  labels,
  onReady,
}) {
  const motion = window.matchMedia(MOTION_REDUCED_QUERY);
  const touch = window.matchMedia('(hover: none), (pointer: coarse)');
  const { start, end } = getCameraForFrame(frame, isFlat);
  const colors = readColors(frame);
  const roadLabel = ['get', `name:${locale}`];
  const roadName =
    locale === defaultLocale
      ? ['coalesce', roadLabel, ['get', 'name']]
      : ['coalesce', roadLabel, ['get', 'name:latin'], ['get', 'name']];
  const { Map, Marker, NavigationControl } = library;
  const style = createMapStyle(colors, roadName, TILE_ORIGIN);
  const basemapLayers = style.layers
    .filter(layer => layer.source === BASEMAP_SOURCE_ID)
    .map(layer => layer.id);
  const map = new Map({
    container,
    style,
    center: isFlat ? BUILDING_PIN : CAMERA_CENTER,
    ...(motion.matches ? end : start),
    maxPitch: isFlat ? 0 : MAX_PITCH,
    dragRotate: !isFlat,
    pitchWithRotate: !isFlat,
    touchPitch: !isFlat,
    minZoom: MIN_ZOOM,
    maxZoom: MAX_ZOOM,
    attributionControl: { compact: true },
    cooperativeGestures: touch.matches,
    scrollZoom: false,
    canvasContextAttributes: { antialias: true },
    pixelRatio: Math.min(window.devicePixelRatio || 1, 2),
    fadeDuration: 0,
    locale: getMapLocale(labels),
  });
  map.addControl(
    new NavigationControl({ showCompass: !isFlat, visualizePitch: !isFlat }),
    'bottom-right'
  );

  if (isFlat) {
    map.touchZoomRotate.disableRotation();
    map.keyboard.disableRotation();
  }

  const pad = () =>
    map.setPadding({
      top: 0,
      left: 0,
      bottom: 0,
      right: getFrameRightPadding(frame),
    });
  pad();
  const resize = new ResizeObserver(pad);
  resize.observe(frame);

  const entrance = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && !motion.matches) {
        entrance.disconnect();
        map.easeTo({
          ...end,
          duration: CAMERA_DURATION_MS,
          easing: progress => 1 - (1 - progress) ** CAMERA_EASE_POWER,
        });
      }
    },
    { threshold: ENTRANCE_THRESHOLD }
  );

  const reduceMotion = () => {
    entrance.disconnect();
    map.stop();
  };
  motion.addEventListener('change', reduceMotion, { once: true });

  let hasShownMap = false;
  let hasTileFailure = false;
  let hasContext = true;
  let retryTimer;

  const scheduleRetry = () => {
    if (!hasContext || retryTimer !== undefined) {
      return;
    }

    retryTimer = window.setTimeout(() => {
      retryTimer = undefined;
      hasTileFailure = false;
      map.refreshTiles(BASEMAP_SOURCE_ID);
      map.triggerRepaint();
    }, TILE_RETRY_DELAY_MS);
  };

  const checkReadiness = () => {
    if (!hasContext || hasTileFailure || !map.areTilesLoaded()) {
      return;
    }

    // MapLibre can consider a missing tile settled without emitting an error.
    const hasBasemap =
      map.queryRenderedFeatures({ layers: basemapLayers }).length > 0;
    onReady(hasBasemap);
    if (!hasBasemap) {
      scheduleRetry();
    } else if (!hasShownMap) {
      hasShownMap = true;
      if (!isFlat && !motion.matches) {
        entrance.observe(frame);
      }
    }
  };

  map.on('error', ({ sourceId, tile }) => {
    if (sourceId === BASEMAP_SOURCE_ID && tile) {
      hasTileFailure = true;
      scheduleRetry();
      onReady(false);
    } else if (!hasShownMap) {
      onReady(false);
    }
  });
  map.on('webglcontextlost', () => {
    hasContext = false;
    window.clearTimeout(retryTimer);
    retryTimer = undefined;
    onReady(false);
  });
  map.on('webglcontextrestored', () => {
    hasContext = true;
    if (hasTileFailure) {
      scheduleRetry();
    }
  });

  map.once('load', () => {
    addMapLayers(map, colors, makeMapGeometry(labels));
    addMarkers(map, Marker, labels);
    map.on('idle', checkReadiness);
  });

  return () => {
    window.clearTimeout(retryTimer);
    resize.disconnect();
    entrance.disconnect();
    motion.removeEventListener('change', reduceMotion);
    map.remove();
  };
}

export { mountSiteMap };
