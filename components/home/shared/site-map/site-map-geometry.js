import reference from './site-map-reference.json';

// V3's camera is unchanged. The pin and walking distances use 83 Antonovycha Street.
const {
  buildingPin: BUILDING_PIN,
  cameraCenter: CAMERA_CENTER,
  mapPoints: MAP_POINTS,
  buildingFootprints,
} = reference;
const RING_SEGMENTS = 120;
const PLOT = { radius: 70, segments: 72 };
const METRES_PER_DEGREE = 111320;
const DEGREES_PER_HALF_TURN = 180;
const BUILDING_OVERLAP_METRES = 0.6;
const WALKING_RINGS = [
  { radius: 500, label: 'innerRadius' },
  { radius: 1000, label: 'outerRadius' },
];

const getMetresPerLongitudeDegree = latitude =>
  METRES_PER_DEGREE * Math.cos((latitude * Math.PI) / DEGREES_PER_HALF_TURN);

const enlargeFootprint = polygon => {
  const vertices = polygon.slice(0, -1);
  const [sumX, sumY] = vertices.reduce(
    ([x, y], [longitude, latitude]) => [x + longitude, y + latitude],
    [0, 0]
  );
  const centerX = sumX / vertices.length;
  const centerY = sumY / vertices.length;
  return polygon.map(([x, y]) => {
    const distance =
      Math.hypot(
        (x - centerX) * getMetresPerLongitudeDegree(centerY),
        (y - centerY) * METRES_PER_DEGREE
      ) || 1;
    const scale = (distance + BUILDING_OVERLAP_METRES) / distance;
    return [centerX + (x - centerX) * scale, centerY + (y - centerY) * scale];
  });
};

const createCircle = (radius, segments = RING_SEGMENTS) => {
  const [longitude, latitude] = BUILDING_PIN;
  const x = radius / getMetresPerLongitudeDegree(latitude);
  const y = radius / METRES_PER_DEGREE;
  const points = Array.from({ length: segments }, (_, index) => {
    const angle = (index / segments) * Math.PI * 2;
    return [longitude + x * Math.cos(angle), latitude + y * Math.sin(angle)];
  });
  return [...points, points[0]];
};

const createFeature = (type, coordinates, properties = {}) => ({
  type: 'Feature',
  properties,
  geometry: { type, coordinates },
});
const createCollection = features => ({ type: 'FeatureCollection', features });

const makeMapGeometry = labels => ({
  rings: createCollection(
    WALKING_RINGS.map(({ radius }) =>
      createFeature('LineString', createCircle(radius))
    )
  ),
  labels: createCollection(
    WALKING_RINGS.map(({ radius, label }) =>
      createFeature(
        'Point',
        [BUILDING_PIN[0], BUILDING_PIN[1] + radius / METRES_PER_DEGREE],
        { text: labels[label] }
      )
    )
  ),
  plot: createCollection([
    createFeature('Polygon', [createCircle(PLOT.radius, PLOT.segments)]),
  ]),
  buildings: createCollection(
    buildingFootprints.map(([height, polygon]) =>
      createFeature('Polygon', [enlargeFootprint(polygon)], {
        height: height + BUILDING_OVERLAP_METRES,
      })
    )
  ),
});

export { BUILDING_PIN, CAMERA_CENTER, MAP_POINTS, makeMapGeometry };
