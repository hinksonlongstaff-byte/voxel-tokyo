import {
  AdditiveBlending, BoxGeometry, CanvasTexture, Color, DataTexture, DynamicDrawUsage, Group, InstancedMesh, LinearFilter,
  Matrix4, Mesh, MeshBasicMaterial, MeshLambertMaterial, Object3D, PlaneGeometry,
} from 'three';
import type { Material, Texture } from 'three';
import type { TimeOfDay, Weather } from '../shared/protocol.js';
import {
  ALLEY, ASAKUSA, AVENUE, avenueSurfaceY, HANAMACHI, MATSURI, ONSEN, RIVER, SHIBUYA, SHRINE, TOWER,
  TRAFFIC_APPROACHES, VIADUCT, WORLD_DEPTH, WORLD_HEIGHT, WORLD_WIDTH,
} from '../shared/tokyoWorld.js';

type Part = readonly [x: number, y: number, z: number, width: number, height: number, depth: number, color: number, glow?: number];
type StreetPoint = readonly [x: number, z: number];
type TrainService = 'yamanote' | 'shinkansen';

interface ModelPart {
  model: Object3D;
  local: Matrix4;
  color: Color;
}

interface Train {
  cars: readonly Object3D[];
  direction: 1 | -1;
  z: number;
  speed: number;
  offset: number;
}

interface Lane {
  axis: 'x' | 'z';
  center: number;
  direction: 1 | -1;
  length: number;
  stop: number;
}

interface Car {
  model: Object3D;
  lane: Lane;
  halfLength: number;
  distance: number;
  speed: number;
  cruise: number;
}

interface Pedestrian {
  model: Object3D;
  legs: readonly [Object3D, Object3D];
  start: StreetPoint;
  end: StreetPoint;
  crossing: boolean;
  offset: number;
  duration: number;
}

interface Particle {
  x: number;
  y: number;
  z: number;
  speed: number;
  phase: number;
  size: number;
}

const CYCLE = 48;
const CYCLE_OFFSET = 35;
const SCRAMBLE_START = 33;
const TRAIN_CARS = 6;
const CAR_SPACING = 6.65;
const ROAD_MARGIN = 8;
const STEAM_COUNT = 54;
const FESTIVAL_COUNT = 42;
const PETAL_COUNT = 1100;
const RAIN_COUNT = 1600;
const TRAFFIC_LIGHT_LEVEL = { night: 1, dusk: 0.55, day: 0 } as const;
const LANES: readonly Lane[] = TRAFFIC_APPROACHES.flatMap(({ axis, direction, stop, centers }) =>
  centers.map((center) => {
    const length = axis === 'x' ? WORLD_WIDTH : WORLD_DEPTH;
    return { axis, center, direction, length, stop: direction === 1 ? stop + 0.5 : length - stop - 0.5 };
  }),
);

const VEHICLES = {
  taxi: { length: 2.9, width: 1.26, cabinLength: 1.46, cabinHeight: 0.39, windows: 2 },
  kei: { length: 2.15, width: 1.03, cabinLength: 1.35, cabinHeight: 0.50, windows: 2 },
  van: { length: 3.28, width: 1.34, cabinLength: 2.34, cabinHeight: 0.61, windows: 3 },
  bus: { length: 4.55, width: 1.55, cabinLength: 4.32, cabinHeight: 0.84, windows: 5 },
  sedan: { length: 2.77, width: 1.25, cabinLength: 1.47, cabinHeight: 0.36, windows: 2 },
} as const;

const FLEET = [
  ['taxi', 0xeeb24b], ['kei', 0x75bdcb], ['bus', 0x65a795], ['sedan', 0x445478],
  ['van', 0xd6ccd1], ['taxi', 0x3b465b], ['kei', 0xf8c76d], ['sedan', 0x7869aa],
  ['taxi', 0xf2bb52], ['van', 0x668da4], ['bus', 0xb3bd92], ['kei', 0xdf898d],
  ['sedan', 0xb45668], ['taxi', 0x62a48a], ['van', 0xbd9e7d], ['kei', 0xc2b7cb],
] as const satisfies ReadonlyArray<readonly [keyof typeof VEHICLES, number]>;

function modulo(value: number, divisor: number): number {
  return ((value % divisor) + divisor) % divisor;
}

function greenLight(axis: Lane['axis'], phase: number): boolean {
  return axis === 'x' ? phase < 9 : phase >= 16 && phase < 25;
}

function groundLightTexture(cone: boolean): Texture {
  const size = 64;
  const canvas = typeof document === 'undefined' ? null : document.createElement('canvas');
  if (canvas) canvas.width = canvas.height = size;
  const ctx = canvas?.getContext('2d');
  const image = ctx?.createImageData(size, size);
  const pixels = image?.data ?? new Uint8Array(size * size * 4);
  for (let row = 0; row < size; row++) {
    const t = 1 - row / (size - 1);
    for (let col = 0; col < size; col++) {
      const width = col / (size - 1) * 2 - 1;
      let alpha = 0;
      if (cone) {
        const spread = 0.36 + t * 0.64;
        const leftBeam = ((width + 0.32 * spread) / (0.64 * spread)) ** 2;
        const rightBeam = ((width - 0.32 * spread) / (0.64 * spread)) ** 2;
        const core = Math.max(Math.max(0, 1 - leftBeam), Math.max(0, 1 - rightBeam));
        const fade = Math.min(1, t * 9) * (1 - t) ** 1.55;
        alpha = 148 * core * core * fade;
      } else {
        // Tight twin rear-bumper crimson glow hugging the rear tires without detaching.
        const spread = 0.62 + t * 0.38;
        const leftTail = ((width + 0.36) / (0.52 * spread)) ** 2;
        const rightTail = ((width - 0.36) / (0.52 * spread)) ** 2;
        const glow = Math.max(Math.max(0, 1 - leftTail), Math.max(0, 1 - rightTail));
        const fade = Math.min(1, t * 7) * (1 - t) ** 2.15;
        alpha = 94 * glow * glow * fade;
      }
      const index = (row * size + col) * 4;
      pixels[index] = pixels[index + 1] = pixels[index + 2] = 255;
      pixels[index + 3] = Math.round(alpha);
    }
  }
  if (canvas && ctx && image) {
    ctx.putImageData(image, 0, 0);
    const texture = new CanvasTexture(canvas);
    texture.generateMipmaps = false;
    texture.minFilter = LinearFilter;
    return texture;
  }
  const texture = new DataTexture(new Uint8Array(pixels), size, size);
  texture.flipY = true;
  texture.minFilter = texture.magFilter = LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

function trainParts(service: TrainService, car: number): Part[] {
  const bullet = service === 'shinkansen';
  const end = car === 0 ? 1 : car === TRAIN_CARS - 1 ? -1 : 0;
  const cab = bullet && end !== 0;
  const length = cab ? 5.23 : 6.24;
  const offset = cab ? -0.47 * end : 0;
  const width = bullet ? 2.54 : 2.37;
  const shell = bullet ? 0xf0eaf0 : 0xbccbd1;
  const stripe = bullet ? 0x3265af : 0x80c449;
  const parts: Part[] = [
    [offset, 0.24, 0, length - 0.1, 0.41, width - 0.45, 0x30394b],
    [offset, 0.94, 0, length, 1.25, width, shell],
    [offset, 1.64, 0, length - 0.18, 0.21, width - 0.20, bullet ? 0xe4e7ee : 0x8e9eac],
    [offset, 1.80, 0, length - 0.43, 0.11, width - 0.6, bullet ? 0xd3dbe8 : 0x607684],
    [offset, 0.38, 0, 6.58, 0.29, 0.54, 0x374559],
  ];
  for (const side of [-1, 1]) {
    const flank = side * (width / 2 + 0.012);
    parts.push([offset, 0.64, flank, length, bullet ? 0.19 : 0.25, 0.027, stripe]);
    parts.push([offset, 1.48, flank, length, 0.10, 0.027, stripe]);
    for (const wheelX of [offset - 1.65, offset + 1.65]) {
      parts.push([wheelX, 0.19, side * 0.83, 1.16, 0.35, 0.39, 0x212837]);
    }
    for (const windowX of [-2, -1, 0, 1, 2]) {
      const x = offset + windowX * (cab ? 0.90 : 1.12);
      parts.push([x, 1.13, flank, 0.87, 0.46, 0.045, 0x32495f]);
      parts.push([x, 1.16, flank + side * 0.025, 0.69, 0.28, 0.029, bullet ? 0xbde9fe : 0xffd697, 1.33]);
    }
  }
  if (cab) {
    parts.push(
      [end * 2.32, 0.89, 0, 0.61, 1.16, 2.16, shell],
      [end * 2.77, 0.75, 0, 0.55, 0.75, 1.64, shell],
      [end * 3.13, 0.63, 0, 0.40, 0.42, 1.17, shell],
      [end * 2.47, 1.36, 0, 0.24, 0.26, 1.39, 0x293b53],
      [end * 2.96, 0.64, 0, 0.40, 0.12, 1.32, stripe],
    );
  } else if (end !== 0) {
    parts.push(
      [end * 3.12, 1.11, 0, 0.10, 0.57, 2.12, 0x334d5a],
      [end * 3.18, 1.15, 0, 0.05, 0.36, 1.85, 0x72919c],
      [end * 3.16, 0.64, 0, 0.10, 0.24, 2.31, stripe],
    );
  } else {
    parts.push([0, 1.91, 0, 1.31, 0.12, 1.23, bullet ? 0x96a7ba : 0x5c7180]);
  }
  if (end !== 0) {
    for (const z of (bullet ? [-0.37, 0.37] : [-0.78, 0.78])) {
      parts.push([end * 3.35, 0.65, z, 0.05, 0.15, 0.20, end === 1 ? 0xffebbd : 0xff4967, 3]);
    }
  }
  return parts;
}

function carParts(kind: keyof typeof VEHICLES, color: number): Part[] {
  const { length, width, cabinLength, cabinHeight, windows } = VEHICLES[kind];
  const tall = kind === 'van' || kind === 'bus';
  const cabinX = kind === 'bus' ? 0 : -0.12;
  const bumperX = length / 2;
  const glassY = 0.55 + cabinHeight / 2;
  const glass = tall ? 0x3d5668 : 0x415c72;
  const parts: Part[] = [
    [0, 0.37, 0, length, 0.42, width, color],
    [cabinX, glassY, 0, cabinLength, cabinHeight, width - 0.16, glass],
    [cabinX, 0.61 + cabinHeight, 0, cabinLength - 0.06, 0.13, width - 0.11, color],
    [bumperX, 0.28, 0, 0.10, 0.13, width - 0.02, 0x919daa],
    [-bumperX, 0.28, 0, 0.10, 0.13, width - 0.02, 0x777987],
    [-bumperX - 0.06, 0.40, 0, 0.035, 0.12, 0.27, 0xf6ce79],
  ];
  for (const side of [-1, 1]) {
    const flank = side * width / 2;
    for (const x of [-length * 0.30, length * 0.30]) {
      parts.push([x, 0.21, flank, 0.47, 0.36, 0.23, 0x202634]);
      parts.push([x, 0.21, flank + side * 0.117, 0.20, 0.16, 0.013, 0x8994a1]);
    }
    for (let i = 1; i < windows; i++) {
      parts.push([cabinX - cabinLength / 2 + i * cabinLength / windows, glassY, flank - side * 0.07, 0.063, cabinHeight, 0.035, color]);
    }
    parts.push([bumperX + 0.025, 0.46, flank * 0.76, 0.07, 0.14, 0.21, 0xffe9bb, 2.7]);
    parts.push([-bumperX - 0.025, 0.46, flank * 0.76, 0.07, 0.14, 0.20, 0xff3b5d, 2.55]);
    if (kind === 'bus' || kind === 'taxi') parts.push([0, 0.50, flank + side * 0.012, length - 0.24, 0.08, 0.026, 0xe6eee7]);
  }
  if (kind === 'taxi') parts.push([cabinX, 0.76 + cabinHeight, 0, 0.40, 0.15, 0.43, 0xf5ff9d, 2.3]);
  if (kind === 'bus') parts.push([bumperX - 0.16, glassY + 0.21, 0, 0.06, 0.19, 0.78, 0xffd260, 1.9]);
  return parts;
}

function boatParts(): Part[] {
  const parts: Part[] = [
    [0, 0.12, 0, 7.18, 0.24, 1.88, 0x483342],
    [0, 0.32, 0, 6.67, 0.34, 2.32, 0x71493d],
    [0, 0.53, 0, 6.40, 0.16, 2.34, 0xb5835a],
    [0, 1.00, 0, 5.13, 0.82, 1.74, 0x553938],
    [0, 1.46, 0, 5.54, 0.13, 2.27, 0x3d3c54],
    [0, 1.60, 0, 5.17, 0.17, 1.55, 0x5d4b5c],
    [3.40, 0.30, 0, 1.0, 0.33, 1.19, 0x956044],
    [-3.46, 0.31, 0, 0.90, 0.33, 1.39, 0x865a45],
  ];
  for (const side of [-1, 1]) {
    parts.push([0, 0.40, side * 1.17, 6.40, 0.09, 0.04, 0xdeaa65]);
    for (let i = -2; i <= 2; i++) {
      const x = i * 0.94;
      parts.push([x, 1.01, side * 0.881, 0.76, 0.56, 0.034, 0xffc486, 1.72]);
      parts.push([x, 1.00, side * 0.906, 0.055, 0.53, 0.025, 0x916442]);
      parts.push([x, 1.25, side * 1.02, 0.24, 0.33, 0.24, 0xff6b3f, 2.4]);
    }
    parts.push([-3.48, 0.04, side * 1.23, 2.13, 0.026, 0.095, 0x9dc9dc]);
  }
  return parts;
}

export class CityLife {
  readonly root = new Group();
  private readonly cube = new BoxGeometry(1, 1, 1);
  private readonly models = new Group();
  private readonly solidParts: ModelPart[] = [];
  private readonly glowParts: ModelPart[] = [];
  private readonly solid: InstancedMesh;
  private readonly glow: InstancedMesh;
  private readonly headlights: InstancedMesh<PlaneGeometry, MeshBasicMaterial>;
  private readonly taillights: InstancedMesh<PlaneGeometry, MeshBasicMaterial>;
  private readonly groundLightTransform = new Object3D();
  private groundLightLevel: number = TRAFFIC_LIGHT_LEVEL.night;
  private readonly hiddenMatrix = new Matrix4().makeTranslation(0, -WORLD_HEIGHT * 8, 0);
  private readonly instanceMatrix = new Matrix4();
  private readonly trains: readonly Train[];
  private readonly cars: Car[] = [];
  private readonly pedestrians: Pedestrian[] = [];
  private readonly signals: readonly { axis: Lane['axis']; stop: Object3D; amber: Object3D; go: Object3D }[];
  private readonly boats: readonly Object3D[];
  private readonly steam: InstancedMesh;
  private readonly festival: InstancedMesh;
  private readonly beacon = new Mesh(this.cube, new MeshBasicMaterial());
  private readonly beaconColor = new Color(0xff365a);
  private readonly petals: InstancedMesh;
  private readonly rain: InstancedMesh;
  private readonly particles: Particle[];
  private readonly particleTransform = new Object3D();
  private elapsed = 0;

  constructor() {
    this.trains = [
      { cars: Array.from({ length: TRAIN_CARS }, (_, car) => this.model(trainParts('yamanote', car))), direction: 1, z: VIADUCT.tracks[0].z, speed: 6.4, offset: 70 },
      { cars: Array.from({ length: TRAIN_CARS }, (_, car) => this.model(trainParts('shinkansen', car))), direction: -1, z: VIADUCT.tracks[1].z, speed: 10.3, offset: 50 },
    ];

    LANES.forEach((lane, index) => {
      for (let i = 0; i < 3; i++) {
        const fleetIndex = index * 3 + i;
        const [kind, color] = FLEET[(fleetIndex * 5) % FLEET.length];
        const model = this.model(carParts(kind, color));
        model.rotation.y = lane.axis === 'x' ? (lane.direction === 1 ? 0 : Math.PI) : -lane.direction * Math.PI / 2;
        this.cars.push({
          model, lane, halfLength: VEHICLES[kind].length / 2 + 0.09,
          distance: 8 + i * 81 + index * 3.4, speed: 4.1,
          cruise: (kind === 'bus' ? 5.65 : 6.3) + (fleetIndex % 4) * 0.38,
        });
      }
    });

    this.signals = TRAFFIC_APPROACHES.map(({ axis, direction, stop, centers }) => {
      const lamp = (center: number, y: number, color: number, glow = 0): Part[] => {
        const depth = stop + 0.5 - direction * (glow > 0 ? 0.303 : 0.278);
        const part = (across: number, width: number, height: number): Part => axis === 'x'
          ? [depth, y, across, 0.039, height, width, color, glow]
          : [across, y, depth, width, height, 0.039, color, glow];
        return [part(center, 0.122, 0.146), part(center - 0.086, 0.05, 0.095), part(center + 0.086, 0.05, 0.095)];
      };
      const redY = AVENUE.signalY + 0.715;
      const amberY = AVENUE.signalY + 0.515;
      const greenY = AVENUE.signalY + 0.315;
      this.model(centers.flatMap((center) => [
        ...lamp(center, redY, 0x64343d), ...lamp(center, amberY, 0x665437), ...lamp(center, greenY, 0x2f554c),
      ]));
      return {
        axis,
        stop: this.model(centers.flatMap((center) => lamp(center, redY, 0xff4d57, 2.5))),
        amber: this.model(centers.flatMap((center) => lamp(center, amberY, 0xffc65f, 2.4))),
        go: this.model(centers.flatMap((center) => lamp(center, greenY, 0x60ffad, 2.25))),
      };
    });

    const n = AVENUE.nearCrosswalk + 0.5;
    const s = AVENUE.farCrosswalk + 0.5;
    const crossings: readonly (readonly [StreetPoint, StreetPoint])[] = [
      [[n, n], [s, s]], [[s, n], [n, s]],
      [[n, n], [s, n]], [[s, s], [n, s]], [[n, s], [n, n]], [[s, n], [s, s]],
      [[n, n + 1.6], [s - 1.6, s]], [[s - 1.6, n], [n, s - 1.6]],
    ];
    const az = ASAKUSA.gateZ;
    const ax = ASAKUSA.axisX;
    const mz = MATSURI.z;
    const mx = MATSURI.x;
    const sz = SHRINE.gates[0];
    const sx = SHRINE.x;
    const hz = HANAMACHI.walkZ;
    const hx = SHIBUYA.hachiko.x;
    const walks: readonly (readonly [StreetPoint, StreetPoint])[] = [
      [[131.5, 106.5], [131.5, 128]], [[155.5, 104.5], [155.5, 129.5]],
      [[131.5, 159.5], [131.5, 175.5]], [[hx + 7.5, 172.5], [hx - 5.5, 172.5]],
      [[ax - 2.5, az + 6.5], [ax - 2.5, az - 43.5]], [[ax + 2.5, az + 6.5], [ax + 2.5, az - 43.5]],
      [[ax - 4.5, az - 3.5], [ax - 4.5, az - 33.5]], [[ax + 4.5, az - 33.5], [ax + 4.5, az - 7.5]],
      [[mx - 7.5, mz - 29.5], [mx - 7.5, mz + 27.5]], [[mx + 7.5, mz - 29.5], [mx + 7.5, mz + 27.5]],
      [[mx - 6.5, mz + 10.5], [mx + 6.5, mz + 10.5]], [[mx - 6.5, mz - 9.5], [mx + 6.5, mz - 9.5]],
      [[HANAMACHI.minX + 3.5, hz + 0.5], [HANAMACHI.maxX - 2.5, hz + 0.5]],
      [[HANAMACHI.minX + 7.5, hz + 1.5], [HANAMACHI.maxX - 6.5, hz + 1.5]],
      [[ALLEY.minX + 0.5, ALLEY.z + 0.5], [ALLEY.maxX + 2.5, ALLEY.z + 0.5]],
      [[ALLEY.minX + 2.5, ALLEY.z + 1.5], [ALLEY.maxX + 0.5, ALLEY.z + 1.5]],
      [[sx - 0.5, sz - 4.5], [sx - 0.5, SHRINE.frontZ - 4.5]],
      [[sx + 1.5, sz - 4.5], [sx + 1.5, SHRINE.frontZ - 4.5]],
      [[RIVER.promenadeX + 1.5, AVENUE.max + 3.5], [RIVER.promenadeX + 1.5, RIVER.taikobashi.minZ - 2.5]],
      [[RIVER.promenadeX + 1.5, RIVER.taikobashi.maxZ + 2.5], [RIVER.promenadeX + 1.5, 264.5]],
    ];

    crossings.forEach(([start, end], index) => {
      const dx = end[0] - start[0];
      const dz = end[1] - start[1];
      const offset = 0.42 / Math.hypot(dx, dz);
      this.addPedestrian([start[0] - dz * offset, start[1] + dx * offset], [end[0] - dz * offset, end[1] + dx * offset], true, index * 2);
      this.addPedestrian([start[0] + dz * offset, start[1] - dx * offset], [end[0] + dz * offset, end[1] - dx * offset], true, index * 2 + 1);
    });
    walks.forEach(([start, end], index) => {
      this.addPedestrian(start, end, false, index);
      const between: StreetPoint = [(start[0] + end[0]) / 2, (start[1] + end[1]) / 2];
      this.addPedestrian(end, between, false, index + walks.length);
    });

    this.boats = [this.model(boatParts()), this.model(boatParts())];
    this.solid = this.createBatch(this.solidParts, new MeshLambertMaterial());
    this.glow = this.createBatch(this.glowParts, new MeshBasicMaterial());
    const groundPlane = new PlaneGeometry(1, 1).rotateX(-Math.PI / 2).rotateY(-Math.PI / 2);
    const makeGroundLights = (cone: boolean, color: number): InstancedMesh<PlaneGeometry, MeshBasicMaterial> => {
      const material = new MeshBasicMaterial({
        map: groundLightTexture(cone), color, blending: AdditiveBlending, transparent: true, depthWrite: false,
        toneMapped: false,
      });
      const mesh = new InstancedMesh(groundPlane, material, this.cars.length + this.trains.length);
      mesh.instanceMatrix.setUsage(DynamicDrawUsage);
      mesh.frustumCulled = false;
      mesh.visible = false;
      mesh.renderOrder = 2;
      return mesh;
    };
    this.headlights = makeGroundLights(true, 0xffdaa8);
    this.taillights = makeGroundLights(false, 0xe8242e);
    this.root.add(this.solid, this.glow, this.headlights, this.taillights);
    this.beacon.position.set(TOWER.x + 0.5, TOWER.top + 1.12, TOWER.z + 0.5);
    this.root.add(this.beacon);

    const petalMaterial = new MeshBasicMaterial({ transparent: true, opacity: 0.88, depthWrite: false });
    const rainMaterial = new MeshBasicMaterial({ color: 0x9ed5ff, transparent: true, opacity: 0.50, depthWrite: false });
    this.petals = new InstancedMesh(this.cube, petalMaterial, PETAL_COUNT);
    this.rain = new InstancedMesh(this.cube, rainMaterial, RAIN_COUNT);
    for (const mesh of [this.petals, this.rain]) {
      mesh.instanceMatrix.setUsage(DynamicDrawUsage);
      mesh.frustumCulled = false;
      this.root.add(mesh);
    }

    let seed = 49157;
    const random = (): number => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 0x100000000;
    };
    this.steam = new InstancedMesh(this.cube, new MeshBasicMaterial({
      color: 0xd6efe8, opacity: 0.18, transparent: true, depthWrite: false,
    }), STEAM_COUNT);
    this.festival = new InstancedMesh(this.cube, new MeshBasicMaterial(), FESTIVAL_COUNT);
    for (const mesh of [this.steam, this.festival]) {
      mesh.instanceMatrix.setUsage(DynamicDrawUsage);
      mesh.frustumCulled = false;
      this.root.add(mesh);
    }
    const glintColors = [0xff756a, 0xffc27b, 0xffdf9a, 0xff99b3].map((color) => new Color(color).multiplyScalar(1.9));
    for (let i = 0; i < FESTIVAL_COUNT; i++) this.festival.setColorAt(i, glintColors[i % glintColors.length]);
    this.particles = Array.from({ length: RAIN_COUNT }, () => ({
      x: random() * WORLD_WIDTH, y: random(), z: random() * WORLD_DEPTH,
      speed: random(), phase: random() * Math.PI * 2, size: random(),
    }));
    const colors = [0xffbecd, 0xed7bb4, 0xff98bd, 0xfad1e5, 0xe06ca7].map((color) => new Color(color));
    for (let i = 0; i < PETAL_COUNT; i++) this.petals.setColorAt(i, colors[i % colors.length]);
  }

  update(dt: number, weather: Weather, time: TimeOfDay): void {
    this.elapsed += dt;
    const phase = (this.elapsed + CYCLE_OFFSET) % CYCLE;
    const signal = this.elapsed % 2.15 / 0.11;
    const flash = Math.exp(-(signal * signal));
    this.beacon.material.color.copy(this.beaconColor).multiplyScalar(0.7 + flash * 4.7);
    this.beacon.scale.setScalar(0.40 + flash * 0.11);
    this.updateTrains();
    this.updateCars(dt, phase);
    this.updateGroundLights(dt, weather, time);
    this.updatePedestrians(phase);
    this.updateBoats();
    for (const { axis, stop, amber, go } of this.signals) {
      go.visible = greenLight(axis, phase);
      amber.visible = !go.visible && greenLight(axis, phase - 1.9);
      stop.visible = !go.visible && !amber.visible;
    }
    this.models.updateMatrixWorld();
    this.updateBatch(this.solid, this.solidParts);
    this.updateBatch(this.glow, this.glowParts);
    this.updateWeather(weather);
    this.updateFestivalAndSteam(time);
  }

  private model(parts: readonly Part[]): Object3D {
    const model = new Object3D();
    this.models.add(model);
    for (const [x, y, z, width, height, depth, color, glow = 0] of parts) {
      const batch = glow > 0 ? this.glowParts : this.solidParts;
      batch.push({
        model,
        local: new Matrix4().makeScale(width, height, depth).setPosition(x, y, z),
        color: new Color(color).multiplyScalar(glow > 0 ? glow : 1),
      });
    }
    return model;
  }

  private createBatch(parts: readonly ModelPart[], material: Material): InstancedMesh {
    const mesh = new InstancedMesh(this.cube, material, parts.length);
    mesh.instanceMatrix.setUsage(DynamicDrawUsage);
    mesh.frustumCulled = false;
    parts.forEach(({ color }, index) => mesh.setColorAt(index, color));
    return mesh;
  }

  private updateBatch(mesh: InstancedMesh, parts: readonly ModelPart[]): void {
    for (let i = 0; i < parts.length; i++) {
      const { model, local } = parts[i];
      const matrix = model.visible ? this.instanceMatrix.multiplyMatrices(model.matrixWorld, local) : this.hiddenMatrix;
      mesh.setMatrixAt(i, matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }

  private addPedestrian(start: StreetPoint, end: StreetPoint, crossing: boolean, index: number): void {
    const coats = [0xf582a8, 0x739be9, 0xf4c47c, 0x77bcb3, 0xac80ce, 0xf08c6b, 0xdadddc, 0x374f62];
    const skin = [0xe5af92, 0xc88b70, 0xf0c5a6, 0xa97362][index % 4];
    const coat = coats[(index + (crossing ? 0 : 3)) % coats.length];
    const headwear = index % 4 === 0 ? 0x6e4f71 : 0x382f42;
    const model = this.model([
      [0, 0.73, 0, 0.38, 0.48, 0.31, coat],
      [0, 1.09, 0, 0.28, 0.29, 0.27, skin],
      [0, 1.24, -0.02, 0.30, 0.13, 0.29, headwear],
      [0, 1.08, 0.141, 0.16, 0.043, 0.014, 0x4a3f48],
      [-0.245, 0.66, 0.012, 0.11, 0.38, 0.17, coat],
      [0.245, 0.66, -0.012, 0.11, 0.38, 0.17, coat],
      [0, 0.77, -0.18, 0.21, 0.27, 0.09, headwear],
    ]);
    const leg = (): Object3D => this.model([
      [0, -0.19, 0, 0.14, 0.36, 0.17, 0x333247],
      [0, -0.37, 0.04, 0.16, 0.12, 0.24, 0x21283c],
    ]);
    const legs = [leg(), leg()] as const;
    legs[0].position.set(-0.105, 0.45, 0);
    legs[1].position.set(0.105, 0.45, 0);
    model.add(...legs);
    this.pedestrians.push({
      model, legs, start, end, crossing,
      offset: index * (crossing ? 0.14 : 3.7),
      duration: crossing ? 11.8 : Math.hypot(end[0] - start[0], end[1] - start[1]) / (1.55 + index % 3 * 0.12),
    });
  }

  private updateTrains(): void {
    const margin = 5;
    const length = WORLD_WIDTH + (TRAIN_CARS - 1) * CAR_SPACING + 2 * margin;
    for (const { cars, direction, z, speed, offset } of this.trains) {
      const distance = modulo(this.elapsed * speed + offset, length) - margin;
      const head = direction === 1 ? distance : WORLD_WIDTH - distance;
      cars.forEach((car, index) => {
        const x = head - direction * index * CAR_SPACING;
        car.position.set(x, VIADUCT.railY + 1.02, z);
        car.rotation.y = direction === 1 ? 0 : Math.PI;
        car.visible = x > -3.4 && x < WORLD_WIDTH + 3.4;
      });
    }
  }

  private updateCars(dt: number, phase: number): void {
    if (dt > 0) {
      for (const car of this.cars) {
        const stop = car.lane.stop + 0.15 - car.halfLength;
        let clearance = !greenLight(car.lane.axis, phase) && car.distance <= stop + 0.0001
          ? Math.max(0, stop - car.distance) : Infinity;
        for (const other of this.cars) {
          if (other === car || other.lane !== car.lane) continue;
          const distance = modulo(other.distance - car.distance, car.lane.length + 2 * ROAD_MARGIN);
          clearance = Math.min(clearance, Math.max(0, distance - car.halfLength - other.halfLength - 0.85));
        }
        const target = Math.min(car.cruise, Math.sqrt(clearance * 11));
        const speed = car.speed + Math.max(-9 * dt, Math.min(3.4 * dt, target - car.speed));
        car.speed = Math.min(speed, clearance / dt);
      }
    }
    for (const car of this.cars) {
      const { axis, center, direction, length } = car.lane;
      car.distance = modulo(car.distance + car.speed * dt + ROAD_MARGIN, length + 2 * ROAD_MARGIN) - ROAD_MARGIN;
      const forward = direction === 1 ? car.distance : length - car.distance;
      const x = axis === 'x' ? forward : center;
      const z = axis === 'z' ? forward : center;
      const floor = avenueSurfaceY(x, z);
      const ramp = (avenueSurfaceY(x + 1, z) - floor) * (x - Math.floor(x));
      car.model.position.set(x, floor + 0.86 + ramp, z);
      car.model.visible = forward > -car.halfLength && forward < length + car.halfLength;
    }
  }

  private updateGroundLights(dt: number, weather: Weather, time: TimeOfDay): void {
    const target = TRAFFIC_LIGHT_LEVEL[time] * (weather === 'rain' ? 1.19 : 1);
    this.groundLightLevel += (target - this.groundLightLevel) * (1 - Math.exp(-5 * dt));
    const trainY = VIADUCT.railY + 1;
    for (const [mesh, front, reach, alphaScale] of [
      [this.headlights, true, 2.9, 0.90],
      [this.taillights, false, 1.12, 0.52],
    ] as const) {
      mesh.material.opacity = this.groundLightLevel * alphaScale;
      mesh.visible = this.groundLightLevel > 0.005;
      if (!mesh.visible) continue;
      const place = (index: number, model: Object3D, nose: number, width: number, train: boolean): void => {
        if (!model.visible) {
          mesh.setMatrixAt(index, this.hiddenMatrix);
          return;
        }
        const transform = this.groundLightTransform;
        const yaw = model.rotation.y + (front ? 0 : Math.PI);
        const dx = Math.cos(yaw), dz = -Math.sin(yaw);
        const anchor = front ? nose - 0.05 : Math.max(0.2, nose - 0.16);
        const x = model.position.x + dx * anchor, z = model.position.z + dz * anchor;
        const floor = train ? trainY : avenueSurfaceY(x, z) + 0.86;
        // End the footprint at a road step or the world boundary so it cannot float over a lower deck.
        let length: number = reach;
        for (let d = 0; d <= reach + 0.2; d += 0.20) {
          const bx = x + dx * Math.min(d, reach), bz = z + dz * Math.min(d, reach);
          if (bx < 0 || bx >= WORLD_WIDTH || bz < 0 || bz >= WORLD_DEPTH
            || (!train && avenueSurfaceY(bx, bz) + 0.86 !== floor)) {
            length = Math.max(0, d - 0.20);
            break;
          }
        }
        if (length < 0.24) {
          mesh.setMatrixAt(index, this.hiddenMatrix);
          return;
        }
        transform.position.set(x + dx * length / 2, floor + 0.04, z + dz * length / 2);
        transform.rotation.y = yaw;
        transform.scale.set(length, 1, width);
        transform.updateMatrix();
        mesh.setMatrixAt(index, transform.matrix);
      };
      this.cars.forEach(({ model, halfLength }, index) => place(index, model, halfLength, front ? 2.15 : 1.38, false));
      this.trains.forEach(({ cars }, index) => place(this.cars.length + index, cars[front ? 0 : TRAIN_CARS - 1],
        3.38, front ? 2.6 : 2.1, true));
      mesh.instanceMatrix.needsUpdate = true;
    }
  }

  private updatePedestrians(phase: number): void {
    for (const { model, legs, start, end, crossing, offset, duration } of this.pedestrians) {
      const walkTime = this.elapsed + offset;
      const trip = crossing ? Math.floor((this.elapsed + CYCLE_OFFSET) / CYCLE) : Math.floor(walkTime / duration);
      const progress = crossing ? Math.min(1, Math.max(0, (phase - SCRAMBLE_START - offset) / duration))
        : walkTime % duration / duration;
      const returning = trip % 2 !== 0;
      const t = returning ? 1 - progress : progress;
      const dir = returning ? -1 : 1;
      const dx = end[0] - start[0];
      const dz = end[1] - start[1];
      const step = progress > 0 && progress < 1 ? Math.sin(this.elapsed * (crossing ? 12 : 9) + offset) : 0;
      model.position.set(start[0] + dx * t, 2 + Math.abs(step) * 0.032, start[1] + dz * t);
      model.rotation.y = Math.atan2(dx * dir, dz * dir);
      legs[0].rotation.x = step * 0.54;
      legs[1].rotation.x = -step * 0.54;
    }
  }

  private updateBoats(): void {
    const center = (RIVER.minX + RIVER.maxX + 1) / 2;
    const radius = WORLD_DEPTH / 2 - 11;
    this.boats.forEach((boat, index) => {
      const angle = this.elapsed * (index === 0 ? 0.035 : 0.029) + index * Math.PI + 0.44;
      const x = center + (index === 0 ? -5 : 5) + 1.25 * Math.cos(angle);
      const z = WORLD_DEPTH / 2 + radius * Math.sin(angle);
      boat.position.set(x, RIVER.waterY + 0.84 + Math.sin(this.elapsed * 1.7 + index) * 0.035, z);
      boat.rotation.set(Math.sin(this.elapsed * 1.2 + index) * 0.027,
        Math.atan2(-radius * Math.cos(angle), -1.25 * Math.sin(angle)), 0);
    });
  }

  private updateFestivalAndSteam(time: TimeOfDay): void {
    const transform = this.particleTransform;
    const pool = ONSEN.pool;
    for (let i = 0; i < STEAM_COUNT; i++) {
      const { y, phase, speed, size } = this.particles[i];
      const progress = (y + this.elapsed * (0.07 + speed * 0.07)) % 1;
      const plume = (i % 9) * Math.PI * 2 / 9;
      const swell = Math.sin(Math.PI * progress);
      transform.position.set(pool.x + 0.5 + Math.cos(plume) * pool.rx * 0.43 + progress * 1.8,
        pool.waterY + 0.87 + progress * (2.8 + size),
        pool.z + 0.5 + Math.sin(plume) * pool.rz * 0.43 + 0.58 * Math.sin(phase + progress * 4));
      transform.rotation.set(phase, this.elapsed * 0.2 + phase, progress);
      transform.scale.set(swell * (0.23 + 0.55 * progress), swell * 0.15, swell * (0.19 + 0.52 * progress));
      transform.updateMatrix();
      this.steam.setMatrixAt(i, transform.matrix);
    }
    this.steam.instanceMatrix.needsUpdate = true;

    this.festival.visible = time === 'night';
    if (!this.festival.visible) return;
    for (let i = 0; i < FESTIVAL_COUNT; i++) {
      const { x, y, z, speed, phase, size } = this.particles[STEAM_COUNT + i];
      const progress = (y + this.elapsed * (0.04 + speed * 0.045)) % 1;
      const flicker = Math.sin(Math.PI * progress) * (0.68 + 0.32 * Math.sin(phase + this.elapsed * 3));
      transform.position.set(MATSURI.x + 0.5 + (x / WORLD_WIDTH - 0.5) * 22 + Math.sin(phase + progress * 3) * 1.7,
        5.5 + progress * (9.5 + 9 * size),
        MATSURI.z + 0.5 + (z / WORLD_DEPTH - 0.5) * 35 + progress * 1.5);
      transform.rotation.set(0.2, phase + progress, 0.17);
      transform.scale.setScalar(flicker * (i % 7 === 0 ? 0.29 : 0.12));
      transform.updateMatrix();
      this.festival.setMatrixAt(i, transform.matrix);
    }
    this.festival.instanceMatrix.needsUpdate = true;
  }

  private updateWeather(weather: Weather): void {
    this.petals.visible = weather === 'sakura';
    this.rain.visible = weather === 'rain';
    if (weather === 'clear') return;
    const raining = weather === 'rain';
    const mesh = raining ? this.rain : this.petals;
    const transform = this.particleTransform;
    const t = this.elapsed;
    for (let i = 0; i < mesh.count; i++) {
      const { x, y, z, speed, phase, size } = this.particles[i];
      if (raining) {
        const height = WORLD_HEIGHT + 6;
        transform.position.set(modulo(x + 1.8 * t, WORLD_WIDTH + 6) - 3, modulo(y * height - t * (15 + speed * 9), height) + 1.8, z);
        transform.rotation.set(0, 0, 0.13);
        transform.scale.set(0.025 + size * 0.025, 0.55 + size * 0.72, 0.027);
      } else {
        const height = i % 3 === 0 ? WORLD_HEIGHT : 25;
        transform.position.set(
          modulo(x + t * (0.42 + speed * 0.62) + Math.sin(t * 0.71 + phase) * 1.5, WORLD_WIDTH + 4) - 2,
          modulo(y * height - t * (0.60 + speed * 1.06), height) + 2,
          modulo(z + Math.cos(t * 0.63 + phase) * 1.25 + t * 0.11, WORLD_DEPTH + 4) - 2,
        );
        transform.rotation.set(t * 1.35 + phase, phase - t * 0.63, phase + t);
        transform.scale.set(0.10 + size * 0.16, 0.07 + size * 0.13, 0.025);
      }
      transform.updateMatrix();
      mesh.setMatrixAt(i, transform.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }
}
