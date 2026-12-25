import reference from './site-map-reference.json';

const BASEMAP_SOURCE_ID = 'omt';

// MapLibre layers from the Montreal House V3 map.
function createMapStyle(colors, roadName, tileOrigin) {
  return {
    version: 8,
    glyphs: `${tileOrigin}/fonts/{fontstack}/{range}.pbf`,
    sources: {
      [BASEMAP_SOURCE_ID]: { type: 'vector', url: `${tileOrigin}/planet` },
    },
    light: {
      anchor: 'viewport',
      color: colors.road,
      intensity: 0.32,
      position: reference.style.lightPosition,
    },
    layers: [
      {
        id: 'bg',
        type: 'background',
        paint: { 'background-color': colors.background },
      },
      {
        id: 'green',
        type: 'fill',
        source: BASEMAP_SOURCE_ID,
        'source-layer': 'landcover',
        filter: [
          'in',
          ['get', 'class'],
          ['literal', ['grass', 'wood', 'farmland', 'scrub']],
        ],
        paint: { 'fill-color': colors.green, 'fill-opacity': 0.09 },
      },
      {
        id: 'park',
        type: 'fill',
        source: BASEMAP_SOURCE_ID,
        'source-layer': 'park',
        paint: { 'fill-color': colors.green, 'fill-opacity': 0.1 },
      },
      {
        id: 'water',
        type: 'fill',
        source: BASEMAP_SOURCE_ID,
        'source-layer': 'water',
        paint: { 'fill-color': colors.green, 'fill-opacity': 0.28 },
      },
      {
        id: 'rail',
        type: 'line',
        source: BASEMAP_SOURCE_ID,
        'source-layer': 'transportation',
        filter: ['in', ['get', 'class'], ['literal', ['rail', 'transit']]],
        paint: {
          'line-color': colors.ink,
          'line-opacity': 0.25,
          'line-width': 1,
          'line-dasharray': reference.style.railDash,
        },
      },
      {
        id: 'path',
        type: 'line',
        source: BASEMAP_SOURCE_ID,
        'source-layer': 'transportation',
        filter: ['in', ['get', 'class'], ['literal', ['path', 'track']]],
        paint: {
          'line-color': colors.road,
          'line-width': reference.style.pathWidth,
          'line-opacity': 0.9,
        },
      },
      {
        id: 'road-minor',
        type: 'line',
        source: BASEMAP_SOURCE_ID,
        'source-layer': 'transportation',
        filter: ['in', ['get', 'class'], ['literal', ['minor', 'service']]],
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': colors.road,
          'line-width': reference.style.minorRoadWidth,
        },
      },
      {
        id: 'road-major',
        type: 'line',
        source: BASEMAP_SOURCE_ID,
        'source-layer': 'transportation',
        filter: [
          'in',
          ['get', 'class'],
          [
            'literal',
            ['primary', 'secondary', 'tertiary', 'trunk', 'motorway'],
          ],
        ],
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': colors.road,
          'line-width': reference.style.majorRoadWidth,
        },
      },
      {
        id: 'bld',
        type: 'fill-extrusion',
        source: BASEMAP_SOURCE_ID,
        'source-layer': 'building',
        minzoom: 13,
        filter: ['!=', ['get', 'hide_3d'], true],
        paint: {
          'fill-extrusion-color': colors.building,
          'fill-extrusion-height': ['get', 'render_height'],
          'fill-extrusion-base': ['get', 'render_min_height'],
          'fill-extrusion-opacity': 0.94,
          'fill-extrusion-vertical-gradient': true,
        },
      },
      {
        id: 'road-label',
        type: 'symbol',
        source: BASEMAP_SOURCE_ID,
        'source-layer': 'transportation_name',
        minzoom: 14,
        filter: [
          'in',
          ['get', 'class'],
          ['literal', ['primary', 'secondary', 'tertiary', 'minor']],
        ],
        layout: {
          'symbol-placement': 'line',
          'text-field': roadName,
          'text-font': ['Noto Sans Regular'],
          'text-size': 11,
          'text-letter-spacing': 0.04,
          'text-max-angle': 30,
        },
        paint: {
          'text-color': colors.muted,
          'text-halo-color': colors.road,
          'text-halo-width': 1.4,
        },
      },
    ],
  };
}

function addMapLayers(map, colors, { rings, labels, plot, buildings }) {
  map.addSource('rings', { type: 'geojson', data: rings });
  map.addSource('ring-labels', { type: 'geojson', data: labels });
  map.addSource('plot', { type: 'geojson', data: plot });
  map.addLayer(
    {
      id: 'plot',
      type: 'fill',
      source: 'plot',
      paint: { 'fill-color': colors.accent, 'fill-opacity': 0.14 },
    },
    'bld'
  );
  map.addLayer(
    {
      id: 'plot-edge',
      type: 'line',
      source: 'plot',
      paint: {
        'line-color': colors.accent,
        'line-width': 1.4,
        'line-opacity': 0.8,
      },
    },
    'bld'
  );
  map.addLayer(
    {
      id: 'rings',
      type: 'line',
      source: 'rings',
      paint: {
        'line-color': colors.ink,
        'line-opacity': 0.42,
        'line-width': 1.1,
        'line-dasharray': reference.style.ringDash,
      },
    },
    'bld'
  );
  map.addSource('site-bld', { type: 'geojson', data: buildings });
  map.addLayer(
    {
      id: 'site-bld',
      type: 'fill-extrusion',
      source: 'site-bld',
      paint: {
        'fill-extrusion-color': colors.accent,
        'fill-extrusion-height': ['get', 'height'],
        'fill-extrusion-base': 0,
        'fill-extrusion-opacity': 1,
        'fill-extrusion-vertical-gradient': true,
      },
    },
    'road-label'
  );
  map.addLayer({
    id: 'ring-labels',
    type: 'symbol',
    source: 'ring-labels',
    layout: {
      'text-field': ['get', 'text'],
      'text-font': ['Noto Sans Regular'],
      'text-size': 11,
      'text-letter-spacing': 0.1,
      'text-allow-overlap': true,
    },
    paint: {
      'text-color': colors.muted,
      'text-halo-color': colors.background,
      'text-halo-width': 2,
    },
  });
}

export { addMapLayers, BASEMAP_SOURCE_ID, createMapStyle };
