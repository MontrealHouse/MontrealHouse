const PARKING_PHOTO = {
  src: '/images/landing/parking/parking.webp',
  sizes: '(min-width: 1024px) 65vw, 100vw',
};

const PARKING_SHELTER = {
  wide: {
    src: '/images/landing/parking/shelter.webp',
    width: 1672,
    height: 941,
  },
  portrait: {
    src: '/images/landing/parking/shelter-tall.webp',
    width: 1000,
    height: 1250,
  },
  sizes: '(min-width: 1024px) 65vw, 100vw',
};

const PARKING_LEVEL = { UPPER: 0, LOWER: -11 };
const SLAB = { halfWidth: 14.5, halfDepth: 17.4, thickness: 0.5 };
const WALL = { height: 2.6, thickness: 0.3 };
const STALL = { width: 2.5, depth: 5 };
const STREET = { y: 0.3, z: 36.4, depth: 5, width: 20 };
const ENTRY = {
  start: { x: 12.6, y: STREET.y, z: STREET.z },
  end: { x: 12.6, y: PARKING_LEVEL.LOWER, z: SLAB.halfDepth },
  width: 3.6,
};
const INTERNAL = {
  start: { x: -9.5, y: PARKING_LEVEL.LOWER, z: 0 },
  end: { x: 8, y: PARKING_LEVEL.UPPER, z: 0 },
  width: 3.6,
};
const CHARGING = { firstX: 2.35, lastX: 7.35, rowZ: -14.9 };
const UPPER_DESTINATION = { x: 4.85, y: PARKING_LEVEL.UPPER, z: CHARGING.rowZ };
const LOWER_DESTINATION = { x: -0.75, y: PARKING_LEVEL.LOWER, z: 14.9 };
const STREET_CENTER = { x: 6, y: STREET.y, z: STREET.z + STREET.depth / 2 };
const LABEL_POSITIONS = {
  upper: { x: -SLAB.halfWidth, y: 4, z: -SLAB.halfDepth },
  lower: { x: -SLAB.halfWidth, y: -10.8, z: SLAB.halfDepth },
  entrance: { x: ENTRY.start.x, y: 2.5, z: STREET.z + 1 },
  exit: { x: -18, y: 1.2, z: 9.6 },
  charging: { x: UPPER_DESTINATION.x, y: 3.1, z: -SLAB.halfDepth },
};

export {
  CHARGING,
  ENTRY,
  INTERNAL,
  LABEL_POSITIONS,
  LOWER_DESTINATION,
  PARKING_LEVEL,
  PARKING_PHOTO,
  PARKING_SHELTER,
  SLAB,
  STALL,
  STREET,
  STREET_CENTER,
  UPPER_DESTINATION,
  WALL,
};
