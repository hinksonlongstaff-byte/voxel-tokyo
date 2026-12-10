import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { Block, BLOCKS, HOTBAR } from '../shared/blocks.js';
import type { BlockId } from '../shared/blocks.js';
import { DEFAULT_ATMOSPHERE } from '../shared/protocol.js';
import type { Atmosphere, CameraMode, PlayerPose, PlayerState, TimeOfDay } from '../shared/protocol.js';
import {
  ASAKUSA, AVENUE, CASTLE, CHUNK_COUNT, CHUNK_SIZE, CHUNKS_X, CHUNKS_Z, isInsideWorld,
  MATSURI, ONSEN, readVoxel, RIVER, SHRINE, SPAWN, TOWER, VIADUCT, voxelIndex, WORLD_DEPTH, WORLD_HEIGHT, WORLD_WIDTH,
} from '../shared/tokyoWorld.js';
import type { VoxelPosition } from '../shared/tokyoWorld.js';
import { CityLife } from './cityLife.js';
import { CityProps } from './cityProps.js';
import { attachCityMaterialEnhancements, VoxelLightField } from './lightField.js';
import type { CityShaderUniforms } from './lightField.js';
import { createMicroCity } from './microDetails.js';
import type { MicroCityLayer } from './microDetails.js';
import { createPostFxPasses } from './postfx.js';
import type { CityPostFx } from './postfx.js';
import { applyTextureAnisotropy, limitAtlasMipLevels } from './textures.js';
import { buildChunkMeshes, createChunkMaterials, disposeChunk, ROOF_REBUILD_RADIUS } from './voxelMesher.js';

export type RenderQuality = 'high' | 'low';

type Point = readonly [number, number, number];

interface LandmarkView {
  eye: Point;
  target: Point;
  walk: Point;
  look: Point;
  fly: boolean;
}

const LANDMARKS = {
  overview: {
    eye: [-88, 225, 364], target: [WORLD_WIDTH / 2, 9, WORLD_DEPTH / 2],
    walk: [SPAWN.x, SPAWN.y, SPAWN.z], look: [AVENUE.center, 3.5, AVENUE.center], fly: false,
  },
  shibuya: {
    eye: [AVENUE.center - 31, 34, AVENUE.center + 36], target: [AVENUE.center + 2, 7, AVENUE.center - 2],
    walk: [SPAWN.x, SPAWN.y, SPAWN.z], look: [AVENUE.center + 15, 9, AVENUE.center - 12], fly: false,
  },
  tower: {
    eye: [TOWER.x - 78, 53, TOWER.z + 64], target: [TOWER.x + 0.5, TOWER.mainDeckY + 1, TOWER.z + 0.5],
    walk: [TOWER.x + 0.5, 2, TOWER.z + 16.5], look: [TOWER.x + 0.5, 24, TOWER.z + 0.5], fly: false,
  },
  asakusa: {
    eye: [ASAKUSA.axisX + 46, 44, AVENUE.center], target: [ASAKUSA.axisX, 21, ASAKUSA.pagodaZ + 28],
    walk: [ASAKUSA.axisX + 0.5, 2, ASAKUSA.maxZ + 0.5], look: [ASAKUSA.axisX + 0.5, 8, ASAKUSA.gateZ], fly: false,
  },
  matsuri: {
    eye: [MATSURI.x - 28, 24, MATSURI.z + 28], target: [MATSURI.x, 8, MATSURI.z],
    walk: [MATSURI.x + 0.5, 2, MATSURI.maxZ - 2.5], look: [MATSURI.x + 0.5, 7, MATSURI.z], fly: false,
  },
  onsen: {
    eye: [ONSEN.maxX + 23, 43, ONSEN.maxZ + 19], target: [ONSEN.pool.x - 11, 4, ONSEN.pool.z + 11],
    walk: [ONSEN.entrance.x + 0.5, 2, ONSEN.entrance.z + 7.5], look: [ONSEN.entrance.x + 0.5, 6.6, ONSEN.entrance.z], fly: false,
  },
  hanamachi: {
    eye: [SHRINE.x - 62, 58, AVENUE.center + 2], target: [SHRINE.x - 24, 5, SHRINE.minZ - 7],
    walk: [SHRINE.x + 0.5, 2, SHRINE.gates[0] - 1.5], look: [SHRINE.x + 0.5, 6, SHRINE.frontZ], fly: false,
  },
  castle: {
    eye: [CASTLE.x + 52, 43, CASTLE.z - 46], target: [CASTLE.x, 15, CASTLE.z],
    walk: [CASTLE.x + 0.5, 2, CASTLE.minZ + 1.5], look: [CASTLE.x + 0.5, 18, CASTLE.z], fly: false,
  },

  train: {
    eye: [VIADUCT.station.minX - 35, 31, -32], target: [AVENUE.center, VIADUCT.railY + 2, VIADUCT.station.minZ],
    walk: [AVENUE.center + 0.5, VIADUCT.railY + 4, VIADUCT.station.minZ + 1.5],
    look: [AVENUE.center + 10, VIADUCT.railY + 2, VIADUCT.tracks[0].z], fly: true,
  },
  river: {
    eye: [RIVER.maxX - 3, 38, RIVER.taikobashi.centerZ + 27], target: [(RIVER.minX + RIVER.maxX) / 2, 7, (AVENUE.center + RIVER.taikobashi.centerZ) / 2],
    walk: [RIVER.bankX - 1.5, 2, RIVER.taikobashi.centerZ - 7.5],
    look: [RIVER.minX + 10.5, 5, RIVER.taikobashi.centerZ], fly: false,
  },
} satisfies Record<string, LandmarkView>;

export type Landmark = keyof typeof LANDMARKS;

export function isLandmark(value: string | undefined): value is Landmark {
  return value !== undefined && Object.hasOwn(LANDMARKS, value);
}

const LIGHTING = {
  night: {
    top: 0x090c1c, horizon: 0x2b2348, fog: 0x18172f, sky: 0x8fa9ec, ground: 0x37385e, key: 0xb0c6ff,
    density: 0.0022, ambient: 0.44, sun: 1.54, glow: 2.55, bloom: 0.56, bloomThreshold: 0.96, bloomRadius: 0.42,
    pools: 1.13, stars: 1, exposure: 1.10, gi: 1.52, sunOffset: [-126, 104, 72] as Point,
    rimColor: 0x4e7aff, rim: 0.58, shafts: 0.07, shaftColor: 0x8298ff,
    moon: 1, cityLights: 1,
    gradeTint: 0xf9eeff, shadowTint: 0x0c1026, saturation: 1.15, contrast: 1.07,
  },
  dusk: {
    top: 0x2c345c, horizon: 0xe68466, fog: 0x8f5d73, sky: 0x9ca9dc, ground: 0x55465e, key: 0xffba83,
    density: 0.0019, ambient: 0.86, sun: 4.15, glow: 2.20, bloom: 0.46, bloomThreshold: 0.90, bloomRadius: 0.40,
    pools: 0.66, stars: 0.24, exposure: 1.06, gi: 0.85, sunOffset: [-168, 46, 84] as Point,
    rimColor: 0x9e6ed8, rim: 0.62, shafts: 0.22, shaftColor: 0xffbc72,
    moon: 0, cityLights: 0.53,
    gradeTint: 0xfff0e0, shadowTint: 0x1b1224, saturation: 1.12, contrast: 1.05,
  },
  day: {
    top: 0x4b8ed4, horizon: 0xd8e6f5, fog: 0xb9cce0, sky: 0xdcecff, ground: 0x9996ab, key: 0xfff1d6,
    density: 0.0013, ambient: 1.16, sun: 4.00, glow: 1.05, bloom: 0.16, bloomThreshold: 1.05, bloomRadius: 0.26,
    pools: 0.10, stars: 0, exposure: 1.02, gi: 0.22, sunOffset: [-122, 134, 68] as Point,
    rimColor: 0x8cc4ff, rim: 0.64, shafts: 0.10, shaftColor: 0xffe4ba,
    moon: 0, cityLights: 0.10,
    gradeTint: 0xfffbf4, shadowTint: 0x101826, saturation: 1.05, contrast: 1.03,
  },
};

const MOON_DIRECTION = new THREE.Vector3(0.36, 0.36, -0.86).normalize();

const LIGHT_POOLS = [
  { position: [AVENUE.center - 0.5, 8, AVENUE.center + 1.5], color: 0xfa79c4, power: 145, distance: 24 },
  { position: [TOWER.x + 0.5, TOWER.mainDeckY - 1, TOWER.z + 5], color: 0xffac62, power: 152, distance: 19 },
  { position: [ASAKUSA.axisX + 3, 11, ASAKUSA.pagodaZ + 9], color: 0xff985a, power: 140, distance: 26 },
  { position: [MATSURI.x + 0.5, 8, MATSURI.z + 1], color: 0xffb378, power: 105, distance: 24 },
  { position: [ONSEN.pool.x, 4, ONSEN.pool.z], color: 0x9debd7, power: 28, distance: 14 },
  { position: [CASTLE.x + 2, 14, CASTLE.z - 10], color: 0xffdcb1, power: 130, distance: 29 },

] satisfies { position: Point; color: number; power: number; distance: number }[];

function distanceFromCenter(index: number): number {
  const dx = index % CHUNKS_X + 0.5 - CHUNKS_X / 2;
  const dz = Math.floor(index / CHUNKS_X) + 0.5 - CHUNKS_Z / 2;
  return dx * dx + dz * dz;
}

const CHUNK_ORDER = Array.from({ length: CHUNK_COUNT }, (_, index) => index)
  .sort((a, b) => distanceFromCenter(a) - distanceFromCenter(b));
const CHUNKS_PER_FRAME = 14;
const CHUNK_BUILD_BUDGET_MS = 6;
const EYE_HEIGHT = 1.53;
const PLAYER_HEIGHT = 1.73;
const PLAYER_RADIUS = 0.27;
const BUILD_RANGE = 8;
const MAX_FLY_HEIGHT = WORLD_HEIGHT + 12;
const EPSILON = 0.0001;
const MOVEMENT_KEYS = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'Space', 'ShiftLeft', 'ShiftRight', 'KeyF']);

interface RayHit {
  block: VoxelPosition;
  previous: VoxelPosition | null;
}

interface Transition {
  fromEye: THREE.Vector3;
  fromTarget: THREE.Vector3;
  eye: THREE.Vector3;
  target: THREE.Vector3;
  elapsed: number;
}

interface Drag {
  pointerId: number;
  button: number;
  x: number;
  y: number;
  travel: number;
}

interface Visitor {
  model: THREE.Group;
  body: THREE.Group;
  label: THREE.Sprite;
  tint: THREE.MeshLambertMaterial;
  player: PlayerState;
  phase: number;
}

function boundaryDistance(cell: number, origin: number, direction: number): number {
  if (direction > 0) return (cell + 1 - origin) / direction;
  if (direction < 0) return (cell - origin) / direction;
  return Infinity;
}

function raycast(world: Uint8Array, origin: THREE.Vector3, direction: THREE.Vector3): RayHit | null {
  let x = Math.floor(origin.x);
  let y = Math.floor(origin.y);
  let z = Math.floor(origin.z);
  let nextX = boundaryDistance(x, origin.x, direction.x);
  let nextY = boundaryDistance(y, origin.y, direction.y);
  let nextZ = boundaryDistance(z, origin.z, direction.z);
  const stepX = Math.sign(direction.x);
  const stepY = Math.sign(direction.y);
  const stepZ = Math.sign(direction.z);
  const strideX = Math.abs(1 / direction.x);
  const strideY = Math.abs(1 / direction.y);
  const strideZ = Math.abs(1 / direction.z);
  let distance = 0;
  let previous: VoxelPosition | null = null;
  while (distance <= BUILD_RANGE) {
    if (readVoxel(world, x, y, z) !== Block.Air) return { block: { x, y, z }, previous };
    previous = { x, y, z };
    if (nextX <= nextY && nextX <= nextZ) {
      x += stepX;
      distance = nextX;
      nextX += strideX;
    } else if (nextY <= nextZ) {
      y += stepY;
      distance = nextY;
      nextY += strideY;
    } else {
      z += stepZ;
      distance = nextZ;
      nextZ += strideZ;
    }
  }
  return null;
}

function createSky() {
  const uniforms = {
    top: { value: new THREE.Color(LIGHTING.night.top) },
    horizon: { value: new THREE.Color(LIGHTING.night.horizon) },
    fog: { value: new THREE.Color(LIGHTING.night.fog) },
    sunDir: { value: new THREE.Vector3(...LIGHTING.night.sunOffset).normalize() },
    moonDir: { value: MOON_DIRECTION },
    nightMix: { value: LIGHTING.night.moon },
    cityLights: { value: LIGHTING.night.cityLights },
    stars: { value: 1 },
    time: { value: 0 },
    rain: { value: 0 },
  };
  const vertexShader = `
    varying vec3 vDirection;
    void main() {
      vDirection = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;
  const fragmentShader = `
    varying vec3 vDirection;
    uniform vec3 top;
    uniform vec3 horizon;
    uniform vec3 fog;
    uniform vec3 sunDir;
    uniform vec3 moonDir;
    uniform float nightMix;
    uniform float cityLights;
    uniform float stars;
    uniform float time;
    uniform float rain;

    float skyHash(float n) { return fract(sin(n) * 43758.5453); }
    float skyNoise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(skyHash(i.x + i.y * 57.0), skyHash(i.x + 1.0 + i.y * 57.0), u.x),
        mix(skyHash(i.x + (i.y + 1.0) * 57.0), skyHash(i.x + 1.0 + (i.y + 1.0) * 57.0), u.x),
        u.y
      );
    }

    float skyFbm(vec2 p) {
      return skyNoise(p) * 0.57 + skyNoise(p * 2.13 + 9.4) * 0.28 + skyNoise(p * 4.37 - 3.2) * 0.15;
    }

    float fujiHeight(float delta) {
      float flank = exp(-max(0.0, abs(delta) - 0.038) * 6.6);
      float crater = (delta + 0.006) / 0.018;
      float caldera = exp(-crater * crater);
      return max(0.0, (flank - 0.072) * 0.108 - caldera * 0.0046);
    }

    float skylineHeight(vec2 column, float cluster, float nearLayer) {
      float id = column.x;
      float seed = skyHash(id * 19.13 + nearLayer * 43.0);
      float arch = skyHash(id * 31.71 + nearLayer * 17.3 + 5.1);
      float gap = step(0.11, skyHash(id * 11.37 + nearLayer * 71.0));
      float width = mix(0.24, 0.49, skyHash(id * 5.78 + 4.2));
      float body = (1.0 - smoothstep(width - 0.035, width, abs(column.y))) * gap;
      float tower = mix(0.008, 0.031, pow(seed, 0.85) * cluster);
      float crown = 0.0;
      if (arch > 0.92) {
        // Rare slender Tokyo broadcast / needle spire crown.
        crown = (1.0 - smoothstep(0.010, 0.028, abs(column.y))) * 0.012;
      } else if (arch > 0.78) {
        // Modern slanted architectural roof wedge.
        float dir = arch > 0.85 ? 1.0 : -1.0;
        crown = clamp((column.y * dir + width) / max(2.0 * width, 0.1), 0.0, 1.0) * 0.0075;
      } else if (arch > 0.56) {
        // Asymmetric single-side setback penthouse.
        float shift = arch > 0.67 ? 0.10 : -0.10;
        crown = (1.0 - smoothstep(width * 0.48, width * 0.56, abs(column.y - shift))) * 0.0055;
      } else if (seed > 0.62) {
        // Low flat mechanical penthouse box.
        crown = (1.0 - smoothstep(width * 0.54, width * 0.60, abs(column.y))) * 0.0024;
      }
      return body * mix(tower * 0.56, tower + crown, nearLayer);
    }

    void main() {
      vec3 direction = normalize(vDirection);
      float height = smoothstep(-0.08, 0.68, direction.y);
      vec3 color = mix(horizon, top, height);

      // Mie glow around sun/moon axis
      float sunDot = max(0.0, dot(direction, normalize(mix(sunDir, moonDir, nightMix))));
      vec3 sunGlow = mix(vec3(1.0, 0.62, 0.38), vec3(0.45, 0.56, 0.92), nightMix);
      color += sunGlow * pow(sunDot, 7.0) * (0.28 * (1.0 - rain * 0.6));

      // Drifting upper atmosphere clouds
      if (direction.y > 0.02) {
        vec2 cloudUv = direction.xz / (direction.y + 0.22) * 1.45 + vec2(time * 0.008, -time * 0.004);
        float c = skyNoise(cloudUv * 2.2) * 0.6 + skyNoise(cloudUv * 4.7 + 3.1) * 0.4;
        float cloudMask = smoothstep(0.50 - rain * 0.16, 0.84, c) * smoothstep(0.02, 0.28, direction.y) * (1.0 - smoothstep(0.22, 0.85, direction.y));
        vec3 cloudCol = mix(horizon * 1.15, vec3(0.95, 0.88, 0.92), 0.35 + 0.45 * pow(sunDot, 3.0));
        color = mix(color, cloudCol, cloudMask * (0.36 + 0.24 * rain));
      }

      // Stars & crescent moon glow
      vec3 cell = floor(direction * 172.0);
      float starNoise = fract(sin(dot(cell, vec3(43.73, 81.41, 21.37))) * 43758.5453);
      float star = step(0.9980, starNoise) * smoothstep(0.04, 0.48, direction.y);
      float moonDistance = length(direction - moonDir);
      float halo = max(0.0, 0.14 - moonDistance) * 0.52;
      float disc = 1.0 - smoothstep(0.020, 0.023, moonDistance);
      color += vec3(0.68, 0.80, 1.0) * (star * 0.26 * stars + (halo + disc * 0.62) * nightMix) * (1.0 - rain * 0.85);

      float elevation = direction.y;
      float edge = clamp(fwidth(elevation), 0.0006, 0.006);
      if (elevation > -0.04 && elevation < 0.115) {
        float az = atan(direction.z, direction.x);
        float delta = mod(az + 1.04 + 3.14159, 6.28318) - 3.14159;
        float summit = fujiHeight(delta);
        if (elevation < summit + edge && summit > 0.0) {
          float slope = (fujiHeight(delta + 0.004) - fujiHeight(delta - 0.004)) / 0.008;
          float relief = skyFbm(vec2(delta * 89.0 + abs(delta) * elevation * 270.0, elevation * 31.0));
          vec3 front = vec3(-0.506, 0.0, 0.862);
          vec3 along = vec3(0.862, 0.0, 0.506);
          vec3 ridgeNormal = normalize(front * 0.63 + vec3(0.0, 0.74, 0.0) + along * (-slope * 1.65 + (relief - 0.5) * 0.8));
          float sunward = smoothstep(0.17, 0.94, dot(ridgeNormal, sunDir));
          vec3 rockShade = mix(vec3(0.10, 0.092, 0.18), vec3(0.028, 0.023, 0.062), nightMix);
          vec3 rockLight = mix(vec3(0.37, 0.18, 0.21), vec3(0.085, 0.085, 0.17), nightMix);
          vec3 rock = mix(rockShade, rockLight, sunward * 0.72) * (0.78 + relief * 0.44);
          float snowEdge = 0.064 + abs(delta) * 0.048 + (relief - 0.5) * 0.021;
          float snow = smoothstep(snowEdge - 0.002, snowEdge + 0.003, elevation);
          vec3 snowShade = mix(vec3(0.28, 0.31, 0.50), vec3(0.105, 0.13, 0.25), nightMix);
          vec3 snowLight = mix(vec3(0.93, 0.68, 0.56), vec3(0.29, 0.36, 0.55), nightMix);
          vec3 mountain = mix(rock, mix(snowShade, snowLight, sunward), snow);
          float mountainMask = (1.0 - smoothstep(summit - edge, summit + edge, elevation)) * smoothstep(-0.014, 0.033, elevation);
          color = mix(color, mix(mountain, fog, rain * 0.38), mountainMask);
        }

        vec2 columns = (az + 3.14159) / 6.28318 * vec2(188.0, 126.0) + vec2(0.5, 0.1);
        vec2 ids = mod(floor(columns), vec2(188.0, 126.0));
        vec2 local = fract(columns) - 0.5;
        float cluster = 0.42 + 0.58 * skyNoise(vec2(ids.y * 0.14, 2.3));
        float farRoof = skylineHeight(vec2(ids.x, local.x), 0.9, 0.0);
        float nearRoof = skylineHeight(vec2(ids.y, local.y), cluster, 1.0);
        float farMask = (1.0 - smoothstep(farRoof - edge * 1.6, farRoof + edge * 1.6, elevation)) * smoothstep(-0.022, 0.004, elevation);
        float nearMask = (1.0 - smoothstep(nearRoof - edge, nearRoof + edge, elevation)) * smoothstep(-0.017, 0.001, elevation);
        color = mix(color, mix(fog, top, 0.30), farMask * 0.62);

        vec2 windows = vec2((local.y + 0.5) * 4.5, elevation * 330.0);
        vec2 windowDist = abs(fract(windows) - 0.5);
        float winSeed = skyHash(ids.y * 29.7 + floor(windows.x) * 13.1 + floor(windows.y) * 5.3);
        float lit = step(0.68, winSeed);
        float dots = (1.0 - smoothstep(0.10, 0.28, windowDist.x)) * (1.0 - smoothstep(0.12, 0.38, windowDist.y));
        float windowMask = lit * dots * smoothstep(0.003, 0.008, elevation) * (1.0 - smoothstep(nearRoof - 0.005, nearRoof - 0.002, elevation));
        vec3 winTint = mix(vec3(0.95, 0.58, 0.28), vec3(0.62, 0.80, 1.0), step(0.88, winSeed));
        vec3 buildings = mix(fog * 0.72, top * 0.56, 0.42) + winTint * windowMask * cityLights * 0.28;
        color = mix(color, buildings, nearMask * (0.86 - rain * 0.42));
      }

      // The mist only covers the narrow band where the bay meets the sky.
      float lower = 1.0 - smoothstep(-0.048, 0.019, elevation);
      color = mix(color, fog, lower);

      gl_FragColor = vec4(color, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
  `;
  const material = new THREE.ShaderMaterial({
    uniforms, side: THREE.BackSide, depthWrite: false, fog: false, vertexShader, fragmentShader,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(560, 40, 24), material);
  mesh.renderOrder = -100;
  mesh.frustumCulled = false;

  const probeScene = new THREE.Scene();
  const probeMesh = new THREE.Mesh(new THREE.SphereGeometry(20, 24, 16), material);
  probeScene.add(probeMesh);
  return { mesh, uniforms, probeScene };
}

function visitorLabel(player: PlayerState): THREE.Sprite {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 48;
  const context = canvas.getContext('2d');
  if (context) {
    context.fillStyle = '#121529';
    context.fillRect(3, 4, 250, 40);
    context.strokeStyle = `#${player.color.toString(16).padStart(6, '0')}`;
    context.lineWidth = 2;
    context.strokeRect(3, 4, 250, 40);
    context.fillStyle = '#f2edf8';
    context.font = '600 23px "Segoe UI", "Microsoft YaHei", sans-serif';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(player.name, 128, 24, 231);
  }
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.magFilter = THREE.NearestFilter;
  map.minFilter = THREE.NearestFilter;
  map.generateMipmaps = false;
  const label = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false, toneMapped: false }));
  label.scale.set(2.7, 0.51, 1);
  return label;
}

function createOcean() {
  const uniforms = {
    uTime: { value: 0 },
    uSkyTop: { value: new THREE.Color(LIGHTING.night.top) },
    uSkyHorizon: { value: new THREE.Color(LIGHTING.night.horizon) },
    uFogColor: { value: new THREE.Color(LIGHTING.night.fog) },
    uSunColor: { value: new THREE.Color(LIGHTING.night.key) },
    uSunDir: { value: new THREE.Vector3(...LIGHTING.night.sunOffset).normalize() },
    uMoonDir: { value: MOON_DIRECTION },
    uFogDensity: { value: LIGHTING.night.density },
    uNightMix: { value: LIGHTING.night.moon },
    uCityLights: { value: LIGHTING.night.cityLights },
    uRain: { value: 0 },
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    fog: false,
    vertexShader: `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      varying vec3 vWorldPos;
      uniform float uTime;
      uniform vec3 uSkyTop;
      uniform vec3 uSkyHorizon;
      uniform vec3 uFogColor;
      uniform vec3 uSunColor;
      uniform vec3 uSunDir;
      uniform vec3 uMoonDir;
      uniform float uFogDensity;
      uniform float uNightMix;
      uniform float uCityLights;
      uniform float uRain;

      float oceanHash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float oceanNoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(oceanHash(i), oceanHash(i + vec2(1.0, 0.0)), u.x),
          mix(oceanHash(i + vec2(0.0, 1.0)), oceanHash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      float oceanHeight(vec2 p, float detailFade) {
        mat2 rot1 = mat2(0.80, -0.60, 0.60, 0.80);
        mat2 rot2 = mat2(-0.42, 0.91, -0.91, -0.42);
        vec2 q1 = p * 0.036 + vec2(uTime * 0.14, -uTime * 0.09);
        vec2 q2 = (rot1 * p) * 0.095 + vec2(-uTime * 0.26, uTime * 0.19);
        vec2 q3 = (rot2 * p) * 0.24 + vec2(uTime * 0.48, uTime * 0.34);
        float h = (oceanNoise(q1) - 0.5) * 0.46;
        h += (oceanNoise(q2) - 0.5) * 0.24 * detailFade;
        h += (oceanNoise(q3) - 0.5) * (0.10 + 0.05 * uRain) * detailFade * detailFade;
        return h;
      }

      float glitter(vec3 n, vec3 viewDir, vec3 lightDir, float roughness, float microBreak) {
        vec3 halfDir = normalize(viewDir + lightDir);
        float alignment = max(dot(n, halfDir), 0.0);
        vec2 bearing = normalize(-viewDir.xz + vec2(0.00001));
        vec2 lightBearing = normalize(lightDir.xz);
        float path = pow(max(dot(bearing, lightBearing), 0.0), 42.0);
        float core = pow(alignment, roughness * 4.4) * (0.35 + 1.25 * microBreak);
        float skirt = pow(alignment, roughness * 0.72) * 0.12;
        return (core + skirt) * (0.10 + 0.90 * path);
      }

      void main() {
        vec2 p = vWorldPos.xz;
        float dist = length(cameraPosition - vWorldPos);
        float aa = 1.0 - smoothstep(160.0, 620.0, dist);
        float eps = mix(0.95, 2.2, smoothstep(120.0, 520.0, dist));
        float hC = oceanHeight(p, aa);
        float hX = oceanHeight(p + vec2(eps, 0.0), aa);
        float hZ = oceanHeight(p + vec2(0.0, eps), aa);
        vec2 slope = vec2(hX - hC, hZ - hC) / eps * (0.58 + 0.22 * aa);
        vec3 n = normalize(vec3(-slope.x, 1.0, -slope.y));

        vec3 v = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(0.0, dot(n, v)), 4.2);
        vec3 reflDir = reflect(-v, n);
        vec3 deepWater = mix(vec3(0.026, 0.072, 0.118), vec3(0.009, 0.017, 0.041), uNightMix);
        vec3 reflSky = mix(uSkyHorizon, uSkyTop, smoothstep(0.05, 0.78, reflDir.y));
        vec3 color = mix(deepWater, reflSky, 0.14 + 0.66 * fresnel);

        float microBreak = oceanNoise(p * 0.42 + slope * 14.0 + vec2(uTime * 0.7, -uTime * 0.5));
        float sunGlitter = glitter(n, v, uSunDir, 56.0, microBreak) * (1.0 - uNightMix);
        float moonGlitter = glitter(n, v, uMoonDir, 44.0, microBreak) * uNightMix;
        vec3 glitterColor = uSunColor * vec3(1.35, 0.96, 0.54) * sunGlitter + vec3(0.46, 0.62, 0.95) * moonGlitter * 0.72;
        color += glitterColor * (1.0 - uRain * 0.72);

        // Ground the diorama island with shoreline shadow and soft close-range city bounce.
        vec2 halfCity = vec2(${(WORLD_WIDTH * 0.5).toFixed(1)}, ${(WORLD_DEPTH * 0.5).toFixed(1)});
        vec2 outside = max(abs(p - halfCity) - halfCity, 0.0);
        float rimDist = length(outside);
        float plinthAo = smoothstep(0.0, 5.2, rimDist);
        color *= mix(0.42, 1.0, plinthAo);
        if (rimDist < 42.0) {
          float rimFalloff = exp(-rimDist * 0.095) * (1.0 - smoothstep(26.0, 42.0, rimDist));
          float shimmer = oceanNoise(p * 0.16 + slope * 18.0 + vec2(0.0, uTime * 0.55));
          float warmCool = oceanNoise(p * 0.055 + 3.1);
          vec3 cityTint = mix(vec3(0.88, 0.48, 0.22), vec3(0.30, 0.50, 0.88), smoothstep(0.32, 0.72, warmCool));
          color += cityTint * rimFalloff * (0.45 + 0.75 * shimmer) * uCityLights * (0.14 + 0.28 * fresnel);
        }

        float fogAmt = 1.0 - exp(-pow(dist * uFogDensity, 1.65));
        color = mix(color, uFogColor, clamp(fogAmt, 0.0, 1.0));
        gl_FragColor = vec4(color, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1800, 1800), material);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(WORLD_WIDTH / 2, -2.88, WORLD_DEPTH / 2);
  mesh.renderOrder = -20;
  return { mesh, uniforms };
}

export class TokyoEngine {
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(43, 1, 0.12, 1100);
  private readonly renderer: THREE.WebGLRenderer;
  private readonly composer: EffectComposer | null;
  private readonly bloom: UnrealBloomPass | null;
  private readonly postfx: CityPostFx | null;
  private readonly controls: OrbitControls;
  private readonly sky = createSky();
  private readonly ocean = createOcean();
  private readonly fog = new THREE.FogExp2(LIGHTING.night.fog, LIGHTING.night.density);
  private readonly hemisphere = new THREE.HemisphereLight();
  private readonly sun = new THREE.DirectionalLight();
  private readonly rimLight = new THREE.DirectionalLight();
  private readonly lightPools = LIGHT_POOLS.map(({ position, color, distance, power }) => {
    const light = new THREE.PointLight(color, 0, distance, 2);
    light.position.set(...position);
    return { light, power };
  });
  private readonly lightColor = new THREE.Color();
  private readonly tempVec = new THREE.Vector3();
  private readonly city = new CityLife();
  private readonly cityProps: CityProps;
  private readonly shaftDir = new THREE.Vector3();
  private readonly sunScreenPos = new THREE.Vector2(0.5, 0.5);
  private shaftStrength = 0;
  private readonly materials = createChunkMaterials();
  private readonly lightField: VoxelLightField;
  private readonly shaderUniforms: CityShaderUniforms;
  private readonly chunks = new Map<number, THREE.Group>();
  private readonly pendingChunks = new Set(CHUNK_ORDER);
  private readonly dirtyChunks = new Set<number>();
  private readonly visitors = new Map<string, Visitor>();
  private readonly droneCube = new THREE.BoxGeometry(1, 1, 1);
  private readonly droneTrim = new THREE.MeshLambertMaterial({ color: 0x25364b });
  private readonly highlight: THREE.LineSegments;
  private readonly explorer = new THREE.Vector3(SPAWN.x, SPAWN.y, SPAWN.z);
  private readonly viewDirection = new THREE.Vector3();
  private readonly orbitEye = new THREE.Vector3(...LANDMARKS.overview.eye);
  private readonly orbitTarget = new THREE.Vector3(...LANDMARKS.overview.target);
  private readonly keys = new Set<string>();
  private readonly baseWorld: Uint8Array;
  private world: Uint8Array;
  private microCity: MicroCityLayer;
  private skyEnvTarget: THREE.WebGLRenderTarget | null = null;
  private envTimeOfDay: TimeOfDay | null = null;
  private quality: RenderQuality = 'high';
  private container: HTMLElement | null = null;
  private introPlayed = false;
  private shadowRadius = 115;
  private atmosphere: Atmosphere = { ...DEFAULT_ATMOSPHERE };
  private currentMode: CameraMode = 'orbit';
  private selectedBlock: BlockId = HOTBAR[0];
  private transition: Transition | null = null;
  private drag: Drag | null = null;
  private yaw: number = SPAWN.yaw;
  private pitch = 0;
  private flying = false;
  private verticalSpeed = 0;
  private jumpQueued = false;
  private lastFrame = 0;
  private frames = 0;
  private frameTime = 0;
  private elapsed = 0;
  fps = 0;

  constructor(container: HTMLElement, initialWorld: Uint8Array, private readonly onEdit: (position: VoxelPosition, block: BlockId) => void) {
    this.container = container;
    this.baseWorld = initialWorld.slice();
    this.world = initialWorld;
    this.cityProps = new CityProps(initialWorld);
    this.lightField = new VoxelLightField(initialWorld);
    this.shaderUniforms = attachCityMaterialEnhancements(this.materials, this.lightField);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    applyTextureAnisotropy(Math.min(8, this.renderer.capabilities.getMaxAnisotropy()));
    limitAtlasMipLevels(this.renderer.getContext());
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.AgXToneMapping;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.shadowMap.autoUpdate = false;
    this.renderer.shadowMap.needsUpdate = true;
    this.canvas.tabIndex = -1;
    this.canvas.setAttribute('aria-label', '可互动的体素东京三维城市');
    container.append(this.canvas);

    const supportsFloat = this.renderer.extensions.has('EXT_color_buffer_float')
      || this.renderer.extensions.has('EXT_color_buffer_half_float');
    if (supportsFloat) {
      const gl = this.renderer.getContext();
      const sampleCounts = typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext
        ? (gl.getInternalformatParameter(gl.RENDERBUFFER, gl.RGBA16F, gl.SAMPLES) as Int32Array | null)
        : null;
      const maxSamples = sampleCounts?.find((samples) => samples <= 4) ?? 0;
      const composerTarget = new THREE.WebGLRenderTarget(1, 1, {
        type: THREE.HalfFloatType,
        samples: maxSamples,
      });
      this.composer = new EffectComposer(this.renderer, composerTarget);
      this.composer.addPass(new RenderPass(this.scene, this.camera));
      this.bloom = new UnrealBloomPass(
        new THREE.Vector2(1, 1),
        LIGHTING.night.bloom,
        LIGHTING.night.bloomRadius,
        LIGHTING.night.bloomThreshold,
      );
      this.composer.addPass(this.bloom);
      this.composer.addPass(new OutputPass());
      this.postfx = createPostFxPasses();
      this.composer.addPass(this.postfx.tiltShiftH);
      this.composer.addPass(this.postfx.tiltShiftVGrade);
    } else {
      this.composer = null;
      this.bloom = null;
      this.postfx = null;
    }

    this.microCity = this.createMicroLayer();
    this.rebuildSkyEnvMap(this.atmosphere.timeOfDay);

    this.scene.fog = this.fog;

    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(4096, 4096);
    Object.assign(this.sun.shadow.camera, { left: -115, right: 115, top: 115, bottom: -115, near: 10, far: 420 });
    this.sun.shadow.camera.updateProjectionMatrix();
    this.sun.shadow.bias = -0.00024;
    this.sun.shadow.normalBias = 0.032;
    this.rimLight.castShadow = false;
    this.rimLight.target = this.sun.target;
    this.scene.add(this.hemisphere, this.sun, this.sun.target, this.rimLight,
      this.sky.mesh, this.ocean.mesh, this.city.root, this.cityProps.root, this.microCity.root);
    for (const { light } of this.lightPools) this.scene.add(light);
    this.addDioramaBase();

    const selectionBox = new THREE.BoxGeometry(1.015, 1.015, 1.015);
    this.highlight = new THREE.LineSegments(new THREE.EdgesGeometry(selectionBox), new THREE.LineBasicMaterial({ color: 0xffcce7, transparent: true, opacity: 0.9 }));
    selectionBox.dispose();
    this.highlight.visible = false;
    this.highlight.renderOrder = 4;
    this.scene.add(this.highlight);

    this.camera.position.copy(this.orbitEye);
    this.controls = new OrbitControls(this.camera, this.canvas);
    this.controls.target.copy(this.orbitTarget);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.085;
    this.controls.rotateSpeed = 0.63;
    this.controls.zoomSpeed = 0.85;
    this.controls.panSpeed = 0.72;
    this.controls.minDistance = 6;
    this.controls.maxDistance = 420;
    this.controls.maxPolarAngle = Math.PI * 0.495;
    this.controls.update();
    this.updateShadowFocus();

    this.applyLighting(1);
    this.bindInput();
    this.resize(container);
    window.addEventListener('resize', () => this.resize(container));
    this.renderer.setAnimationLoop((time) => this.frame(time));
  }

  get mode(): CameraMode { return this.currentMode; }
  get isFlying(): boolean { return this.flying; }
  get canvas(): HTMLCanvasElement { return this.renderer.domElement; }
  get loadedChunks(): number { return this.chunks.size; }

  get pose(): PlayerPose {
    const { x, y, z } = this.explorer;
    return { x, y, z, yaw: this.yaw, mode: this.currentMode };
  }

  setMode(mode: CameraMode): void {
    if (this.currentMode === mode) {
      if (mode === 'explore') this.lockPointer();
      return;
    }
    this.keys.clear();
    this.jumpQueued = false;
    this.drag = null;
    this.transition = null;
    this.currentMode = mode;
    this.controls.enabled = mode === 'orbit';
    if (mode === 'explore') {
      this.orbitEye.copy(this.camera.position);
      this.orbitTarget.copy(this.controls.target);
      this.positionExplorerCamera();
      this.lockPointer();
    } else {
      this.releasePointer();
      this.camera.position.copy(this.orbitEye);
      this.controls.target.copy(this.orbitTarget);
      this.controls.update();
      this.highlight.visible = false;
    }
    this.updateProjection();
  }

  releasePointer(): void {
    if (document.pointerLockElement === this.canvas) document.exitPointerLock();
    this.keys.clear();
    this.jumpQueued = false;
  }

  private lockPointer(): void {
    this.canvas.focus({ preventScroll: true });
    if (document.pointerLockElement === this.canvas) return;
    try {
      void Promise.resolve(this.canvas.requestPointerLock()).catch(() => undefined);
    } catch {
      // Pointer dragging remains available in browsers that restrict pointer lock.
    }
  }

  showLandmark(landmark: Landmark): void {
    const view: LandmarkView = LANDMARKS[landmark];
    if (this.currentMode === 'explore') {
      this.explorer.set(...view.walk);
      const eye = this.viewDirection.set(...view.look).sub(this.explorer);
      eye.y -= EYE_HEIGHT;
      this.yaw = Math.atan2(-eye.x, -eye.z);
      this.pitch = Math.atan2(eye.y, Math.hypot(eye.x, eye.z));
      this.verticalSpeed = 0;
      this.flying = view.fly;
      this.positionExplorerCamera();
      return;
    }
    this.transition = {
      fromEye: this.camera.position.clone(), fromTarget: this.controls.target.clone(),
      eye: new THREE.Vector3(...view.eye), target: new THREE.Vector3(...view.target), elapsed: 0,
    };
    this.controls.enabled = false;
  }

  setAtmosphere(atmosphere: Atmosphere): void {
    this.atmosphere = { ...atmosphere };
    this.rebuildSkyEnvMap(this.atmosphere.timeOfDay);
  }

  setQuality(quality: RenderQuality): void {
    if (this.quality === quality) return;
    this.quality = quality;
    const shadow = this.sun.shadow;
    const size = quality === 'high' ? 4096 : 1024;
    shadow.mapSize.set(size, size);
    shadow.map?.dispose();
    shadow.map = null;
    shadow.mapPass?.dispose();
    shadow.mapPass = null;
    this.renderer.shadowMap.needsUpdate = true;
    this.shaderUniforms.uCityWeathering.value = quality === 'high' ? 1.0 : 0.0;
    if (this.container) this.resize(this.container);
  }

  playIntroReveal(): void {
    if (this.introPlayed || this.currentMode !== 'orbit' || this.transition) return;
    this.introPlayed = true;
    this.camera.position.set(-124, 276, 408);
    this.controls.target.set(WORLD_WIDTH / 2, 16, WORLD_DEPTH / 2);
    this.transition = {
      fromEye: this.camera.position.clone(),
      fromTarget: this.controls.target.clone(),
      eye: new THREE.Vector3(...LANDMARKS.overview.eye),
      target: new THREE.Vector3(...LANDMARKS.overview.target),
      elapsed: 0,
    };
    this.controls.enabled = false;
  }

  selectBlock(block: BlockId): void { this.selectedBlock = block; }

  replaceWorld(world: Uint8Array): void {
    const previous = this.world;
    this.world = world;
    if (previous === world) return;
    if (!world.some((block, index) => block !== previous[index])) return;
    this.microCity.syncEdits(world);
    this.cityProps.rebuild(world);
    this.lightField.rebuild(world);
    this.renderer.shadowMap.needsUpdate = true;
    this.dirtyChunks.clear();
    this.pendingChunks.clear();
    for (const index of CHUNK_ORDER) this.pendingChunks.add(index);
  }

  updateBlock({ x, y, z }: VoxelPosition, block: BlockId): void {
    if (!isInsideWorld(x, y, z)) return;
    const index = voxelIndex(x, y, z);
    const previous = this.world[index];
    if (previous === block) return;
    this.world[index] = block;
    this.lightField.updateRegion(this.world, x, y, z);
    const propsChanged = this.cityProps.updateBlock(this.world, index);
    if (this.microCity.updateEdit(index, block) || propsChanged) this.renderer.shadowMap.needsUpdate = true;
    const affectsRoof = [previous, block, readVoxel(this.world, x, y - 1, z)]
      .some((id) => id === Block.RoofTile || id === Block.DarkSteel);
    const reach = affectsRoof ? ROOF_REBUILD_RADIUS : 2;
    const minX = Math.max(0, Math.floor((x - reach) / CHUNK_SIZE));
    const maxX = Math.min(CHUNKS_X - 1, Math.floor((x + reach) / CHUNK_SIZE));
    const minZ = Math.max(0, Math.floor((z - reach) / CHUNK_SIZE));
    const maxZ = Math.min(CHUNKS_Z - 1, Math.floor((z + reach) / CHUNK_SIZE));
    for (let cz = minZ; cz <= maxZ; cz++) {
      for (let cx = minX; cx <= maxX; cx++) {
        const chunk = cx + cz * CHUNKS_X;
        this.pendingChunks.delete(chunk);
        this.dirtyChunks.add(chunk);
      }
    }
  }

  syncVisitors(players: Iterable<PlayerState>, ownId: string | null): void {
    const present = new Set<string>();
    for (const player of players) {
      if (player.id === ownId) continue;
      present.add(player.id);
      const visitor = this.visitors.get(player.id);
      if (visitor) visitor.player = player;
      else this.addVisitor(player);
    }
    for (const [id, visitor] of this.visitors) {
      if (present.has(id)) continue;
      visitor.label.material.map?.dispose();
      visitor.label.material.dispose();
      visitor.tint.dispose();
      visitor.model.removeFromParent();
      this.visitors.delete(id);
    }
  }

  private addDioramaBase(): void {
    const slab = (extra: number, y: number, thickness: number, color: number, roughness = 0.42, metalness = 0.24): void => {
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(WORLD_WIDTH + extra, thickness, WORLD_DEPTH + extra),
        new THREE.MeshStandardMaterial({ color, roughness, metalness }),
      );
      mesh.position.set(WORLD_WIDTH / 2, y, WORLD_DEPTH / 2);
      mesh.receiveShadow = true;
      this.scene.add(mesh);
    };
    slab(0.2, -0.68, 1.36, 0x151722, 0.46, 0.22);
    slab(0.75, -1.48, 0.20, 0xc9a45c, 0.34, 0.72);
    slab(1.3, -2.06, 0.96, 0x11131c, 0.40, 0.28);
    slab(1.7, -2.68, 0.28, 0x26293a, 0.48, 0.30);
  }

  private bindInput(): void {
    const canvas = this.canvas;
    const interruptTransition = (): void => {
      if (this.currentMode !== 'orbit' || !this.transition) return;
      this.transition = null;
      this.controls.enabled = true;
    };
    canvas.addEventListener('pointerdown', interruptTransition, true);
    canvas.addEventListener('wheel', interruptTransition, { capture: true, passive: true });
    canvas.addEventListener('contextmenu', (event) => event.preventDefault());
    canvas.addEventListener('pointerdown', (event) => {
      if (this.currentMode !== 'explore' || (event.button !== 0 && event.button !== 2)) return;
      event.preventDefault();
      canvas.focus({ preventScroll: true });
      if (document.pointerLockElement === canvas) this.edit(event.button);
      else {
        this.drag = { pointerId: event.pointerId, button: event.button, x: event.clientX, y: event.clientY, travel: 0 };
        canvas.setPointerCapture(event.pointerId);
      }
    });
    canvas.addEventListener('pointermove', (event) => {
      const drag = this.drag;
      if (!drag || event.pointerId !== drag.pointerId || this.currentMode !== 'explore') return;
      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      drag.x = event.clientX;
      drag.y = event.clientY;
      drag.travel += Math.hypot(dx, dy);
      if (drag.travel > 4) this.turn(dx, dy);
    });
    canvas.addEventListener('pointerup', (event) => {
      const drag = this.drag;
      if (!drag || drag.pointerId !== event.pointerId) return;
      this.drag = null;
      if (drag.travel <= 4) this.edit(drag.button);
    });
    canvas.addEventListener('lostpointercapture', () => { this.drag = null; });
    document.addEventListener('mousemove', (event) => {
      if (this.currentMode === 'explore' && document.pointerLockElement === canvas) this.turn(event.movementX, event.movementY);
    });
    document.addEventListener('pointerlockchange', () => {
      this.drag = null;
      if (this.currentMode === 'orbit') this.releasePointer();
    });
    window.addEventListener('keydown', (event) => {
      const target = event.target;
      if (this.currentMode !== 'explore' || !MOVEMENT_KEYS.has(event.code)
        || (target instanceof HTMLElement && (target.isContentEditable || target.matches('input, textarea, select, button, summary')))) return;
      event.preventDefault();
      if (event.code === 'KeyF' && !event.repeat) {
        this.flying = !this.flying;
        this.verticalSpeed = 0;
      }
      if (event.code === 'Space' && !event.repeat) this.jumpQueued = true;
      this.keys.add(event.code);
    });
    window.addEventListener('keyup', (event) => this.keys.delete(event.code));
    window.addEventListener('blur', () => {
      this.keys.clear();
      this.jumpQueued = false;
    });
  }

  private resize(container: HTMLElement): void {
    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    const maxCap = this.quality === 'low' ? 1.0 : width < 700 ? 1.25 : 1.5;
    const ratio = Math.min(window.devicePixelRatio || 1, maxCap);
    this.camera.aspect = width / height;
    this.updateProjection();
    this.renderer.setPixelRatio(ratio);
    this.renderer.setSize(width, height, false);
    if (this.quality === 'high' && this.composer) {
      this.composer.setPixelRatio(ratio);
      this.composer.setSize(width, height);
      this.postfx?.setSize(width * ratio, height * ratio);
    }
  }

  private updateProjection(): void {
    this.camera.fov = this.currentMode === 'explore' ? 63 : 43 + Math.min(30, Math.max(0, 1 - this.camera.aspect) * 61);
    this.camera.updateProjectionMatrix();
  }

  private rebuildSkyEnvMap(timeOfDay: TimeOfDay): void {
    if (!this.composer || this.envTimeOfDay === timeOfDay) return;
    this.envTimeOfDay = timeOfDay;
    const profile = LIGHTING[timeOfDay];
    const prevTop = this.sky.uniforms.top.value.clone();
    const prevHorizon = this.sky.uniforms.horizon.value.clone();
    const prevFog = this.sky.uniforms.fog.value.clone();
    const prevSunDir = this.sky.uniforms.sunDir.value.clone();
    const prevNightMix = this.sky.uniforms.nightMix.value;
    const prevCityLights = this.sky.uniforms.cityLights.value;
    const prevStars = this.sky.uniforms.stars.value;

    this.sky.uniforms.top.value.setHex(profile.top);
    this.sky.uniforms.horizon.value.setHex(profile.horizon);
    this.sky.uniforms.fog.value.setHex(profile.fog);
    this.sky.uniforms.sunDir.value.set(...profile.sunOffset).normalize();
    this.sky.uniforms.nightMix.value = profile.moon;
    this.sky.uniforms.cityLights.value = profile.cityLights;
    this.sky.uniforms.stars.value = profile.stars;

    const generator = new THREE.PMREMGenerator(this.renderer);
    const nextEnv = generator.fromScene(this.sky.probeScene, 0.04);
    generator.dispose();

    this.sky.uniforms.top.value.copy(prevTop);
    this.sky.uniforms.horizon.value.copy(prevHorizon);
    this.sky.uniforms.fog.value.copy(prevFog);
    this.sky.uniforms.sunDir.value.copy(prevSunDir);
    this.sky.uniforms.nightMix.value = prevNightMix;
    this.sky.uniforms.cityLights.value = prevCityLights;
    this.sky.uniforms.stars.value = prevStars;

    this.skyEnvTarget?.dispose();
    this.skyEnvTarget = nextEnv;
    this.materials.transparent.envMap = nextEnv.texture;
    this.materials.transparent.envMapIntensity = 0.65;
    this.materials.opaque.envMap = nextEnv.texture;
    this.materials.opaque.envMapIntensity = this.atmosphere.weather === 'rain' ? 0.48 : 0.22;
    this.microCity.glass.envMap = nextEnv.texture;
    this.microCity.glass.envMapIntensity = 0.62;
  }

  private applyLighting(mix: number): void {
    const profile = LIGHTING[this.atmosphere.timeOfDay];
    const wet = this.atmosphere.weather === 'rain';
    const low = this.quality === 'low';
    const blendColor = (color: THREE.Color, target: number): void => {
      color.lerp(this.lightColor.setHex(target), mix);
    };
    const skyTopHex = wet && this.atmosphere.timeOfDay === 'day' ? 0x5c6e86 : profile.top;
    const skyHorizonHex = wet && this.atmosphere.timeOfDay === 'day' ? 0x95a5bc : profile.horizon;
    blendColor(this.sky.uniforms.top.value, skyTopHex);
    blendColor(this.sky.uniforms.horizon.value, skyHorizonHex);
    blendColor(this.sky.uniforms.fog.value, profile.fog);
    blendColor(this.fog.color, profile.fog);
    blendColor(this.hemisphere.color, profile.sky);
    blendColor(this.hemisphere.groundColor, profile.ground);
    blendColor(this.sun.color, profile.key);
    blendColor(this.rimLight.color, profile.rimColor);

    this.sky.uniforms.stars.value = THREE.MathUtils.lerp(this.sky.uniforms.stars.value, wet ? 0 : profile.stars, mix);
    this.sky.uniforms.rain.value = THREE.MathUtils.lerp(this.sky.uniforms.rain.value, wet ? 1 : 0, mix);
    this.sky.uniforms.nightMix.value = THREE.MathUtils.lerp(this.sky.uniforms.nightMix.value, profile.moon, mix);
    this.sky.uniforms.cityLights.value = THREE.MathUtils.lerp(this.sky.uniforms.cityLights.value, profile.cityLights, mix);
    const sunDir = this.tempVec.set(...profile.sunOffset).normalize();
    this.sky.uniforms.sunDir.value.lerp(sunDir, mix).normalize();

    const focus = this.currentMode === 'orbit' ? this.controls.target : this.explorer;
    const camDist = this.camera.position.distanceTo(focus);
    const fogScale = THREE.MathUtils.lerp(1.0, 0.46, THREE.MathUtils.clamp((camDist - 80) / 240, 0, 1));
    const targetDensity = (profile.density + (wet ? 0.00028 : 0)) * fogScale;
    this.fog.density = THREE.MathUtils.lerp(this.fog.density, targetDensity, mix);
    this.hemisphere.intensity = THREE.MathUtils.lerp(this.hemisphere.intensity, profile.ambient, mix);
    this.sun.intensity = THREE.MathUtils.lerp(this.sun.intensity, profile.sun * (wet ? 0.62 : 1), mix);
    this.rimLight.intensity = THREE.MathUtils.lerp(this.rimLight.intensity, profile.rim, mix);
    for (const { light, power } of this.lightPools) {
      light.intensity = THREE.MathUtils.lerp(light.intensity, power * profile.pools, mix);
    }

    const glow = THREE.MathUtils.lerp(this.materials.emissive.color.r, profile.glow * (low ? 0.89 : 1), mix);
    this.materials.emissive.color.setScalar(glow);
    this.microCity.emissive.color.setScalar(glow);

    this.shaderUniforms.uCityGiIntensity.value = THREE.MathUtils.lerp(this.shaderUniforms.uCityGiIntensity.value, profile.gi * (low ? 0.90 : 1), mix);
    this.shaderUniforms.uCityWetness.value = THREE.MathUtils.lerp(this.shaderUniforms.uCityWetness.value, wet ? 1 : 0, mix);
    this.shaderUniforms.uCitySkyTop.value.copy(this.sky.uniforms.top.value);
    this.shaderUniforms.uCitySkyHorizon.value.copy(this.sky.uniforms.horizon.value);
    this.materials.opaque.envMapIntensity = THREE.MathUtils.lerp(
      this.materials.opaque.envMapIntensity,
      wet ? 0.48 : 0.22,
      mix,
    );

    this.ocean.uniforms.uSkyTop.value.copy(this.sky.uniforms.top.value);
    this.ocean.uniforms.uSkyHorizon.value.copy(this.sky.uniforms.horizon.value);
    this.ocean.uniforms.uFogColor.value.copy(this.fog.color);
    this.ocean.uniforms.uSunColor.value.copy(this.sun.color);
    this.ocean.uniforms.uSunDir.value.copy(this.sky.uniforms.sunDir.value);
    this.ocean.uniforms.uFogDensity.value = this.fog.density;
    this.ocean.uniforms.uNightMix.value = this.sky.uniforms.nightMix.value;
    this.ocean.uniforms.uCityLights.value = this.sky.uniforms.cityLights.value;
    this.ocean.uniforms.uRain.value = this.sky.uniforms.rain.value;

    if (this.bloom) {
      this.bloom.strength = THREE.MathUtils.lerp(this.bloom.strength, profile.bloom, mix);
      this.bloom.threshold = THREE.MathUtils.lerp(this.bloom.threshold, profile.bloomThreshold, mix);
      this.bloom.radius = THREE.MathUtils.lerp(this.bloom.radius, profile.bloomRadius, mix);
    }
    this.renderer.toneMappingExposure = THREE.MathUtils.lerp(this.renderer.toneMappingExposure, profile.exposure, mix);
  }

  private turn(dx: number, dy: number): void {
    this.yaw = THREE.MathUtils.euclideanModulo(this.yaw - dx * 0.0025 + Math.PI, Math.PI * 2) - Math.PI;
    this.pitch = THREE.MathUtils.clamp(this.pitch - dy * 0.0025, -1.54, 1.54);
    this.positionExplorerCamera();
  }

  private blocked(x: number, y: number, z: number): boolean {
    const x0 = Math.floor(x - PLAYER_RADIUS + EPSILON);
    const x1 = Math.floor(x + PLAYER_RADIUS - EPSILON);
    const z0 = Math.floor(z - PLAYER_RADIUS + EPSILON);
    const z1 = Math.floor(z + PLAYER_RADIUS - EPSILON);
    if (x0 < 0 || x1 >= WORLD_WIDTH || z0 < 0 || z1 >= WORLD_DEPTH || y < 0 || y > MAX_FLY_HEIGHT) return true;
    const y0 = Math.floor(y + EPSILON);
    const y1 = Math.min(WORLD_HEIGHT - 1, Math.floor(y + PLAYER_HEIGHT - EPSILON));
    for (let by = y0; by <= y1; by++) {
      for (let bz = z0; bz <= z1; bz++) {
        for (let bx = x0; bx <= x1; bx++) {
          if (BLOCKS[readVoxel(this.world, bx, by, bz)].solid) return true;
        }
      }
    }
    return false;
  }

  private moveAxis(axis: 'x' | 'y' | 'z', amount: number): boolean {
    if (amount === 0) return true;
    const feet = this.explorer;
    const start = feet[axis];
    feet[axis] += amount;
    if (!this.blocked(feet.x, feet.y, feet.z)) return true;
    let clear = 0;
    let blocked = 1;
    for (let i = 0; i < 8; i++) {
      const test = (clear + blocked) / 2;
      feet[axis] = start + test * amount;
      if (this.blocked(feet.x, feet.y, feet.z)) blocked = test;
      else clear = test;
    }
    feet[axis] = start + clear * amount;
    return false;
  }

  private updateExplorer(dt: number): void {
    const feet = this.explorer;
    while (feet.y < WORLD_HEIGHT && this.blocked(feet.x, feet.y, feet.z)) feet.y = Math.floor(feet.y) + 1;
    const forward = Number(this.keys.has('KeyW')) - Number(this.keys.has('KeyS'));
    const strafe = Number(this.keys.has('KeyD')) - Number(this.keys.has('KeyA'));
    const speed = (this.flying ? 8 : 4.6) * dt / (Math.hypot(forward, strafe) || 1);
    const cos = Math.cos(this.yaw);
    const sin = Math.sin(this.yaw);
    this.moveAxis('x', (strafe * cos - forward * sin) * speed);
    this.moveAxis('z', (-strafe * sin - forward * cos) * speed);

    if (this.flying) {
      const down = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');
      this.moveAxis('y', (Number(this.keys.has('Space')) - Number(down)) * dt * 6.5);
    } else {
      if (this.jumpQueued && this.blocked(feet.x, feet.y - 0.06, feet.z)) this.verticalSpeed = 7.25;
      this.verticalSpeed = Math.max(-16, this.verticalSpeed - 20.6 * dt);
      if (!this.moveAxis('y', this.verticalSpeed * dt)) this.verticalSpeed = 0;
    }
    this.jumpQueued = false;
    this.positionExplorerCamera();
    const hit = this.selection();
    this.highlight.visible = hit !== null;
    if (hit) this.highlight.position.set(hit.block.x + 0.5, hit.block.y + 0.5, hit.block.z + 0.5);
  }

  private positionExplorerCamera(): void {
    const { x, y, z } = this.explorer;
    this.camera.position.set(x, y + EYE_HEIGHT, z);
    this.camera.rotation.set(this.pitch, this.yaw, 0, 'YXZ');
  }

  private selection(): RayHit | null {
    return raycast(this.world, this.camera.position, this.camera.getWorldDirection(this.viewDirection));
  }

  private edit(button: number): void {
    if (this.currentMode !== 'explore') return;
    const hit = this.selection();
    if (!hit) return;
    if (button === 0) this.onEdit(hit.block, Block.Air);
    else if (hit.previous) {
      const { x, y, z } = hit.previous;
      const feet = this.explorer;
      const overlaps = x + 1 > feet.x - PLAYER_RADIUS && x < feet.x + PLAYER_RADIUS
        && z + 1 > feet.z - PLAYER_RADIUS && z < feet.z + PLAYER_RADIUS
        && y + 1 > feet.y + EPSILON && y < feet.y + PLAYER_HEIGHT;
      if (!overlaps && isInsideWorld(x, y, z)) this.onEdit(hit.previous, this.selectedBlock);
    }
  }

  private updateOrbit(dt: number): void {
    if (this.transition) {
      const transition = this.transition;
      transition.elapsed += dt;
      const t = Math.min(1, transition.elapsed / 0.95);
      const ease = t * t * (3 - 2 * t);
      this.camera.position.lerpVectors(transition.fromEye, transition.eye, ease);
      this.controls.target.lerpVectors(transition.fromTarget, transition.target, ease);
      if (t === 1) {
        this.transition = null;
        this.controls.enabled = true;
      }
    }
    this.controls.update();
  }

  private addVisitor(player: PlayerState): void {
    const model = new THREE.Group();
    const body = new THREE.Group();
    const tint = new THREE.MeshLambertMaterial({ color: player.color, emissive: player.color, emissiveIntensity: 0.34 });
    const part = (material: THREE.Material, position: Point, scale: Point): void => {
      const box = new THREE.Mesh(this.droneCube, material);
      box.position.set(...position);
      box.scale.set(...scale);
      body.add(box);
    };
    part(tint, [0, 0, 0], [0.68, 0.46, 0.50]);
    part(this.droneTrim, [0, 0.035, -0.275], [0.43, 0.23, 0.085]);
    part(tint, [0, 0.03, -0.334], [0.18, 0.10, 0.065]);
    for (const sign of [-1, 1]) {
      part(this.droneTrim, [sign * 0.48, 0.025, 0], [0.36, 0.10, 0.19]);
      part(tint, [sign * 0.59, 0.108, 0], [0.28, 0.065, 0.31]);
    }
    const label = visitorLabel(player);
    model.add(body, label);
    model.position.set(player.x, player.y, player.z);
    this.scene.add(model);
    this.visitors.set(player.id, { model, body, label, tint, player, phase: (player.color % 97) / 10 });
  }

  private updateVisitors(dt: number): void {
    const alpha = 1 - Math.exp(-14 * dt);
    for (const { model, body, label, player, phase } of this.visitors.values()) {
      const orbiting = player.mode === 'orbit';
      const ox = orbiting ? Math.cos(this.elapsed * 0.65 + phase) * 0.65 : 0;
      const oz = orbiting ? Math.sin(this.elapsed * 0.65 + phase) * 0.65 : 0;
      model.position.x = THREE.MathUtils.lerp(model.position.x, player.x + ox, alpha);
      model.position.y = THREE.MathUtils.lerp(model.position.y, player.y, alpha);
      model.position.z = THREE.MathUtils.lerp(model.position.z, player.z + oz, alpha);
      const turn = player.yaw - body.rotation.y;
      body.rotation.y += Math.atan2(Math.sin(turn), Math.cos(turn)) * alpha;
      body.position.y = (orbiting ? 1.85 : 1.22) + Math.sin(this.elapsed * 2.4 + phase) * 0.18;
      label.position.y = body.position.y + 0.61;
    }
  }

  private readonly hideMicroBlock = (x: number, y: number, z: number, block: BlockId): boolean => {
    const index = voxelIndex(x, y, z);
    return this.world[index] === this.baseWorld[index] && this.microCity.isHiddenByMicro(x, y, z, block);
  };

  private createMicroLayer(): MicroCityLayer {
    const microCity = createMicroCity(this.baseWorld);
    microCity.glass.envMap = this.skyEnvTarget?.texture ?? null;
    microCity.glass.envMapIntensity = 0.62;
    return microCity;
  }

  private buildChunks(): void {
    const started = performance.now();
    for (let built = 0; built < CHUNKS_PER_FRAME; built++) {
      const queue = this.dirtyChunks.size > 0 ? this.dirtyChunks : this.pendingChunks;
      const index = queue.values().next().value;
      if (index === undefined) return;
      queue.delete(index);
      const next = buildChunkMeshes(this.world, index % CHUNKS_X, Math.floor(index / CHUNKS_X), this.materials, this.hideMicroBlock);
      const previous = this.chunks.get(index);
      if (previous) disposeChunk(previous);
      this.chunks.set(index, next);
      this.scene.add(next);
      this.renderer.shadowMap.needsUpdate = true;
      if (performance.now() - started >= CHUNK_BUILD_BUDGET_MS) return;
    }
  }

  private updateShadowFocus(): void {
    const focus = this.currentMode === 'orbit' ? this.controls.target : this.explorer;
    const x = Math.round(focus.x / 2) * 2;
    const y = Math.round(focus.y / 2) * 2;
    const z = Math.round(focus.z / 2) * 2;

    const distance = this.camera.position.distanceTo(focus);
    const desiredRadius = THREE.MathUtils.clamp(distance * 0.42, 65, 178);
    let dirty = false;
    if (Math.abs(desiredRadius - this.shadowRadius) > 6) {
      this.shadowRadius = desiredRadius;
      Object.assign(this.sun.shadow.camera, {
        left: -desiredRadius, right: desiredRadius, top: desiredRadius, bottom: -desiredRadius,
      });
      this.sun.shadow.camera.updateProjectionMatrix();
      dirty = true;
    }

    const [sx, sy, sz] = LIGHTING[this.atmosphere.timeOfDay].sunOffset;
    const target = this.sun.target.position;
    if (target.x !== x || target.y !== y || target.z !== z || dirty) {
      target.set(x, y, z);
      this.sun.position.set(x + sx, y + sy, z + sz);
      this.renderer.shadowMap.needsUpdate = true;
    } else if (
      this.sun.position.x !== x + sx || this.sun.position.y !== y + sy || this.sun.position.z !== z + sz
    ) {
      this.sun.position.set(x + sx, y + sy, z + sz);
      this.renderer.shadowMap.needsUpdate = true;
    }
    this.rimLight.position.set(x - sx, y + sy * 0.68, z - sz);
  }

  private updateLightShafts(dt: number): void {
    if (!this.postfx) return;
    const profile = LIGHTING[this.atmosphere.timeOfDay];
    let target = 0;
    if (this.quality === 'high') {
      this.camera.updateMatrixWorld();
      const direction = this.shaftDir.copy(this.sky.uniforms.sunDir.value)
        .lerp(MOON_DIRECTION, this.sky.uniforms.nightMix.value).normalize();
      const facing = this.camera.getWorldDirection(this.tempVec).dot(direction);
      if (facing > 0.055) {
        this.tempVec.copy(this.camera.position).addScaledVector(direction, 400).project(this.camera);
        const u = this.tempVec.x * 0.5 + 0.5, v = this.tempVec.y * 0.5 + 0.5;
        const overshoot = Math.max(-u, u - 1, -v, v - 1);
        target = profile.shafts * THREE.MathUtils.smoothstep(facing, 0.055, 0.27)
          * (1 - THREE.MathUtils.smoothstep(overshoot, 0.04, 0.30)) * (this.atmosphere.weather === 'rain' ? 0.23 : 1);
        this.sunScreenPos.set(u, v);
      }
    }
    this.shaftStrength = THREE.MathUtils.lerp(this.shaftStrength, target, 1 - Math.exp(-7 * dt));
    this.postfx.update({ sunScreenPos: this.sunScreenPos, shaftStrength: this.shaftStrength, shaftColor: profile.shaftColor });
  }

  private frame(time: number): void {
    const frameLength = this.lastFrame === 0 ? 1 / 60 : (time - this.lastFrame) / 1000;
    this.lastFrame = time;
    const dt = THREE.MathUtils.clamp(frameLength, 0, 0.05);
    this.elapsed += dt;
    this.frames++;
    this.frameTime += frameLength;
    if (this.frameTime >= 0.5) {
      this.fps = Math.round(this.frames / this.frameTime);
      this.frames = 0;
      this.frameTime = 0;
    }

    if (this.dirtyChunks.size || this.pendingChunks.size) this.buildChunks();
    if (this.currentMode === 'orbit') this.updateOrbit(dt);
    else this.updateExplorer(dt);
    this.updateShadowFocus();
    this.updateVisitors(dt);
    this.city.update(dt, this.atmosphere.weather, this.atmosphere.timeOfDay);
    this.cityProps.update(this.elapsed, this.atmosphere.timeOfDay);
    this.sky.mesh.position.copy(this.camera.position);
    this.sky.uniforms.time.value = this.elapsed;
    this.ocean.uniforms.uTime.value = this.elapsed;
    this.shaderUniforms.uCityTime.value = this.elapsed;
    this.applyLighting(1 - Math.exp(-4 * dt));
    this.updateLightShafts(dt);

    if (this.quality === 'high' && this.composer) {
      const profile = LIGHTING[this.atmosphere.timeOfDay];
      let focusY = 0.48;
      if (this.currentMode === 'orbit') {
        this.tempVec.copy(this.controls.target).project(this.camera);
        focusY = THREE.MathUtils.clamp(this.tempVec.y * 0.5 + 0.5, 0.25, 0.72);
      }
      const orbitDist = this.camera.position.distanceTo(this.controls.target);
      const tiltBlur = this.currentMode === 'orbit' ? THREE.MathUtils.clamp((orbitDist - 40) / 220, 0.16, 0.72) : 0;
      this.postfx?.update({
        focusY,
        blurStrength: tiltBlur,
        vignette: 0.28,
        chroma: 0.0008,
        grain: 0.013,
        saturation: profile.saturation,
        contrast: profile.contrast,
        gradeTint: profile.gradeTint,
        shadowTint: profile.shadowTint,
        time: this.elapsed,
      });
      this.composer.render(dt);
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  }
}
