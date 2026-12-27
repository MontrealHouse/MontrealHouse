import { OrthographicCamera, Vector3, WebGLRenderer } from 'three';

import {
  LABEL_POSITIONS,
  PARKING_LEVEL,
  SLAB,
  STREET,
  STREET_CENTER,
  WALL,
} from './parking-data';
import { createParkingScene } from './parking-scene';

const CAMERA_DISTANCE = 150;
const CAMERA_ELEVATION = 40;
const CAMERA_AZIMUTH = -36;
const CAMERA_SWAY = 7;
const DEGREES_IN_HALF_TURN = 180;
const DEGREES_TO_RADIANS = Math.PI / DEGREES_IN_HALF_TURN;
const CAMERA_NEAR = 0.1;
const CAMERA_FAR = 400;
const CAMERA_SWAY_SPEED = 0.16;
const LABEL_INSET = 4;
const MILLISECONDS_PER_SECOND = 1000;
const VIEW_PADDING = 1.08;
const MAX_PIXEL_RATIO = 2;

const ROAD_EDGE = STREET.z + STREET.depth;
const PALETTE = {
  slab: '--color-grey',
  white: '--color-white',
  muted: '--color-mauve',
  ink: '--color-brown',
  accent: '--color-primary',
};

const FIT_POINTS = [
  ...[PARKING_LEVEL.UPPER, PARKING_LEVEL.LOWER].flatMap(level =>
    [-SLAB.halfWidth, SLAB.halfWidth].flatMap(x =>
      [-SLAB.halfDepth, SLAB.halfDepth].flatMap(z =>
        [level - SLAB.thickness, level + WALL.height].map(
          y => new Vector3(x, y, z)
        )
      )
    )
  ),
  new Vector3(STREET_CENTER.x - STREET.width / 2, STREET.y, ROAD_EDGE),
  new Vector3(
    STREET_CENTER.x + STREET.width / 2,
    LABEL_POSITIONS.entrance.y,
    ROAD_EDGE
  ),
];

const getPalette = container => {
  const computed = getComputedStyle(container);
  return Object.fromEntries(
    Object.entries(PALETTE).map(([key, token]) => [
      key,
      computed.getPropertyValue(token).trim(),
    ])
  );
};

function disposeScene(scene) {
  const resources = new Set();
  scene.traverse(object => {
    if (object.isInstancedMesh) {
      resources.add(object);
    }
    if (object.geometry) {
      resources.add(object.geometry);
    }
    if (object.material) {
      resources.add(object.material);
    }
  });
  resources.forEach(resource => resource.dispose());
}

function createCamera() {
  const camera = new OrthographicCamera(-1, 1, 1, -1, CAMERA_NEAR, CAMERA_FAR);
  const direction = new Vector3();
  const right = new Vector3();
  const up = new Vector3();
  const center = new Vector3();
  const elevation = CAMERA_ELEVATION * DEGREES_TO_RADIANS;

  const fit = (aspect, seconds) => {
    const sway =
      seconds === null
        ? 0
        : Math.sin(seconds * CAMERA_SWAY_SPEED) * CAMERA_SWAY;
    const angle = (CAMERA_AZIMUTH + sway) * DEGREES_TO_RADIANS;
    direction.set(
      Math.sin(angle) * Math.cos(elevation),
      Math.sin(elevation),
      Math.cos(angle) * Math.cos(elevation)
    );
    right.set(Math.cos(angle), 0, -Math.sin(angle));
    up.crossVectors(direction, right);

    const horizontal = FIT_POINTS.map(point => point.dot(right));
    const vertical = FIT_POINTS.map(point => point.dot(up));
    const left = Math.min(...horizontal);
    const rightEdge = Math.max(...horizontal);
    const bottom = Math.min(...vertical);
    const top = Math.max(...vertical);
    const halfHeight =
      Math.max((top - bottom) / 2, (rightEdge - left) / 2 / aspect) *
      VIEW_PADDING;

    center
      .copy(right)
      .multiplyScalar((left + rightEdge) / 2)
      .addScaledVector(up, (top + bottom) / 2);
    camera.position.copy(center).addScaledVector(direction, CAMERA_DISTANCE);
    camera.lookAt(center);
    camera.left = -halfHeight * aspect;
    camera.right = halfHeight * aspect;
    camera.bottom = -halfHeight;
    camera.top = halfHeight;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
  };

  return { camera, fit };
}

function createLabelProjector(container) {
  const point = new Vector3();
  const labels = [...container.querySelectorAll('[data-parking-label]')].map(
    element => ({
      element,
      position: new Vector3().copy(
        LABEL_POSITIONS[element.dataset.parkingLabel]
      ),
      width: 0,
    })
  );

  const measure = () => {
    labels.forEach(label => {
      label.width = label.element.offsetWidth;
    });
  };
  const place = (camera, width, height) => {
    labels.forEach(label => {
      point.copy(label.position).project(camera);
      const left = ((point.x + 1) * width - label.width) / 2;
      const x = Math.max(
        LABEL_INSET,
        Math.min(left, width - label.width - LABEL_INSET)
      );
      const y = ((1 - point.y) * height) / 2;
      label.element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
  };

  return { measure, place };
}

function createParkingRenderer({ canvas, container, onAvailability }) {
  const attributes = {
    antialias: true,
    alpha: true,
    powerPreference: 'low-power',
  };
  const context = canvas.getContext('webgl2', attributes);
  if (!context) {
    return null;
  }

  const renderer = new WebGLRenderer({ canvas, context });
  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO)
  );
  const { scene, update } = createParkingScene(getPalette(container));
  const { camera, fit } = createCamera();
  const labels = createLabelProjector(container);
  let width = 1;
  let height = 1;
  let elapsed = 0;
  let previousFrame = null;
  let isAvailable = true;
  let isPlaying = false;
  let hasMotion = false;

  const render = () => {
    if (!isAvailable) {
      return;
    }
    const time = hasMotion ? elapsed : null;
    update(time);
    fit(width / height, time);
    renderer.render(scene, camera);
    labels.place(camera, width, height);
  };

  const resize = () => {
    width = Math.max(container.clientWidth, 1);
    height = Math.max(container.clientHeight, 1);
    renderer.setSize(width, height, false);
    labels.measure();
    render();
  };

  const tick = timestamp => {
    if (previousFrame !== null) {
      elapsed += (timestamp - previousFrame) / MILLISECONDS_PER_SECOND;
    }
    previousFrame = timestamp;
    render();
  };

  const syncPlayback = () => {
    previousFrame = null;
    renderer.setAnimationLoop(
      isAvailable && isPlaying && hasMotion ? tick : null
    );
    render();
  };

  const setPlayback = playback => {
    isPlaying = playback.isPlaying;
    hasMotion = playback.hasMotion;
    syncPlayback();
  };

  const handleContextLoss = () => {
    isAvailable = false;
    syncPlayback();
    onAvailability(false);
  };

  const handleContextRestore = () => {
    isAvailable = true;
    resize();
    syncPlayback();
    onAvailability(true);
  };

  const observer = new ResizeObserver(resize);
  observer.observe(container);
  document.fonts.addEventListener('loadingdone', resize);
  canvas.addEventListener('webglcontextlost', handleContextLoss);
  canvas.addEventListener('webglcontextrestored', handleContextRestore);
  resize();

  const dispose = () => {
    observer.disconnect();
    document.fonts.removeEventListener('loadingdone', resize);
    canvas.removeEventListener('webglcontextlost', handleContextLoss);
    canvas.removeEventListener('webglcontextrestored', handleContextRestore);
    renderer.setAnimationLoop(null);
    disposeScene(scene);
    renderer.dispose();
  };

  return { dispose, setPlayback };
}

export { createParkingRenderer };
