import { defaultLocale } from '@/lib/i18n/locales';

import {
  BUILDING_PIN,
  CAMERA_CENTER,
  makeMapGeometry,
  MAP_POINTS,
} from './site-map-geometry';
import { addMapLayers, createMapStyle } from './site-map-style';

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
const BASEMAP_SOURCE_ID = 'omt';
const TILE_RETRY_DELAY_MS = 10000;
const SVG_NS = 'http://www.w3.org/2000/svg';
const MARKER_OFFSET = { site: -15, metro: -12, landmark: -6, above: 5 };

const element = (tag, className, text) => {
  const node = document.createElement(tag);
  node.className = className;
  if (text) {
    node.textContent = text;
  }
  return node;
};

const brandPin = () => {
  const pin = element('span', styles.pin);
  const icon = document.createElementNS(SVG_NS, 'svg');
  const path = document.createElementNS(SVG_NS, 'path');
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
  const node = element('div', className);
  node.append(symbol, tag);
  new Marker({ element: node, anchor, offset }).setLngLat(position).addTo(map);
  node.setAttribute('aria-hidden', 'true');
  node.removeAttribute('role');
  node.removeAttribute('tabindex');
};

const addMarkers = (map, Marker, labels) => {
  const building = element('span', styles.tag);
  building.append(
    element('b', '', labels.buildingName),
    element('small', '', labels.interactiveAddress)
  );
  addMarker(map, Marker, {
    position: BUILDING_PIN,
    anchor: 'left',
    offset: [MARKER_OFFSET.site, 0],
    className: `${styles.marker} ${styles.site}`,
    symbol: brandPin(),
    tag: building,
  });

  MAP_POINTS.forEach(({ position, label, note, kind }) => {
    const tag = element('span', styles.tag, labels[label]);
    if (note) {
      tag.append(element('small', '', labels[note]));
    }

    const metro = kind === 'metro';
    const above = kind === 'above';
    const symbol = metro
      ? element('span', styles.metro, labels.metroMarker)
      : element('span', styles.dot);
    const offset = metro ? MARKER_OFFSET.metro : MARKER_OFFSET.landmark;
    addMarker(map, Marker, {
      position,
      anchor: above ? 'bottom' : 'left',
      offset: above ? [0, MARKER_OFFSET.above] : [offset, 0],
      className: above ? `${styles.marker} ${styles.above}` : styles.marker,
      symbol,
      tag,
    });
  });
};

const cameraForFrame = (frame, flat) => {
  if (flat) {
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

const frameRightPadding = ({ clientWidth: width, clientHeight: height }) => {
  const narrow = { width: 520, paddingRatio: 0.42 };
  const tall = { aspect: 1.15, paddingRatio: 0.16 };
  if (width < narrow.width) {
    return Math.round(width * narrow.paddingRatio);
  }
  return height > width * tall.aspect
    ? Math.round(width * tall.paddingRatio)
    : 0;
};

const readColors = frame => {
  const css = getComputedStyle(frame);
  const token = name => css.getPropertyValue(`--color-${name}`).trim();
  return {
    bg: token('grey'),
    road: token('white'),
    bld: token('white'),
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
  flat,
  locale,
  labels,
  onReady,
}) {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const touch = window.matchMedia('(hover: none), (pointer: coarse)');
  const { start, end } = cameraForFrame(frame, flat);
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
    center: flat ? BUILDING_PIN : CAMERA_CENTER,
    ...(motion.matches ? end : start),
    maxPitch: flat ? 0 : MAX_PITCH,
    dragRotate: !flat,
    pitchWithRotate: !flat,
    touchPitch: !flat,
    minZoom: 12,
    maxZoom: 18.5,
    attributionControl: { compact: true },
    cooperativeGestures: touch.matches,
    scrollZoom: false,
    canvasContextAttributes: { antialias: true },
    pixelRatio: Math.min(window.devicePixelRatio || 1, 2),
    fadeDuration: 0,
    locale: getMapLocale(labels),
  });
  map.addControl(
    new NavigationControl({ showCompass: !flat, visualizePitch: !flat }),
    'bottom-right'
  );

  if (flat) {
    map.touchZoomRotate.disableRotation();
    map.keyboard.disableRotation();
  }

  const pad = () =>
    map.setPadding({
      top: 0,
      left: 0,
      bottom: 0,
      right: frameRightPadding(frame),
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
    { threshold: 0.45 }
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
      if (!flat && !motion.matches) {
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
