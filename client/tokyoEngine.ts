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
import { attachCityMaterialEnhancements, VoxelLightField } from './lightField.js';
import type { CityShaderUniforms } from './lightField.js';
import { createMicroCity } from './microDetails.js';
import type { MicroCityLayer } from './microDetails.js';
import { createPostFxPasses } from './postfx.js';
import type { CityPostFx } from './postfx.js';
import { buildChunkMeshes, createChunkMaterials, disposeChunk } from './voxelMesher.js';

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
    top: 0x090c1c, horizon: 0x2b2348, fog: 0x18172f, sky: 0x8ea9f2, ground: 0x4b3556, key: 0xa0bcff,
    density: 0.0022, ambient: 0.66, sun: 1.08, glow: 2.45, bloom: 0.50, bloomThreshold: 1.04, bloomRadius: 0.38,
    pools: 1.18, stars: 1, exposure: 1.08, gi: 1.38, sunOffset: [-108, 128, 70] as Point,
    gradeTint: 0xf9eeff, shadowTint: 0x0c1026, saturation: 1.15, contrast: 1.07,
  },
  dusk: {
    top: 0x2c345c, horizon: 0xe68466, fog: 0x8f5d73, sky: 0xd9a8c4, ground: 0x6b4d5d, key: 0xffb37a,
    density: 0.0019, ambient: 1.18, sun: 3.15, glow: 2.15, bloom: 0.42, bloomThreshold: 0.92, bloomRadius: 0.38,
    pools: 0.62, stars: 0.22, exposure: 1.04, gi: 0.68, sunOffset: [-156, 62, 86] as Point,
    gradeTint: 0xfff0e0, shadowTint: 0x1b1224, saturation: 1.12, contrast: 1.05,
  },
  day: {
    top: 0x4b8ed4, horizon: 0xd8e6f5, fog: 0xb9cce0, sky: 0xe5f2ff, ground: 0xa99aa6, key: 0xfff3dc,
    density: 0.0013, ambient: 1.72, sun: 3.45, glow: 1.05, bloom: 0.14, bloomThreshold: 1.05, bloomRadius: 0.24,
    pools: 0.10, stars: 0, exposure: 1.00, gi: 0.18, sunOffset: [-96, 150, 68] as Point,
    gradeTint: 0xfffbf4, shadowTint: 0x101826, saturation: 1.05, contrast: 1.03,
  },
};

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
    sunDir: { value: new THREE.Vector3(-0.62, 0.42, 0.36).normalize() },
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

    void main() {
      vec3 direction = normalize(vDirection);
      float height = smoothstep(-0.08, 0.68, direction.y);
      vec3 color = mix(horizon, top, height);

      // Mie glow around sun/moon axis
      float sunDot = max(0.0, dot(direction, normalize(sunDir)));
      vec3 sunGlow = mix(vec3(0.45, 0.56, 0.92), vec3(1.0, 0.62, 0.38), 1.0 - smoothstep(0.15, 0.75, stars));
      color += sunGlow * pow(sunDot, 7.0) * (0.28 * (1.0 - rain * 0.6));

      // Drifting upper atmosphere clouds
      if (direction.y > 0.02) {
        vec2 cloudUv = direction.xz / (direction.y + 0.22) * 1.45 + vec2(time * 0.008, -time * 0.004);
        float c = skyNoise(cloudUv * 2.2) * 0.6 + skyNoise(cloudUv * 4.7 + 3.1) * 0.4;
        float cloudMask = smoothstep(0.50 - rain * 0.16, 0.84, c) * smoothstep(0.02, 0.28, direction.y) * smoothstep(0.85, 0.22, direction.y);
        vec3 cloudCol = mix(horizon * 1.15, vec3(0.95, 0.88, 0.92), 0.35 + 0.45 * pow(sunDot, 3.0));
        color = mix(color, cloudCol, cloudMask * (0.36 + 0.24 * rain));
      }

      // Stars & crescent moon glow
      vec3 cell = floor(direction * 172.0);
      float starNoise = fract(sin(dot(cell, vec3(43.73, 81.41, 21.37))) * 43758.5453);
      float star = step(0.9980, starNoise) * smoothstep(0.04, 0.48, direction.y);
      vec3 moon = normalize(vec3(0.36, 0.36, -0.86));
      float moonDistance = length(direction - moon);
      float halo = max(0.0, 0.14 - moonDistance) * 0.52;
      float disc = 1.0 - smoothstep(0.020, 0.023, moonDistance);
      color += vec3(0.68, 0.80, 1.0) * (star * 0.26 + halo + disc * 0.62) * stars * (1.0 - rain * 0.85);

      // Mount Fuji silhouette in WNW/NE background + distant Tokyo skyline rim
      float az = atan(direction.z, direction.x);
      float fujiDelta = abs(mod(az + 1.04 + 3.14159, 6.28318) - 3.14159);
      float fujiSlope = max(0.0, 0.088 - abs(fujiDelta) * 0.23);
      float fujiTop = min(fujiSlope, 0.072);
      float skylineCol = floor((az + 3.14159) * 38.0);
      float skylineH = (0.008 + skyHash(skylineCol) * 0.017) * step(0.38, skyHash(skylineCol * 1.9));
      float ridge = max(fujiTop, skylineH) * (1.0 - rain * 0.22);

      if (direction.y > -0.01 && direction.y < ridge) {
        vec3 ridgeTint = mix(fog * 0.88, top * 0.65, 0.45);
        if (fujiTop > skylineH && direction.y > 0.048) {
          // Snow cap on Mt Fuji summit
          float snowMix = mix(0.26, 0.78, 1.0 - stars * 0.65);
          ridgeTint = mix(ridgeTint, mix(vec3(0.62, 0.68, 0.88), vec3(0.98, 0.94, 0.95), 1.0 - stars), snowMix);
        } else if (skylineH >= fujiTop && direction.y < skylineH - 0.002 && stars > 0.15) {
          // Faint distant city lights along outer horizon
          float win = step(0.86, skyNoise(vec2(az * 240.0, direction.y * 580.0)));
          ridgeTint += vec3(1.0, 0.72, 0.42) * win * 0.22 * stars;
        }
        color = ridgeTint;
      }

      // Smooth horizon mist blend
      float lower = smoothstep(0.05, -0.04, direction.y);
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
    uSunDir: { value: new THREE.Vector3(-0.62, 0.42, 0.36).normalize() },
    uFogDensity: { value: LIGHTING.night.density },
    uNightMix: { value: 1.0 },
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
      uniform float uFogDensity;
      uniform float uNightMix;

      void main() {
        vec2 p = vWorldPos.xz;
        float w1 = sin(p.x * 0.17 + uTime * 0.85 + p.y * 0.08);
        float w2 = cos(p.y * 0.21 - uTime * 0.72 + p.x * 0.06);
        float w3 = sin((p.x - p.y) * 0.34 + uTime * 1.4);
        vec3 n = normalize(vec3((w1 + w3 * 0.5) * 0.045, 1.0, (w2 - w3 * 0.5) * 0.045));

        vec3 v = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(0.0, dot(n, v)), 4.0);
        vec3 deepWater = mix(vec3(0.03, 0.07, 0.13), vec3(0.015, 0.025, 0.055), uNightMix);
        vec3 reflSky = mix(uSkyHorizon, uSkyTop, 0.25 + 0.55 * fresnel);

        vec3 reflDir = reflect(-v, n);
        float spec = pow(max(0.0, dot(reflDir, normalize(uSunDir))), 76.0);
        vec3 color = mix(deepWater, reflSky, 0.20 + 0.72 * fresnel) + uSunColor * spec * (0.28 + 0.45 * (1.0 - uNightMix));

        // Subtle urban rim light reflection around the 288x288 plinth perimeter
        vec2 halfCity = vec2(${(WORLD_WIDTH * 0.5).toFixed(1)}, ${(WORLD_DEPTH * 0.5).toFixed(1)});
        vec2 dBox = abs(p - halfCity) - halfCity;
        float rimDist = length(max(dBox, 0.0));
        float rimGlow = exp(-rimDist * 0.045) * (0.14 + 0.24 * uNightMix);
        color += mix(vec3(0.45, 0.62, 0.92), vec3(0.92, 0.42, 0.72), 0.45 + 0.35 * sin(p.x * 0.06 + p.y * 0.05)) * rimGlow;

        float dist = length(cameraPosition - vWorldPos);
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
  private readonly lightPools = LIGHT_POOLS.map(({ position, color, distance, power }) => {
    const light = new THREE.PointLight(color, 0, distance, 2);
    light.position.set(...position);
    return { light, power };
  });
  private readonly lightColor = new THREE.Color();
  private readonly tempVec = new THREE.Vector3();
  private readonly city = new CityLife();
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
    this.lightField = new VoxelLightField(initialWorld);
    this.shaderUniforms = attachCityMaterialEnhancements(this.materials, this.lightField);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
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
      const maxSamples = this.renderer.capabilities.isWebGL2 ? Math.min(4, this.renderer.capabilities.maxSamples || 0) : 0;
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
    this.sun.shadow.mapSize.set(2048, 2048);
    Object.assign(this.sun.shadow.camera, { left: -115, right: 115, top: 115, bottom: -115, near: 10, far: 420 });
    this.sun.shadow.camera.updateProjectionMatrix();
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.04;
    this.scene.add(this.hemisphere, this.sun, this.sun.target, this.sky.mesh, this.ocean.mesh, this.city.root, this.microCity.root);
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
    this.lightField.rebuild(world);
    this.renderer.shadowMap.needsUpdate = true;
    this.dirtyChunks.clear();
    this.pendingChunks.clear();
    for (const index of CHUNK_ORDER) this.pendingChunks.add(index);
  }

  updateBlock({ x, y, z }: VoxelPosition, block: BlockId): void {
    if (!isInsideWorld(x, y, z)) return;
    const index = voxelIndex(x, y, z);
    if (this.world[index] === block) return;
    this.world[index] = block;
    this.lightField.updateRegion(this.world, x, y, z);
    if (this.microCity.updateEdit(index, block)) this.renderer.shadowMap.needsUpdate = true;
    // AO samples diagonal neighbors, including the four chunks meeting at a corner.
    const minX = Math.max(0, Math.floor((x - 1) / CHUNK_SIZE));
    const maxX = Math.min(CHUNKS_X - 1, Math.floor((x + 1) / CHUNK_SIZE));
    const minZ = Math.max(0, Math.floor((z - 1) / CHUNK_SIZE));
    const maxZ = Math.min(CHUNKS_Z - 1, Math.floor((z + 1) / CHUNK_SIZE));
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
    const maxCap = this.quality === 'low' ? 1.1 : width < 700 ? 1.25 : 1.5;
    const ratio = Math.min(window.devicePixelRatio || 1, maxCap);
    this.camera.aspect = width / height;
    this.updateProjection();
    this.renderer.setPixelRatio(ratio);
    this.renderer.setSize(width, height, false);
    this.composer?.setPixelRatio(ratio);
    this.composer?.setSize(width, height);
    this.postfx?.setSize(width * ratio, height * ratio);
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
    const prevStars = this.sky.uniforms.stars.value;

    this.sky.uniforms.top.value.setHex(profile.top);
    this.sky.uniforms.horizon.value.setHex(profile.horizon);
    this.sky.uniforms.fog.value.setHex(profile.fog);
    this.sky.uniforms.stars.value = profile.stars;

    const generator = new THREE.PMREMGenerator(this.renderer);
    const nextEnv = generator.fromScene(this.sky.probeScene, 0.04);
    generator.dispose();

    this.sky.uniforms.top.value.copy(prevTop);
    this.sky.uniforms.horizon.value.copy(prevHorizon);
    this.sky.uniforms.fog.value.copy(prevFog);
    this.sky.uniforms.stars.value = prevStars;

    this.skyEnvTarget?.dispose();
    this.skyEnvTarget = nextEnv;
    this.materials.transparent.envMap = nextEnv.texture;
    this.materials.transparent.envMapIntensity = 0.65;
    this.materials.opaque.envMap = nextEnv.texture;
    this.materials.opaque.envMapIntensity = 0.16;
    this.microCity.glass.envMap = nextEnv.texture;
    this.microCity.glass.envMapIntensity = 0.62;
  }

  private applyLighting(mix: number): void {
    const profile = LIGHTING[this.atmosphere.timeOfDay];
    const wet = this.atmosphere.weather === 'rain';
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

    this.sky.uniforms.stars.value = THREE.MathUtils.lerp(this.sky.uniforms.stars.value, wet ? 0 : profile.stars, mix);
    this.sky.uniforms.rain.value = THREE.MathUtils.lerp(this.sky.uniforms.rain.value, wet ? 1 : 0, mix);
    const sunDir = this.tempVec.set(...profile.sunOffset).normalize();
    this.sky.uniforms.sunDir.value.lerp(sunDir, mix).normalize();

    const focus = this.currentMode === 'orbit' ? this.controls.target : this.explorer;
    const camDist = this.camera.position.distanceTo(focus);
    const fogScale = THREE.MathUtils.lerp(1.0, 0.46, THREE.MathUtils.clamp((camDist - 80) / 240, 0, 1));
    const targetDensity = (profile.density + (wet ? 0.00028 : 0)) * fogScale;
    this.fog.density = THREE.MathUtils.lerp(this.fog.density, targetDensity, mix);
    this.hemisphere.intensity = THREE.MathUtils.lerp(this.hemisphere.intensity, profile.ambient, mix);
    this.sun.intensity = THREE.MathUtils.lerp(this.sun.intensity, profile.sun * (wet ? 0.62 : 1), mix);
    for (const { light, power } of this.lightPools) {
      light.intensity = THREE.MathUtils.lerp(light.intensity, power * profile.pools, mix);
    }

    const glow = THREE.MathUtils.lerp(this.materials.emissive.color.r, profile.glow, mix);
    this.materials.emissive.color.setScalar(glow);
    this.microCity.emissive.color.setScalar(glow);

    this.shaderUniforms.uCityGiIntensity.value = THREE.MathUtils.lerp(this.shaderUniforms.uCityGiIntensity.value, profile.gi, mix);
    this.shaderUniforms.uCityWetness.value = THREE.MathUtils.lerp(this.shaderUniforms.uCityWetness.value, wet ? 1 : 0, mix);
    this.shaderUniforms.uCitySkyTop.value.copy(this.sky.uniforms.top.value);
    this.shaderUniforms.uCitySkyHorizon.value.copy(this.sky.uniforms.horizon.value);
    this.materials.opaque.envMapIntensity = THREE.MathUtils.lerp(
      this.materials.opaque.envMapIntensity,
      wet ? 0.42 : 0.14,
      mix,
    );

    this.ocean.uniforms.uSkyTop.value.copy(this.sky.uniforms.top.value);
    this.ocean.uniforms.uSkyHorizon.value.copy(this.sky.uniforms.horizon.value);
    this.ocean.uniforms.uFogColor.value.copy(this.fog.color);
    this.ocean.uniforms.uSunColor.value.copy(this.sun.color);
    this.ocean.uniforms.uSunDir.value.copy(this.sky.uniforms.sunDir.value);
    this.ocean.uniforms.uFogDensity.value = this.fog.density;
    this.ocean.uniforms.uNightMix.value = THREE.MathUtils.lerp(
      this.ocean.uniforms.uNightMix.value,
      this.atmosphere.timeOfDay === 'night' ? 1 : this.atmosphere.timeOfDay === 'dusk' ? 0.45 : 0,
      mix,
    );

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
    this.sky.mesh.position.copy(this.camera.position);
    this.sky.uniforms.time.value = this.elapsed;
    this.ocean.uniforms.uTime.value = this.elapsed;
    this.shaderUniforms.uCityTime.value = this.elapsed;
    this.applyLighting(1 - Math.exp(-4 * dt));

    if (this.postfx) {
      const profile = LIGHTING[this.atmosphere.timeOfDay];
      let focusY = 0.48;
      if (this.currentMode === 'orbit') {
        this.tempVec.copy(this.controls.target).project(this.camera);
        focusY = THREE.MathUtils.clamp(this.tempVec.y * 0.5 + 0.5, 0.25, 0.72);
      }
      const high = this.quality === 'high';
      this.postfx.update({
        focusY,
        blurStrength: this.currentMode === 'orbit' && high ? 0.90 : 0,
        vignette: high ? 0.30 : 0.16,
        chroma: high ? 0.00095 : 0,
        grain: high ? 0.015 : 0,
        saturation: profile.saturation,
        contrast: profile.contrast,
        gradeTint: profile.gradeTint,
        shadowTint: profile.shadowTint,
        time: this.elapsed,
      });
    }

    if (this.composer) this.composer.render(dt);
    else this.renderer.render(this.scene, this.camera);
  }
}
