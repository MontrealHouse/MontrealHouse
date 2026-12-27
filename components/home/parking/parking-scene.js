import {
  BoxGeometry,
  CatmullRomCurve3,
  CylinderGeometry,
  DirectionalLight,
  EdgesGeometry,
  ExtrudeGeometry,
  Group,
  HemisphereLight,
  InstancedMesh,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
  Path,
  Scene,
  Shape,
  ShapeGeometry,
  Vector3,
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

import {
  CHARGING,
  ENTRY,
  INTERNAL,
  LOWER_DESTINATION,
  PARKING_LEVEL,
  SLAB,
  STALL,
  STREET,
  STREET_CENTER,
  UPPER_DESTINATION,
  WALL,
} from './parking-data';

const COLUMN_RANGE = { x: -9.5, xStep: 7.5, z: 7, farZ: 12.2 };
const COLUMN_THICKNESS = 0.4;
const WALL_COLUMNS = 3;
const RAMP_MARK_SPACING = 4;
const ROWS = [
  { start: -13.9, count: 11, z: CHARGING.rowZ },
  { start: INTERNAL.start.x, count: 7, z: -4.3 },
  { start: INTERNAL.start.x, count: 7, z: 4.3 },
  { start: -12, count: 10, lowerCount: 8, z: LOWER_DESTINATION.z },
];
const CAR = {
  wheelX: 0.91,
  wheelZ: 1.3,
  radius: 0.32,
  wheelWidth: 0.26,
  wheelSegments: 10,
  body: { width: 1.92, height: 0.64, depth: 4.15, y: 0.61, radius: 0.17 },
  cabin: {
    width: 1.54,
    height: 0.59,
    depth: 2.28,
    y: 1.02,
    z: -0.17,
    radius: 0.18,
  },
};
const CAR_COLORS = ['slab', 'white', 'muted', 'ink'];
const TIMING = {
  speed: 7.5,
  approach: 2.3,
  parked: 3.2,
  gap: 0.9,
  approachDistance: 2,
  appearance: 0.5,
  departure: 0.75,
  gateStart: 1.2,
  gateLift: 0.75,
  gateEnd: 4.4,
  gateLower: 0.9,
  gateTilt: -1.35,
  chargeSpeed: 3.4,
  chargeIntensity: 1.65,
  chargeVariation: 0.65,
};
const MARKING = { y: 0.012, width: 0.07, height: 0.015, opacity: 0.55 };
const FLOW = {
  upper: [
    { x: 12.6, z: -4, angle: Math.PI },
    { x: 6, z: -9.6, angle: -Math.PI / 2 },
    { x: -3, z: -9.6, angle: -Math.PI / 2 },
    { x: -6, z: 9.6, angle: -Math.PI / 2 },
  ],
  lower: [
    { x: 12.6, z: 4, angle: Math.PI },
    { x: 4, z: 8.4, angle: -Math.PI / 2 },
    { x: -5, z: 8.4, angle: -Math.PI / 2 },
    { x: -12.2, z: 4, angle: Math.PI },
  ],
};
const ARROW_PROFILE = [
  { x: 0, y: -0.85 },
  { x: 0.42, y: -0.18 },
  { x: 0.12, y: -0.18 },
  { x: 0.12, y: 0.8 },
  { x: -0.12, y: 0.8 },
  { x: -0.12, y: -0.18 },
  { x: -0.42, y: -0.18 },
];
const ENTRY_THICKNESS = 0.34;
const UPPER_EXIT = { x: -16.8, z: 9.6, width: 4.6, depth: 3.8 };
const RAIL = { height: 0.8, width: 0.14, center: 0.24, upperHeight: 0.95 };
const CHARGER = { width: 0.54, height: 0.88, depth: 0.28, y: 1.26, z: -17 };
const CHARGE_LIGHT = {
  width: 0.34,
  height: 0.12,
  depth: 0.055,
  y: 1.52,
  z: -16.83,
  idle: 0.7,
};
const CHARGE_MARK = { width: 2.32, height: 0.016, depth: 4.76, y: 0.015 };
const STREET_MARK = {
  width: 1.6,
  height: 0.018,
  depth: 0.12,
  step: 3,
  count: 5,
};
const STREET_THICKNESS = 0.4;
const GATE = {
  gap: 0.3,
  zOffset: 0.7,
  post: 0.32,
  postHeight: 1.14,
  armHeight: 1.02,
  stripeSize: 0.12,
  stripeWidth: 0.5,
  stripeOffset: 0.3,
  stripes: 7,
};
const LIGHT = { x: -9, y: 22, z: 13, direct: 1.85, ambient: 1.55 };
const RAMP_BLEND = { first: 0.25, last: 0.75 };
const RAMP_LEAD = { x: ENTRY.start.x, y: STREET.y, z: 40.7 };
const OCCUPANCY_PERIOD = 4;
const BAY_MATCH_TOLERANCE = 0.01;
const SMOOTHSTEP_COEFFICIENT = 3;
const SURFACE_ROUGHNESS = 0.85;
const GLASS_ROUGHNESS = 0.32;
const EDGE_OPACITY = 0.25;

const WHEEL_POSITIONS = [-CAR.wheelX, CAR.wheelX].flatMap(x =>
  [-CAR.wheelZ, CAR.wheelZ].map(z => ({ x, y: CAR.radius, z }))
);

const toVector = point => new Vector3().copy(point);
const createMaterial = (color, options) =>
  new MeshStandardMaterial({ color, roughness: SURFACE_ROUGHNESS, ...options });
const clamp = value => Math.min(Math.max(value, 0), 1);
const smooth = value => value * value * (SMOOTHSTEP_COEFFICIENT - 2 * value);

function createBoxBuilder(geometry) {
  return (parent, paint, { width, height, depth, x = 0, y = 0, z = 0 }) => {
    const box = new Mesh(geometry, paint);
    box.scale.set(width, height, depth);
    box.position.set(x, y, z);
    parent.add(box);
  };
}

function addSlab(level, { y, isUpper }, paints) {
  const { halfWidth, halfDepth, thickness } = SLAB;
  const outline = new Shape();
  outline.moveTo(-halfWidth, -halfDepth);
  outline.lineTo(halfWidth, -halfDepth);
  outline.lineTo(halfWidth, halfDepth);
  outline.lineTo(-halfWidth, halfDepth);
  outline.closePath();

  if (isUpper) {
    const cutout = new Path();
    const left = INTERNAL.start.x;
    const right = INTERNAL.end.x;
    const edge = INTERNAL.width / 2;
    cutout.moveTo(left, -edge);
    cutout.lineTo(left, edge);
    cutout.lineTo(right, edge);
    cutout.lineTo(right, -edge);
    cutout.closePath();
    outline.holes.push(cutout);
  }

  const slab = new ExtrudeGeometry(outline, {
    depth: thickness,
    bevelEnabled: false,
  });
  slab.rotateX(-Math.PI / 2);
  slab.translate(0, y - thickness, 0);
  level.add(
    new Mesh(slab, paints.slab),
    new LineSegments(new EdgesGeometry(slab), paints.edge)
  );
}

function addWalls(level, { y, isUpper }, { box, paints }) {
  const { halfWidth, halfDepth, thickness } = SLAB;
  const { height, thickness: wall } = WALL;
  const center = y + height / 2;

  box(level, paints.slab, {
    width: halfWidth * 2,
    height,
    depth: wall,
    y: center,
    z: -halfDepth,
  });
  box(level, paints.slab, {
    width: wall,
    height,
    depth: halfDepth * 2,
    x: halfWidth,
    y: center,
  });

  for (let column = 0; column < WALL_COLUMNS; column++) {
    for (const distance of [COLUMN_RANGE.z, COLUMN_RANGE.farZ]) {
      for (const sign of [-1, 1]) {
        box(level, paints.slab, {
          width: COLUMN_THICKNESS,
          height,
          depth: COLUMN_THICKNESS,
          x: COLUMN_RANGE.x + column * COLUMN_RANGE.xStep,
          y: center,
          z: sign * distance,
        });
      }
    }
  }

  if (isUpper) {
    for (const side of [-1, 1]) {
      box(level, paints.slab, {
        width: INTERNAL.end.x - INTERNAL.start.x,
        height: RAIL.upperHeight,
        depth: RAIL.width,
        x: (INTERNAL.end.x + INTERNAL.start.x) / 2,
        y: RAIL.upperHeight / 2,
        z: (side * INTERNAL.width) / 2,
      });
    }
    box(level, paints.slab, {
      ...UPPER_EXIT,
      height: thickness,
      y: -thickness / 2,
    });
  }
}

function getStallsForRow(row, { y, isUpper }) {
  const count = isUpper ? row.count : (row.lowerCount ?? row.count);
  const target = isUpper ? UPPER_DESTINATION : LOWER_DESTINATION;
  const lines = Array.from({ length: count + 1 }, (_, index) => ({
    x: row.start + index * STALL.width,
    y: y + MARKING.y,
    z: row.z,
  }));
  const spots = Array.from({ length: count }, (_, index) => ({
    x: row.start + index * STALL.width + STALL.width / 2,
    y,
    z: row.z,
  }));
  const parked = spots.filter(
    (spot, index) =>
      (row.z !== target.z ||
        Math.abs(spot.x - target.x) >= BAY_MATCH_TOLERANCE) &&
      (index + Math.round(Math.abs(row.z))) % OCCUPANCY_PERIOD !== 0
  );
  return { lines, parked };
}

function addStalls(level, floor, { unitBox, paints }) {
  const rows = ROWS.map(row => getStallsForRow(row, floor));
  const lines = rows.flatMap(row => row.lines);
  const marks = new InstancedMesh(unitBox, paints.mark, lines.length);
  const transform = new Object3D();
  transform.scale.set(MARKING.width, MARKING.height, STALL.depth);
  lines.forEach((point, index) => {
    transform.position.copy(point);
    transform.updateMatrix();
    marks.setMatrixAt(index, transform.matrix);
  });
  level.add(marks);
  return rows.flatMap(row => row.parked);
}

function addChargers(scene, { box, paints }) {
  for (const x of [CHARGING.firstX, UPPER_DESTINATION.x, CHARGING.lastX]) {
    box(scene, paints.accent, { ...CHARGER, x });
    box(scene, paints.mark, { ...CHARGE_MARK, x, z: CHARGING.rowZ });
    box(scene, paints.charging, { ...CHARGE_LIGHT, x });
  }
}

function createArrowGeometry() {
  const shape = new Shape();
  const [tip, ...outline] = ARROW_PROFILE;
  shape.moveTo(tip.x, tip.y);
  outline.forEach(({ x, y }) => shape.lineTo(x, y));
  shape.closePath();
  return new ShapeGeometry(shape).rotateX(-Math.PI / 2);
}

function addArrow(parent, { arrow, paints }, { x = 0, y = 0, z, angle = 0 }) {
  const marker = new Mesh(arrow, paints.mark);
  marker.position.set(x, y + MARKING.y, z);
  marker.rotation.y = angle;
  parent.add(marker);
}

function addRamp(scene, ramp, resources) {
  const { box, paints } = resources;
  const start = toVector(ramp.start);
  const end = toVector(ramp.end);
  const length = end.distanceTo(start);
  const group = new Group();
  group.position.copy(start).lerp(end, 1 / 2);
  group.lookAt(end);

  box(group, paints.white, {
    width: ramp.width,
    height: ENTRY_THICKNESS,
    depth: length,
    y: -ENTRY_THICKNESS / 2,
  });
  for (const edge of [-1, 1]) {
    box(group, paints.slab, {
      width: RAIL.width,
      height: RAIL.height,
      depth: length,
      x: (edge * ramp.width) / 2,
      y: RAIL.center,
    });
  }
  for (const offset of [-1, 0, 1]) {
    addArrow(group, resources, {
      z: (offset * length) / RAMP_MARK_SPACING,
    });
  }
  scene.add(group);
}

function addStreet(scene, { box, paints }) {
  const { x, y, z } = STREET_CENTER;
  box(scene, paints.slab, {
    width: STREET.width,
    height: STREET_THICKNESS,
    depth: STREET.depth,
    x,
    y: y - STREET_THICKNESS / 2,
    z,
  });
  const halfMarkings = Math.floor(STREET_MARK.count / 2);
  for (let index = -halfMarkings; index <= halfMarkings; index++) {
    box(scene, paints.mark, {
      ...STREET_MARK,
      x: x + index * STREET_MARK.step,
      y: y + MARKING.y,
      z,
    });
  }

  const postX = ENTRY.start.x + ENTRY.width / 2 + GATE.gap;
  const gateZ = ENTRY.start.z + GATE.zOffset;
  box(scene, paints.ink, {
    width: GATE.post,
    height: GATE.postHeight,
    depth: GATE.post,
    x: postX,
    y: y + GATE.postHeight / 2,
    z: gateZ,
  });

  const barrier = new Group();
  barrier.position.set(postX, y + GATE.armHeight, gateZ);
  for (let index = 0; index < GATE.stripes; index++) {
    const paint = index % 2 ? paints.white : paints.accent;
    box(barrier, paint, {
      width: GATE.stripeWidth,
      height: GATE.stripeSize,
      depth: GATE.stripeSize,
      x: -GATE.stripeOffset - index * GATE.stripeWidth,
    });
  }
  scene.add(barrier);
  return barrier;
}

function createCarGeometry() {
  const round = part =>
    new RoundedBoxGeometry(part.width, part.height, part.depth, 2, part.radius);
  const body = round(CAR.body);
  body.translate(0, CAR.body.y, 0);
  const cabin = round(CAR.cabin);
  cabin.translate(0, CAR.cabin.y, CAR.cabin.z);
  const wheel = new CylinderGeometry(
    CAR.radius,
    CAR.radius,
    CAR.wheelWidth,
    CAR.wheelSegments
  );
  wheel.rotateZ(Math.PI / 2);
  return { body, cabin, wheel };
}

function addParkedCars(scene, cars, { geometry, paints }) {
  const body = new InstancedMesh(geometry.body, paints.white, cars.length);
  const cabins = new InstancedMesh(geometry.cabin, paints.glass, cars.length);
  const wheels = new InstancedMesh(
    geometry.wheel,
    paints.ink,
    cars.length * WHEEL_POSITIONS.length
  );
  const transform = new Object3D();

  cars.forEach(({ x, y, z }, index) => {
    transform.position.set(x, y, z);
    transform.rotation.y = z < 0 ? Math.PI : 0;
    transform.updateMatrix();
    body.setMatrixAt(index, transform.matrix);
    cabins.setMatrixAt(index, transform.matrix);
    body.setColorAt(index, paints[CAR_COLORS[index % CAR_COLORS.length]].color);

    WHEEL_POSITIONS.forEach((wheel, wheelIndex) => {
      transform.position.set(x + wheel.x, y + wheel.y, z + wheel.z);
      transform.updateMatrix();
      wheels.setMatrixAt(
        index * WHEEL_POSITIONS.length + wheelIndex,
        transform.matrix
      );
    });
  });

  scene.add(body, cabins, wheels);
}

function createMovingCar(scene, { geometry, paints }) {
  const car = new Group();
  car.add(
    new Mesh(geometry.body, paints.accent),
    new Mesh(geometry.cabin, paints.glass)
  );
  for (const point of WHEEL_POSITIONS) {
    const wheel = new Mesh(geometry.wheel, paints.ink);
    wheel.position.copy(point);
    car.add(wheel);
  }
  scene.add(car);
  return car;
}

function getRampPoints(ramp) {
  const start = toVector(ramp.start);
  const end = toVector(ramp.end);
  return [
    start,
    start.clone().lerp(end, RAMP_BLEND.first),
    start.clone().lerp(end, RAMP_BLEND.last),
    end,
  ];
}

function createRoutes() {
  const low = PARKING_LEVEL.LOWER;
  const high = PARKING_LEVEL.UPPER;
  const entry = [
    toVector(RAMP_LEAD),
    ...getRampPoints(ENTRY),
    ...[
      { x: 12.4, y: low, z: 12.7 },
      { x: 9.2, y: low, z: 8.6 },
    ].map(toVector),
  ];
  const upperRoute = [
    ...entry,
    ...[
      { x: 4, y: low, z: 8.4 },
      { x: -8, y: low, z: 8.4 },
      { x: -12, y: low, z: 5 },
      { x: -12, y: low, z: 1 },
    ].map(toVector),
    ...getRampPoints(INTERNAL),
    ...[
      { x: 10.8, y: high, z: -0.7 },
      { x: 12, y: high, z: -5.8 },
      { x: 9.4, y: high, z: -9.4 },
      { x: 6, y: high, z: -10.3 },
      UPPER_DESTINATION,
    ].map(toVector),
  ];
  const lowerRoute = [
    ...entry,
    ...[
      { x: 3.2, y: low, z: 8.4 },
      { ...LOWER_DESTINATION, z: 11.4 },
      LOWER_DESTINATION,
    ].map(toVector),
  ];

  return [upperRoute, lowerRoute].map(points => {
    const curve = new CatmullRomCurve3(points);
    return { curve, duration: Math.max(1, curve.getLength() / TIMING.speed) };
  });
}

function createAnimation({ car, barrier, charging }) {
  const routes = createRoutes();
  const tangent = new Vector3();
  const firstLength =
    routes[0].duration + TIMING.approach + TIMING.parked + TIMING.gap;
  const cycleLength =
    firstLength +
    routes[1].duration +
    TIMING.approach +
    TIMING.parked +
    TIMING.gap;

  const place = (curve, progress) => {
    curve.getPointAt(progress, car.position);
    curve.getTangentAt(progress, tangent);
    car.lookAt(tangent.add(car.position));
  };

  return seconds => {
    if (seconds === null) {
      place(routes[0].curve, 1);
      car.scale.setScalar(1);
      barrier.rotation.z = 0;
      charging.emissiveIntensity = TIMING.chargeIntensity;
      return;
    }

    const cycleTime = seconds % cycleLength;
    const isUpper = cycleTime < firstLength;
    const time = isUpper ? cycleTime : cycleTime - firstLength;
    const { curve, duration } = routes[isUpper ? 0 : 1];
    const progress = clamp((time - TIMING.approach) / duration);
    const fade = smooth(
      clamp(
        (duration + TIMING.approach + TIMING.parked - time) / TIMING.departure
      )
    );

    place(curve, smooth(progress));
    if (progress === 0) {
      car.position.z +=
        TIMING.approachDistance * (1 - smooth(clamp(time / TIMING.approach)));
    }
    car.scale.setScalar(fade * smooth(clamp(time / TIMING.appearance)));
    barrier.rotation.z =
      TIMING.gateTilt *
      smooth(clamp((time - TIMING.gateStart) / TIMING.gateLift)) *
      smooth(clamp((TIMING.gateEnd - time) / TIMING.gateLower));
    charging.emissiveIntensity =
      isUpper && progress === 1
        ? TIMING.chargeIntensity +
          Math.sin(seconds * TIMING.chargeSpeed) * TIMING.chargeVariation
        : CHARGE_LIGHT.idle;
  };
}

function createParkingScene(palette) {
  const scene = new Scene();
  const overhead = new DirectionalLight(palette.white, LIGHT.direct);
  overhead.position.copy(LIGHT);
  scene.add(
    overhead,
    new HemisphereLight(palette.white, palette.muted, LIGHT.ambient)
  );

  const paints = {
    slab: createMaterial(palette.slab),
    white: createMaterial(palette.white),
    muted: createMaterial(palette.muted),
    ink: createMaterial(palette.ink),
    accent: createMaterial(palette.accent),
    glass: createMaterial(palette.ink, { roughness: GLASS_ROUGHNESS }),
    charging: createMaterial(palette.white, {
      emissive: palette.accent,
      emissiveIntensity: CHARGE_LIGHT.idle,
    }),
    mark: new MeshBasicMaterial({
      color: palette.muted,
      transparent: true,
      opacity: MARKING.opacity,
      depthWrite: false,
    }),
    edge: new LineBasicMaterial({
      color: palette.ink,
      transparent: true,
      opacity: EDGE_OPACITY,
    }),
  };
  const unitBox = new BoxGeometry();
  const resources = {
    arrow: createArrowGeometry(),
    unitBox,
    box: createBoxBuilder(unitBox),
    paints,
    geometry: createCarGeometry(),
  };
  const parked = [];

  for (const y of [PARKING_LEVEL.UPPER, PARKING_LEVEL.LOWER]) {
    const level = new Group();
    const floor = { y, isUpper: y === PARKING_LEVEL.UPPER };
    addSlab(level, floor, paints);
    addWalls(level, floor, resources);
    parked.push(...addStalls(level, floor, resources));
    const flow = floor.isUpper ? FLOW.upper : FLOW.lower;
    flow.forEach(mark => addArrow(level, resources, { ...mark, y }));
    scene.add(level);
  }

  addChargers(scene, resources);
  addRamp(scene, ENTRY, resources);
  addRamp(scene, INTERNAL, resources);
  const barrier = addStreet(scene, resources);
  addParkedCars(scene, parked, resources);
  const car = createMovingCar(scene, resources);

  return {
    scene,
    update: createAnimation({ car, barrier, charging: paints.charging }),
  };
}

export { createParkingScene };
