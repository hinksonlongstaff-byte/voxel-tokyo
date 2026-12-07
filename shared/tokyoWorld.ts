import { Block } from './blocks.js';
import type { BlockId } from './blocks.js';

export const WORLD_WIDTH = 288;
export const WORLD_HEIGHT = 80;
export const WORLD_DEPTH = 288;
export const WORLD_VOLUME = WORLD_WIDTH * WORLD_HEIGHT * WORLD_DEPTH;
export const WORLD_DIMENSIONS = { width: WORLD_WIDTH, height: WORLD_HEIGHT, depth: WORLD_DEPTH } as const;
export const CHUNK_SIZE = 16;
export const CHUNKS_X = WORLD_WIDTH / CHUNK_SIZE;
export const CHUNKS_Z = WORLD_DEPTH / CHUNK_SIZE;
export const CHUNK_COUNT = CHUNKS_X * CHUNKS_Z;

export interface VoxelPosition {
  x: number;
  y: number;
  z: number;
}

export const AVENUE = {
  min: 134, max: 153, center: 144, nearCrosswalk: 131, farCrosswalk: 156, nearStop: 129, farStop: 158, signalY: 6,
} as const;

const NORTH_OR_WEST_LANES = [AVENUE.min + 3.5, AVENUE.min + 7.5] as const;
const SOUTH_OR_EAST_LANES = [AVENUE.max - 6.5, AVENUE.max - 2.5] as const;

export const TRAFFIC_APPROACHES = [
  { axis: 'x', direction: 1, stop: AVENUE.nearStop, centers: NORTH_OR_WEST_LANES },
  { axis: 'x', direction: -1, stop: AVENUE.farStop, centers: SOUTH_OR_EAST_LANES },
  { axis: 'z', direction: 1, stop: AVENUE.nearStop, centers: SOUTH_OR_EAST_LANES },
  { axis: 'z', direction: -1, stop: AVENUE.farStop, centers: NORTH_OR_WEST_LANES },
] as const;

export interface DistrictBounds {
  readonly minX: number;
  readonly maxX: number;
  readonly minZ: number;
  readonly maxZ: number;
}

export const TOWER = {
  x: 62, z: 72, mainDeckY: 34, topDeckY: 54, top: 74,
  minX: 29, maxX: 89, minZ: 39, maxZ: 106,
} as const;
export const SHIBUYA = {
  hachiko: { x: 123, z: 164 },
  media: { x: 157, z: 110, width: 16, depth: 16, roofY: 42 },
  lots: [
    { minX: 92, maxX: 131, minZ: 27, maxZ: 130 },
    { minX: 156, maxX: 175, minZ: 27, maxZ: 128 },
    { minX: 92, maxX: 131, minZ: 156, maxZ: 175 },
    { minX: 156, maxX: 196, minZ: 156, maxZ: 166 },
    { minX: 198, maxX: 248, minZ: 156, maxZ: 193 },
  ],
} as const;
export const ASAKUSA = {
  minX: 178, maxX: 246, minZ: 36, maxZ: 122,
  axisX: 212, gateZ: 115, gateEaveY: 13, pagodaZ: 57,
  tiers: [
    { y: 5, radius: 10, eave: 11, rise: 4 },
    { y: 13, radius: 8, eave: 19, rise: 4 },
    { y: 21, radius: 7, eave: 27, rise: 4 },
    { y: 29, radius: 6, eave: 35, rise: 3 },
    { y: 37, radius: 4, eave: 42, rise: 3 },
  ],
  finialTop: 49,
} as const;
export const MATSURI = {
  minX: 158, maxX: 194, minZ: 168, maxZ: 236,
  x: 176, z: 202, stageY: 6,
  stallX: [161, 185], stallZ: [175, 186, 213, 224],
} as const;
export const ONSEN = {
  minX: 12, maxX: 84, minZ: 204, maxZ: 276,
  entrance: { x: 38, z: 260, eave: 8 },
  pool: { x: 65, z: 231, rx: 10, rz: 8, waterY: 1 },
  garden: { minX: 55, maxX: 78, minZ: 251, maxZ: 269 },
  bamboo: { minX: 17, maxX: 45, minZ: 209, maxZ: 222 },
} as const;
export const HANAMACHI = {
  minX: 14, maxX: 87, minZ: 158, maxZ: 198,
  brookZ: 177, walkZ: 181,
} as const;
export const ALLEY = { minX: 99, maxX: 122, minZ: 179, maxZ: 195, z: 187 } as const;
export const SHRINE = {
  minX: 88, maxX: 130, minZ: 204, maxZ: 278,
  x: 107, z: 257, frontZ: 253, gates: [211, 217, 223, 229, 235, 241, 247],
  lanterns: [214, 220, 226, 232, 238, 244],
  pond: { x: 123, z: 263 },
} as const;
export const CASTLE = {
  minX: 198, maxX: 248, minZ: 202, maxZ: 276,
  x: 225, z: 239,
  tiers: [
    { y: 11, radius: 10, eave: 18, rise: 5 },
    { y: 21, radius: 8, eave: 27, rise: 4 },
    { y: 30, radius: 6, eave: 35, rise: 4 },
  ],
} as const;
export const DISTRICTS: Readonly<Record<string, readonly DistrictBounds[]>> = {
  shibuya: SHIBUYA.lots, tower: [TOWER], asakusa: [ASAKUSA], matsuri: [MATSURI],
  onsen: [ONSEN], hanamachi: [HANAMACHI],
  alley: [{ ...ALLEY, minX: ALLEY.minX - 2, maxX: ALLEY.maxX + 2 }],
  shrine: [SHRINE], castle: [CASTLE],
};
export const VIADUCT = {
  minZ: 8, maxZ: 22, deckY: 13, railY: 14,
  tracks: [{ z: 11.5, rails: [10, 12] }, { z: 19.5, rails: [18, 20] }],
  station: { minX: 124, maxX: 164, minZ: 14, maxZ: 16, canopyY: 20 },
  piers: [2, 20, 39, 58, 77, 96, 115, 131, 156, 176, 195, 214, 233, 250, 281, 286],
} as const;
export const RIVER = {
  minX: 256, maxX: 278, waterY: 0, bankX: 255, promenadeX: 252,
  bridge: { minZ: AVENUE.min, maxZ: AVENUE.max, firstRiseX: 249, secondRiseX: 252, archStartX: 254, deckY: 3 },
  taikobashi: { minX: 249, maxX: 284, minZ: 196, maxZ: 206, centerZ: 201 },
  streamerPosts: [173, 183, 215, 225],
} as const;

export const SPAWN = { x: 130.5, y: 2, z: 156.5, yaw: Math.atan2(-13.5, 12.5) } as const;

export const FERRIS_WHEEL = {
  x: 283, z: 78, hubY: 22, radius: 13, minX: 280, maxX: 286, minZ: 63, maxZ: 93,
} as const;
export const HERITAGE_HALL = {
  minX: 34, maxX: 54, minZ: 115, maxZ: 129, domeX: [39, 49], domeZ: 121, top: 16,
} as const;

export const SECONDARY_STREETS: readonly (DistrictBounds & { readonly axis: 'x' | 'z' })[] = [
  { axis: 'z', minX: 23, maxX: 27, minZ: 25, maxZ: 133 },
  { axis: 'x', minX: 0, maxX: 91, minZ: 107, maxZ: 111 },
  { axis: 'z', minX: 243, maxX: 247, minZ: 25, maxZ: 130 },
  { axis: 'z', minX: 89, maxX: 93, minZ: 155, maxZ: 203 },
  { axis: 'x', minX: 0, maxX: 133, minZ: 199, maxZ: 203 },
  { axis: 'x', minX: 195, maxX: 246, minZ: 195, maxZ: 199 },
  { axis: 'x', minX: 154, maxX: 197, minZ: 238, maxZ: 242 },
  { axis: 'z', minX: 193, maxX: 197, minZ: 237, maxZ: 287 },
];

type Tree = readonly [x: number, crown: number, z: number];
export const SCULPTED_SAKURA: readonly Tree[] = [
  [94, 6, 211], [95, 8, 224], [95, 7, 241], [95, 8, 254], [96, 7, 269], [106, 7, 273],
  [122, 6, 210], [123, 7, 223], [124, 7, 236], [123, 8, 272],
  ...[33, 64, 94, 117, 169, 232, 269].map((z): Tree => [RIVER.promenadeX, 6 + z % 2, z]),
];
export const ALLEY_VENDING = [
  [ALLEY.minX + 7, ALLEY.z - 2, 1], [ALLEY.minX + 15, ALLEY.z + 3, -1], [ALLEY.maxX, ALLEY.z - 2, 1],
] as const;

export function isInsideWorld(x: number, y: number, z: number): boolean {
  return Number.isInteger(x) && x >= 0 && x < WORLD_WIDTH
    && Number.isInteger(y) && y >= 0 && y < WORLD_HEIGHT
    && Number.isInteger(z) && z >= 0 && z < WORLD_DEPTH;
}

export function voxelIndex(x: number, y: number, z: number): number {
  return x + WORLD_WIDTH * (z + WORLD_DEPTH * y);
}

export function readVoxel(world: Uint8Array, x: number, y: number, z: number): BlockId {
  if (x < 0 || x >= WORLD_WIDTH || y < 0 || y >= WORLD_HEIGHT || z < 0 || z >= WORLD_DEPTH) {
    return Block.Air;
  }
  return (world[voxelIndex(x, y, z)] ?? Block.Air) as BlockId;
}

export function avenueSurfaceY(x: number, z: number): number {
  const { bridge } = RIVER;
  if (z < bridge.minZ || z >= bridge.maxZ + 1 || x < bridge.firstRiseX) return 1;
  if (x >= RIVER.maxX + 6) return 1;
  return x < bridge.secondRiseX || x >= RIVER.maxX + 3 ? 2 : bridge.deckY;
}

function hash(x: number, y: number, z: number): number {
  let value = Math.imul(x + 1, 73856093) ^ Math.imul(y + 1, 19349663) ^ Math.imul(z + 1, 83492791);
  value = Math.imul(value ^ (value >>> 16), 2246822519);
  return (value ^ (value >>> 13)) >>> 0;
}

type Put = (x: number, y: number, z: number, block: BlockId) => void;

function fill(put: Put, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, block: BlockId): void {
  for (let y = y0; y <= y1; y++) {
    for (let z = z0; z <= z1; z++) {
      for (let x = x0; x <= x1; x++) put(x, y, z, block);
    }
  }
}

function roadBlock(x: number, z: number, northSouth: boolean, eastWest: boolean): BlockId {
  const { min, max, center, nearCrosswalk, farCrosswalk, nearStop, farStop } = AVENUE;
  if (northSouth && eastWest) {
    const sum = x + z;
    const difference = x - z;
    const descending = Math.abs(difference) <= 2 && (sum - 2 * min) % 8 < 4;
    const ascending = Math.abs(sum - min - max) <= 2 && (difference + max - min) % 8 < 4;
    return descending || ascending ? Block.CrosswalkWhite : Block.Asphalt;
  }
  const along = northSouth ? z : x;
  const across = northSouth ? x : z;
  const crosswalk = (Math.abs(along - nearCrosswalk) <= 1 || Math.abs(along - farCrosswalk) <= 1) && (across - min) % 4 < 2;
  const approachesFromNear = northSouth ? across >= center : across < center;
  const stopLine = along === (approachesFromNear ? nearStop : farStop);
  const laneDash = (across === center - 1 && along % 10 < 4)
    || ((across === min + 5 || across === max - 5) && along % 12 < 3);
  return crosswalk || stopLine || laneDash ? Block.CrosswalkWhite : Block.Asphalt;
}

function layStreets(put: Put): void {
  const { min, max, nearCrosswalk, farCrosswalk } = AVENUE;
  fill(put, 0, 0, 0, RIVER.bankX, 0, WORLD_DEPTH - 1, Block.DarkSteel);
  fill(put, RIVER.maxX + 1, 0, 0, WORLD_WIDTH - 1, 0, WORLD_DEPTH - 1, Block.Concrete);
  fill(put, RIVER.minX, RIVER.waterY, 0, RIVER.maxX, RIVER.waterY, WORLD_DEPTH - 1, Block.Water);

  for (let z = 0; z < WORLD_DEPTH; z++) {
    for (let x = 0; x < WORLD_WIDTH; x++) {
      const northSouth = x >= min && x <= max;
      const eastWest = z >= min && z <= max;
      const overWater = x >= RIVER.minX && x <= RIVER.maxX;
      if (overWater && !eastWest) continue;

      let paving: BlockId = x === RIVER.bankX || x > RIVER.maxX ? Block.Concrete : Block.SidewalkTile;
      const y = avenueSurfaceY(x, z);
      if (northSouth || eastWest) {
        paving = eastWest && x >= RIVER.bridge.firstRiseX && (z <= min + 1 || z >= max - 1)
          ? Block.SidewalkTile : roadBlock(x, z, northSouth, eastWest);
        if (!overWater) fill(put, x, 1, z, x, y - 1, z, Block.Concrete);
      } else {
        const alongXCrosswalk = Math.abs(x - nearCrosswalk) <= 1 || Math.abs(x - farCrosswalk) <= 1;
        const alongZCrosswalk = Math.abs(z - nearCrosswalk) <= 1 || Math.abs(z - farCrosswalk) <= 1;
        if (x === min - 2 || x === max + 2 || z === min - 2 || z === max + 2
          || (alongXCrosswalk && (z === min - 1 || z === max + 1))
          || (alongZCrosswalk && (x === min - 1 || x === max + 1))) paving = Block.TactileYellow;
      }
      put(x, y, z, paving);
    }
  }
}

function buildStreetFurniture(put: Put): void {
  for (const { axis, stop, centers } of TRAFFIC_APPROACHES) {
    const set = (across: number, y: number, block: BlockId): void => {
      if (axis === 'x') put(stop, y, across, block);
      else put(across, y, stop, block);
    };
    for (let across = AVENUE.min - 2; across <= AVENUE.max + 2; across++) {
      set(across, AVENUE.signalY + 1, Block.DarkSteel);
    }
    for (const across of [AVENUE.min - 2, AVENUE.max + 2]) {
      set(across, 2, Block.Concrete);
      for (let y = 3; y <= AVENUE.signalY; y++) set(across, y, Block.DarkSteel);
    }
    for (const center of centers) set(Math.floor(center), AVENUE.signalY, Block.DarkSteel);
  }

  const lamps: number[][] = [];
  for (const along of [31, 60, 91, 115, 170, 198, 229, 261]) {
    lamps.push([AVENUE.min - 1, along, 1, 0], [AVENUE.max + 1, along, -1, 0]);
    if (along < RIVER.bridge.firstRiseX) lamps.push([along, AVENUE.min - 1, 0, 1], [along, AVENUE.max + 1, 0, -1]);
  }
  for (const [x, z, dx, dz] of lamps) {
    put(x, 2, z, Block.Concrete);
    fill(put, x, 3, z, x, 6, z, Block.DarkSteel);
    put(x + dx, 6, z + dz, Block.DarkSteel);
    put(x + 2 * dx, 6, z + 2 * dz, Block.NeonGold);
  }
}

function buildFootTown(put: Put): void {
  const { x, z } = TOWER;
  fill(put, x - 15, 1, z - 15, x + 15, 1, z + 15, Block.Concrete);
  fill(put, x - 11, 2, z - 10, x + 11, 2, z + 10, Block.Concrete);
  for (let y = 3; y <= 8; y++) {
    for (let dz = -10; dz <= 10; dz++) {
      for (let dx = -11; dx <= 11; dx++) {
        const side = Math.abs(dx) === 11;
        if (!side && Math.abs(dz) !== 10) continue;
        if (dz === 10 && Math.abs(dx) <= 2 && y <= 5) continue;
        const column = side ? dz + 10 : dx + 11;
        const block = y === 6 || column % 4 === 0 ? Block.TowerWhite
          : y < 6 ? Block.ShojiWall : (column % 3 === 0 ? Block.CoolWindow : Block.GlassTower);
        put(x + dx, y, z + dz, block);
      }
    }
  }
  fill(put, x - 12, 9, z - 11, x + 12, 9, z + 11, Block.DarkSteel);
  for (const side of [-1, 1]) {
    fill(put, x - 11, 10, z + side * 10, x + 11, 10, z + side * 10, Block.TowerWhite);
    fill(put, x + side * 11, 10, z - 10, x + side * 11, 10, z + 10, Block.TowerWhite);
  }
  fill(put, x - 5, 2, z + 10, x + 5, 2, z + 12, Block.SidewalkTile);
  fill(put, x - 5, 6, z + 10, x + 5, 6, z + 12, Block.TowerRed);
  fill(put, x - 3, 6, z + 13, x + 3, 6, z + 13, Block.NeonGold);
  for (const directionX of [-1, 1]) {
    for (const directionZ of [-1, 1]) {
      const footX = x + 13 * directionX;
      const footZ = z + 13 * directionZ;
      fill(put, footX - 1, 2, footZ - 1, footX + 1, 2, footZ + 1, Block.DarkSteel);
    }
  }
}

function buildTowerDeck(put: Put, floor: number, radius: number, storeys: number): void {
  const { x, z } = TOWER;
  const roof = floor + storeys * 3 + Number(storeys === 1);
  for (let dz = -radius; dz <= radius; dz++) {
    for (let dx = -radius; dx <= radius; dx++) {
      if (Math.abs(dx) === radius && Math.abs(dz) === radius) continue;
      const rim = Math.max(Math.abs(dx), Math.abs(dz)) === radius;
      const column = Math.abs(dx) === radius ? dz : dx;
      put(x + dx, floor, z + dz, Block.TowerWhite);
      put(x + dx, roof, z + dz, Block.TowerRed);
      for (let y = floor + 1; y < roof; y++) {
        if (storeys === 2 && y === floor + 3) put(x + dx, y, z + dz, Block.DarkSteel);
        else if (rim) {
          put(x + dx, y, z + dz, Math.abs(column) % 4 === 2 ? Block.DarkSteel
            : y >= floor + 4 ? Block.CoolWindow : Block.WarmWindow);
        }
      }
    }
  }
  fill(put, x - 1, floor + 1, z - 1, x + 1, roof, z + 1, Block.DarkSteel);
}

function buildTower(put: Put): void {
  const { x, z, mainDeckY, topDeckY, top } = TOWER;
  const spanAt = (y: number): number => Math.max(1, Math.round(1 + 12 * (1 - (y - 3) / 57) ** 1.52));
  const bandAt = (y: number): BlockId => Math.floor((y - 3) / 7) % 2 === 0 ? Block.TowerRed : Block.TowerWhite;
  const archOffset = (y: number): number => Math.round(spanAt(y) * (1 - ((y - 9) / 14) ** 1.65));
  buildFootTown(put);

  for (let y = 3; y <= 60; y++) {
    const span = spanAt(y);
    const previousSpan = spanAt(Math.max(3, y - 1));
    const block = bandAt(y);
    for (const side of [-1, 1]) {
      for (const corner of [-1, 1]) {
        const currentX = x + side * span;
        const previousX = x + side * previousSpan;
        const currentZ = z + corner * span;
        const previousZ = z + corner * previousSpan;
        fill(put, Math.min(currentX, previousX), y, Math.min(currentZ, previousZ),
          Math.max(currentX, previousX), y, Math.max(currentZ, previousZ), block);
        if (y < 18) put(x + side * (span - 1), y, currentZ, block);
      }

      if (y < 9) continue;
      const phase = (y - 23) % 7;
      if (y >= 23 && phase === 0) {
        fill(put, x - span, y, z + side * span, x + span, y, z + side * span, block);
        fill(put, x + side * span, y, z - span, x + side * span, y, z + span, block);
        continue;
      }
      const offset = y < 23 ? archOffset(y) : Math.round(span * (1 - 2 * phase / 7));
      const previousOffset = y < 23 ? archOffset(Math.max(9, y - 1))
        : Math.round(previousSpan * (1 - 2 * (phase - 1) / 7));
      for (const brace of [-1, 1]) {
        const low = Math.min(offset * brace, previousOffset * brace);
        const high = Math.max(offset * brace, previousOffset * brace);
        fill(put, x + low, y, z + side * span, x + high, y, z + side * span, block);
        fill(put, x + side * span, y, z + low, x + side * span, y, z + high, block);
      }
    }
  }

  buildTowerDeck(put, mainDeckY, 8, 2);
  buildTowerDeck(put, topDeckY, 4, 1);
  for (let y = 59; y <= top; y++) put(x, y, z, Math.floor((y - 59) / 3) % 2 === 0 ? Block.TowerRed : Block.TowerWhite);
  for (const y of [59, 60, 63, 67]) {
    for (const side of [-1, 1]) {
      put(x + side, y, z, Block.TowerWhite);
      put(x, y, z + side, Block.TowerWhite);
    }
  }
  put(x, top, z, Block.TowerRed);
}

function buildHachikoPlaza(put: Put): void {
  const { x, z } = SHIBUYA.hachiko;
  fill(put, x - 8, 1, z - 4, x + 4, 1, z + 7, Block.SidewalkTile);
  fill(put, x - 4, 2, z - 3, x + 3, 2, z + 3, Block.Concrete);
  fill(put, x - 3, 3, z - 2, x + 2, 3, z + 2, Block.DarkSteel);
  put(x + 3, 3, z, Block.TrackRail);
  fill(put, x - 2, 4, z - 1, x + 1, 5, z + 1, Block.Wood);
  fill(put, x, 4, z - 1, x + 2, 6, z + 1, Block.Wood);
  fill(put, x + 2, 4, z, x + 2, 6, z, Block.TowerWhite);
  fill(put, x + 1, 7, z - 1, x + 2, 8, z + 1, Block.Wood);
  put(x + 3, 7, z, Block.TowerWhite);
  put(x + 4, 7, z, Block.DarkSteel);
  for (const side of [-1, 1]) {
    put(x + 1, 9, z + side, Block.ToriiVermilion);
    put(x + 2, 8, z + side, Block.DarkSteel);
    put(x + 2, 4, z + side, Block.Wood);
  }
  fill(put, x - 3, 4, z + 1, x - 3, 6, z + 1, Block.Wood);
  put(x - 2, 6, z + 1, Block.ToriiVermilion);
  for (const benchX of [x - 7, x + 2]) {
    fill(put, benchX, 2, z + 6, benchX + 2, 2, z + 6, Block.Wood);
    put(benchX, 2, z + 7, Block.DarkSteel);
    put(benchX + 2, 2, z + 7, Block.DarkSteel);
  }
}

function buildMediaTower(put: Put): void {
  const { x: x0, z: z0, width, depth, roofY } = SHIBUYA.media;
  const x1 = x0 + width - 1;
  const z1 = z0 + depth - 1;
  for (let y = 2; y <= roofY; y++) {
    const inset = y >= 31 ? 2 : y >= 24 ? 1 : 0;
    const radius = 4 - inset;
    const inside = (x: number, z: number): boolean => {
      const dx = Math.max(x0 + inset + radius - x, x - (x1 - inset - radius), 0);
      const dz = Math.max(z0 + inset + radius - z, z - (z1 - inset - radius), 0);
      return dx * dx + dz * dz <= radius * radius;
    };
    const slab = y === 2 || y === 23 || y === 30 || y === roofY;
    for (let z = z0 + inset; z <= z1 - inset; z++) {
      for (let x = x0 + inset; x <= x1 - inset; x++) {
        if (!inside(x, z)) continue;
        if (slab) {
          put(x, y, z, Block.DarkSteel);
          continue;
        }
        const south = !inside(x, z + 1);
        const west = !inside(x - 1, z);
        const north = !inside(x, z - 1);
        const east = !inside(x + 1, z);
        if (!south && !west && !north && !east) continue;
        const column = south || north ? x - x0 : z - z0;
        const block = column % 4 === 0 || y % 5 === 3 ? Block.DarkSteel
          : (y + column) % 5 < 2 ? Block.CoolWindow : Block.GlassTower;
        put(x, y, z, block);
        if (south && y >= 9 && y <= 21) {
          const frame = y === 9 || y === 21 || column === 0 || column === width - 1;
          const color = y >= 17 ? Block.NeonPink : column < 5 ? Block.NeonGold : column < 10 ? Block.NeonCyan : Block.NeonEmerald;
          put(x, y, z + 1, frame ? Block.DarkSteel : color);
        }
        if (west && z >= z0 + 3 && z <= z1 - 2 && y >= 7 && y <= 19) {
          const frame = y === 7 || y === 19 || z === z0 + 3 || z === z1 - 2;
          put(x - 1, y, z, frame ? Block.DarkSteel : (y < 12 ? Block.NeonPink : Block.NeonCyan));
        }
      }
    }
  }
  fill(put, x0 + 5, roofY + 1, z0 + 5, x0 + 10, roofY + 2, z0 + 9, Block.DarkSteel);
  fill(put, x0 + 5, roofY + 2, z0 + 9, x0 + 10, roofY + 2, z0 + 9, Block.NeonEmerald);
  put(x0 + 8, roofY + 3, z0 + 7, Block.LanternRed);
}

type NeonBlock = typeof Block.NeonPink | typeof Block.NeonCyan | typeof Block.NeonGold | typeof Block.NeonEmerald;
type Front = 'south' | 'north' | 'west' | 'east';
type OfficeLot = readonly [
  x: number, z: number, width: number, depth: number, height: number,
  neon: NeonBlock, front: Front, roof: 'helipad' | 'tank' | 'hvac',
];

const OFFICE_SITES = [
  ...[28, 43, 58, 73, 88].flatMap((z) => [[95, z, 13, 11], [114, z + 3, 14, 11]]),
  ...[28, 66].map((z) => [158, z, 15, 15]),
  [158, 157, 10, 8], [171, 157, 10, 8], [184, 157, 11, 8],
  ...[199, 211, 223].map((x) => [x, 157, 10, 12]),
  ...[28, 43, 58, 73].map((z) => [2, z, 9, 12]),
  ...[28, 43, 58].map((z) => [12, z, 9, 12]),
];
const OFFICE_NEON = [Block.NeonCyan, Block.NeonPink, Block.NeonGold, Block.NeonEmerald] as const;
const OFFICE_EQUIPMENT = ['tank', 'hvac', 'helipad', 'hvac'] as const;
export const OFFICE_LOTS: readonly OfficeLot[] = OFFICE_SITES.map(([x, z, width, depth], i): OfficeLot => [
  x, z, width, depth, i === 0 ? 20 : i === 1 ? 58 : 23 + (i * 13) % 35,
  OFFICE_NEON[i % OFFICE_NEON.length], z === 157 ? 'north' : x === 158 ? 'west' : 'east',
  OFFICE_EQUIPMENT[i % OFFICE_EQUIPMENT.length],
]);

function buildOffice(put: Put, lot: OfficeLot): void {
  const [x0, z0, width, depth, height, neon, front, equipment] = lot;
  const x1 = x0 + width - 1;
  const z1 = z0 + depth - 1;
  const roof = height + 1;
  const setbackY = Math.floor(height * 0.70);
  const hasSetback = width >= 7 && depth >= 7;
  const rimInset = Number(hasSetback);
  for (let y = 2; y <= roof; y++) {
    const inset = hasSetback && y > setbackY ? 1 : 0;
    const slab = y === 2 || y === roof || (hasSetback && y === setbackY);
    const floor = Math.floor((y - 3) / 4);
    for (let z = z0 + inset; z <= z1 - inset; z++) {
      for (let x = x0 + inset; x <= x1 - inset; x++) {
        const edgeX = x === x0 + inset || x === x1 - inset;
        const edgeZ = z === z0 + inset || z === z1 - inset;
        if (slab) {
          put(x, y, z, y === roof ? Block.DarkSteel : Block.Concrete);
        } else if (edgeX || edgeZ) {
          const column = edgeX ? z - z0 - inset : x - x0 - inset;
          const room = hash(edgeX ? x : Math.floor(x / 2), floor, edgeZ ? z : Math.floor(z / 2)) % 11;
          const block = (edgeX && edgeZ) || (y - 3) % 4 === 3 ? Block.Concrete
            : column % 4 === 0 ? Block.DarkSteel
            : y <= 4 ? Block.ShojiWall
            : room < 7 ? (floor % 2 === 0 ? Block.WarmWindow : Block.CoolWindow) : Block.GlassTower;
          put(x, y, z, block);
        }
      }
    }
  }

  const left = x0 + rimInset;
  const right = x1 - rimInset;
  const north = z0 + rimInset;
  const south = z1 - rimInset;
  for (const z of [north, south]) fill(put, left, roof + 1, z, right, roof + 1, z, Block.Concrete);
  for (const x of [left, right]) fill(put, x, roof + 1, north, x, roof + 1, south, Block.Concrete);

  if (equipment === 'helipad') {
    const cx = Math.floor((x0 + x1) / 2);
    const cz = Math.floor((z0 + z1) / 2);
    for (const x of [cx - 2, cx + 2]) fill(put, x, roof, cz - 2, x, roof, cz + 2, Block.CrosswalkWhite);
    fill(put, cx - 2, roof, cz, cx + 2, roof, cz, Block.CrosswalkWhite);
    for (const x of [left, right]) {
      for (const z of [north, south]) put(x, roof + 2, z, Block.NeonCyan);
    }
  } else if (equipment === 'tank') {
    fill(put, left + 1, roof + 1, north + 1, left + 3, roof + 1, north + 2, Block.DarkSteel);
    fill(put, left + 1, roof + 2, north + 1, left + 3, roof + 3, north + 2, Block.Concrete);
    fill(put, left + 1, roof + 4, north + 1, left + 3, roof + 4, north + 2, Block.TrackRail);
  } else {
    for (const z of [north + 1, north + 3]) {
      fill(put, left + 1, roof + 1, z, left + 2, roof + 1, z, Block.DarkSteel);
      fill(put, left + 1, roof + 2, z, left + 2, roof + 2, z, Block.TrackRail);
    }
  }
  fill(put, right - 1, roof + 1, south - 1, right - 1, roof + 3, south - 1, Block.DarkSteel);
  put(right - 1, roof + 4, south - 1, Block.LanternRed);

  const lateral = front === 'east' || front === 'west';
  const signX = lateral ? (front === 'east' ? x1 : x0) : x0 + 2;
  const signZ = lateral ? z1 - 2 : front === 'south' ? z1 : z0;
  const signY = Math.floor(height / 2);
  const signTop = Math.min(setbackY - 1, signY + 6);
  for (let y = signY; y <= signTop; y++) {
    put(signX, y, signZ, y === signY || y === signTop ? Block.DarkSteel : neon);
    if (y % 2 === 0) put(signX + Number(!lateral), y, signZ + Number(lateral), neon);
  }
}

function buildKawaraRoof(
  put: Put, x0: number, z0: number, x1: number, z1: number, eaveY: number, ridgeRise: number, ornate = false,
): void {
  const overhang = ornate ? 2 : 1;
  const north = z0 - overhang;
  const south = z1 + overhang;
  const half = Math.floor((south - north) / 2);
  const riseAt = (d: number): number => Math.round(ridgeRise * (d / half) ** 1.6);
  for (let z = north; z <= south; z++) {
    const d = Math.min(z - north, south - z);
    const rise = riseAt(d);
    const left = x0 - overhang + Math.floor(rise / 2);
    const right = x1 + overhang - Math.floor(rise / 2);
    const y = eaveY + rise;
    fill(put, left, eaveY + riseAt(Math.max(0, d - 1)), z, right, y, z, Block.RoofTile);
    if (rise > 0 && z >= z0 && z <= z1) {
      fill(put, x0, eaveY, z, x0, y - 1, z, Block.Wood);
      fill(put, x1, eaveY, z, x1, y - 1, z, Block.Wood);
    }
    if (ornate && d <= 1) {
      put(left, y + 1, z, Block.RoofTile);
      put(right, y + 1, z, Block.RoofTile);
    }
    if (ornate && d === half) {
      fill(put, left, y + 1, z, right, y + 1, z, Block.NeonGold);
      put(left, y + 2, z, Block.NeonGold);
      put(right, y + 2, z, Block.NeonGold);
    }
  }
}

function buildIzakaya(put: Put, x0: number, z0: number, facing: 1 | -1, storeys: number, neon: NeonBlock): void {
  const x1 = x0 + 5;
  const z1 = z0 + 4;
  const front = facing === 1 ? z1 : z0;
  const eave = 5 + 2 * storeys;
  fill(put, x0, 2, z0, x1, 2, z1, Block.SidewalkTile);
  for (let y = 3; y < eave; y++) {
    for (let z = z0; z <= z1; z++) {
      for (let x = x0; x <= x1; x++) {
        const edgeX = x === x0 || x === x1;
        const edgeZ = z === z0 || z === z1;
        if (!edgeX && !edgeZ) continue;
        const door = z === front && x >= x0 + 2 && x <= x0 + 3 && y <= 4;
        if (door) continue;
        const window = !edgeX && y % 3 !== 2;
        put(x, y, z, window ? Block.ShojiWall : Block.Wood);
      }
    }
  }
  buildKawaraRoof(put, x0, z0, x1, z1, eave, 2);
  fill(put, x0, 6, front + facing, x1, 6, front + facing, Block.RoofTile);
  for (const x of [x0, x1]) put(x, 5, front + facing, Block.LanternRed);
  fill(put, x0 + 2, 7, front + facing, x0 + 3, 7, front + facing, neon);
}

function buildAlley(put: Put): void {
  const { minX, maxX, z } = ALLEY;
  fill(put, minX - 1, 1, z - 1, maxX + 2, 1, z + 2, Block.Concrete);
  for (const [index, neon] of [Block.NeonGold, Block.NeonPink, Block.NeonEmerald].entries()) {
    const x = minX + 1 + index * 8;
    buildIzakaya(put, x, z - 6, 1, 2 + (index % 2), neon);
    buildIzakaya(put, x, z + 3, -1, 3 - (index % 2), neon);
    let previousY = 9;
    for (let dz = -2; dz <= 3; dz++) {
      const y = 8 + Math.round((dz - 0.5) ** 2 / 4.5);
      fill(put, x + 3, Math.min(y, previousY), z + dz, x + 3, Math.max(y, previousY), z + dz, Block.DarkSteel);
      if (dz >= -1 && dz <= 2) put(x + 3, y - 1, z + dz, Block.LanternRed);
      previousY = y;
    }
  }
  for (const [x, vendZ, facing] of ALLEY_VENDING) {
    fill(put, x, 2, vendZ, x + 1, 4, vendZ, Block.DarkSteel);
    put(x, 3, vendZ + facing, Block.CoolWindow);
    put(x + 1, 3, vendZ + facing, Block.NeonGold);
    fill(put, x, 4, vendZ, x + 1, 4, vendZ, Block.NeonCyan);
  }
}

function buildSakura(put: Put, x: number, z: number, crown: number): void {
  put(x, 1, z, Block.Grass);
  for (const [ox, oy, oz, radius, height] of [[0, 0, 0, 3, 2], [-2, 0, 1, 2, 2], [2, 1, 0, 2, 2], [0, 1, -2, 2, 2], [0, 2, 1, 2, 1]]) {
    for (let dz = -radius; dz <= radius; dz++) {
      for (let dy = -height; dy <= height; dy++) {
        for (let dx = -radius; dx <= radius; dx++) {
          const distance = (dx * dx + dz * dz) / (radius * radius) + dy * dy / (height * height);
          const bx = x + ox + dx;
          const by = crown + oy + dy;
          const bz = z + oz + dz;
          const variation = hash(bx, by, bz) % 10;
          if (distance > 1.12 || (distance > 0.78 && variation < 2)) continue;
          put(bx, by, bz, (by >= crown && variation > 2) || variation === 9 ? Block.SakuraLight : Block.SakuraLeaves);
        }
      }
    }
  }
  fill(put, x, 2, z, x, crown, z, Block.Wood);
  put(x - 1, crown - 2, z, Block.Wood);
  put(x - 2, crown - 1, z + 1, Block.Wood);
  put(x + 1, crown - 1, z, Block.Wood);
  put(x + 2, crown, z, Block.Wood);
  put(x, crown - 1, z - 1, Block.Wood);
}

function buildTorii(put: Put, x: number, z: number, height: number): void {
  for (const side of [-1, 1]) {
    const pillarX = x + side * 4;
    put(pillarX, 2, z, Block.DarkSteel);
    fill(put, pillarX, 3, z, pillarX, height, z, Block.ToriiVermilion);
    put(pillarX + side, 3, z, Block.ToriiVermilion);
    put(x + side * 6, height + 1, z, Block.RoofTile);
    put(x + side * 6, height + 2, z, Block.RoofTile);
  }
  fill(put, x - 5, height - 2, z, x + 5, height - 2, z, Block.ToriiVermilion);
  fill(put, x - 5, height, z, x + 5, height, z, Block.ToriiVermilion);
  fill(put, x - 5, height + 1, z, x + 5, height + 1, z, Block.RoofTile);
  put(x, height - 1, z, Block.NeonGold);
}

function buildKoiPond(put: Put): void {
  const { x, z } = SHRINE.pond;
  for (let dz = -6; dz <= 6; dz++) {
    for (let dx = -5; dx <= 5; dx++) {
      const distance = dx * dx / 25 + dz * dz / 36;
      if (distance <= 1.12) put(x + dx, 1, z + dz, distance > 0.77 ? Block.Concrete : Block.Water);
    }
  }
  for (const [dx, dz] of [[-2, -2], [2, 3], [1, -3], [-1, 3]]) {
    put(x + dx, 0, z + dz, Block.TowerRed);
    put(x + dx, 0, z + dz + 1, Block.TowerWhite);
  }
  for (let dx = -5; dx <= 5; dx++) {
    const rise = Math.abs(dx) <= 1 ? 2 : Math.abs(dx) <= 3 ? 1 : 0;
    fill(put, x + dx, 2 + rise, z - 1, x + dx, 2 + rise, z + 1, Block.Wood);
    for (const side of [-1, 1]) {
      put(x + dx, 3 + rise, z + side, Block.ToriiVermilion);
      if (dx % 2 === 0) put(x + dx, 4 + rise, z + side, Block.Wood);
    }
  }
}

function buildShrineQuarter(put: Put): void {
  const { x, z, frontZ, gates } = SHRINE;
  fill(put, SHRINE.minX, 1, SHRINE.minZ, SHRINE.maxX, 1, SHRINE.maxZ, Block.Grass);
  fill(put, x - 2, 1, SHRINE.minZ, x + 2, 1, frontZ, Block.SidewalkTile);
  fill(put, x - 6, 1, frontZ - 3, SHRINE.maxX, 1, frontZ - 2, Block.SidewalkTile);
  for (const [index, gateZ] of gates.entries()) buildTorii(put, x, gateZ, index === 0 ? 9 : 8);

  for (const lanternX of [x - 8, x + 8]) {
    for (const lanternZ of SHRINE.lanterns) {
      put(lanternX, 2, lanternZ, Block.Concrete);
      put(lanternX, 3, lanternZ, Block.DarkSteel);
      put(lanternX, 4, lanternZ, Block.WarmWindow);
      put(lanternX, 5, lanternZ, Block.RoofTile);
    }
  }

  const x0 = x - 7;
  const x1 = x + 7;
  const z1 = z + 5;
  fill(put, x0 - 2, 2, frontZ - 1, x1 + 2, 3, z1 + 2, Block.Concrete);
  fill(put, x - 4, 2, frontZ - 4, x + 4, 2, frontZ - 1, Block.Concrete);
  fill(put, x - 4, 3, frontZ - 2, x + 4, 3, frontZ - 1, Block.SidewalkTile);
  fill(put, x0 - 1, 4, frontZ - 1, x1 + 1, 4, z1 + 1, Block.Wood);
  for (let y = 5; y <= 10; y++) {
    for (let bz = frontZ; bz <= z1; bz++) {
      for (let bx = x0; bx <= x1; bx++) {
        if (bx !== x0 && bx !== x1 && bz !== frontZ && bz !== z1) continue;
        const column = bz === frontZ || bz === z1 ? bx - x0 : bz - frontZ;
        const entry = bz === frontZ && Math.abs(bx - x) <= 1 && y <= 7;
        if (entry) continue;
        put(bx, y, bz, y === 10 || column % 4 === 0 ? Block.ToriiVermilion : Block.ShojiWall);
      }
    }
  }
  buildKawaraRoof(put, x0, frontZ, x1, z1, 11, 5, true);
  fill(put, x - 3, 9, frontZ - 1, x + 3, 9, frontZ - 1, Block.TrackRail);
  for (const side of [-1, 1]) {
    fill(put, x + side * 5, 5, frontZ - 1, x + side * 5, 10, frontZ - 1, Block.ToriiVermilion);
    put(x + side * 5, 8, frontZ - 2, Block.LanternRed);
  }

  buildKoiPond(put);
}

function buildGroveTree(put: Put, x: number, z: number, top: number, bamboo: boolean): void {
  put(x, 1, z, Block.Grass);
  fill(put, x, 2, z, x, top - 1, z, bamboo ? Block.BambooGreen : Block.Wood);
  for (let y = top - 4; y < top; y++) {
    const radius = bamboo || y >= top - 2 ? 1 : 2;
    fill(put, x - radius, y, z, x + radius, y, z, bamboo ? Block.BambooGreen : Block.Grass);
    fill(put, x, y, z - radius, x, y, z + radius, bamboo ? Block.BambooGreen : Block.Grass);
    if (radius === 2) fill(put, x - 1, y, z - 1, x + 1, y, z + 1, Block.Grass);
  }
  put(x, top, z, bamboo ? Block.BambooGreen : Block.Grass);
}

function buildShrineForest(put: Put): void {
  // The outer grove frames the torii path and leaves the pond and main hall open.
  for (const x of [SHRINE.minX + 3, SHRINE.maxX - 3]) {
    for (let z = SHRINE.minZ + 4; z <= SHRINE.frontZ - 8; z += 5) {
      buildGroveTree(put, x, z, 10 + hash(x, 0, z) % 4, z % 2 === 0);
    }
  }
  for (const x of [92, 99, 113, 120, 127]) buildGroveTree(put, x, SHRINE.maxZ - 3, 12, x % 2 === 0);
}

function buildViaduct(put: Put): void {
  const { minZ, maxZ, deckY, railY, tracks, station } = VIADUCT;
  const { piers } = VIADUCT;
  for (const x of piers) {
    fill(put, x - 1, 2, minZ + 3, x + 1, 2, maxZ - 3, Block.DarkSteel);
    fill(put, x, 3, minZ + 3, x, deckY - 2, maxZ - 3, Block.Concrete);
    fill(put, x - 1, deckY - 3, minZ + 2, x + 1, deckY - 1, maxZ - 2, Block.Concrete);
  }
  for (let i = 1; i < piers.length; i++) {
    const left = piers[i - 1];
    const right = piers[i];
    for (let x = left; x <= right; x++) {
      const t = 2 * (x - left) / (right - left) - 1;
      const underside = 7 + Math.round(5 * (1 - t * t));
      fill(put, x, underside, minZ + 2, x, deckY - 1, maxZ - 2, Block.Concrete);
      put(x, underside, minZ + 1, Block.DarkSteel);
      put(x, underside, maxZ - 1, Block.DarkSteel);
    }
  }
  fill(put, 0, deckY, minZ, WORLD_WIDTH - 1, deckY, maxZ, Block.Concrete);
  for (const z of [minZ, maxZ]) {
    fill(put, 0, deckY, z, WORLD_WIDTH - 1, deckY, z, Block.DarkSteel);
    fill(put, 0, railY, z, WORLD_WIDTH - 1, railY, z, Block.Concrete);
    for (let x = 3; x < WORLD_WIDTH; x += 7) put(x, railY, z, Block.NeonGold);
  }
  for (const { rails, z } of tracks) {
    for (let x = 0; x < WORLD_WIDTH; x += 2) fill(put, x, railY, rails[0] - 1, x, railY, rails[1] + 1, Block.DarkSteel);
    for (const railZ of rails) fill(put, 0, railY, railZ, WORLD_WIDTH - 1, railY, railZ, Block.TrackRail);
    fill(put, 0, 20, Math.floor(z), WORLD_WIDTH - 1, 20, Math.floor(z), Block.DarkSteel);
  }
  for (let x = 4; x < WORLD_WIDTH; x += 12) {
    for (const z of [minZ, maxZ]) fill(put, x, railY + 1, z, x, 21, z, Block.DarkSteel);
    fill(put, x, 21, minZ, x, 21, maxZ, Block.DarkSteel);
  }

  fill(put, station.minX, railY, station.minZ, station.maxX, railY, station.maxZ, Block.SidewalkTile);
  for (const z of [station.minZ, station.maxZ]) {
    fill(put, station.minX, railY, z, station.maxX, railY, z, Block.TactileYellow);
    fill(put, station.minX, station.canopyY, z, station.maxX, station.canopyY, z, Block.GlassTower);
  }
  fill(put, station.minX, station.canopyY + 1, station.minZ + 1, station.maxX, station.canopyY + 1, station.maxZ - 1, Block.GlassTower);
  for (let x = station.minX; x <= station.maxX; x += 6) {
    fill(put, x, railY + 1, station.minZ + 1, x, station.canopyY, station.minZ + 1, Block.DarkSteel);
    fill(put, x, station.canopyY + 1, station.minZ, x, station.canopyY + 1, station.maxZ, Block.DarkSteel);
    put(x + 1, station.canopyY - 1, station.minZ + 1, Block.CoolWindow);
    put(x + 2, station.canopyY - 2, station.maxZ, Block.NeonEmerald);
    fill(put, x + 1, railY + 1, station.minZ + 2, x + 3, railY + 1, station.minZ + 2, Block.Wood);
  }
  for (const x of [station.minX, station.maxX]) put(x, railY + 2, station.maxZ, Block.SignalGreen);
}

function buildRiverfront(put: Put): void {
  const { bankX, promenadeX, bridge } = RIVER;
  const landing = WORLD_WIDTH - 1;
  const { taikobashi } = RIVER;
  for (const [first, last] of [[0, bridge.minZ - 1], [bridge.maxZ + 1, taikobashi.minZ - 1], [taikobashi.maxZ + 1, WORLD_DEPTH - 1]]) {
    fill(put, promenadeX, 1, first, bankX - 1, 1, last, Block.SidewalkTile);
    for (const x of [bankX, landing]) {
      fill(put, x, 2, first, x, 2, last, Block.DarkSteel);
      for (let z = first + 4; z <= last; z += 6) {
        put(x, 2, z, Block.TowerWhite);
        put(x, 3, z, x === bankX ? Block.NeonCyan : Block.NeonGold);
      }
    }
  }


  for (const z of [bridge.minZ, bridge.maxZ]) {
    for (let x = bridge.secondRiseX; x <= landing; x++) {
      put(x, avenueSurfaceY(x, z) + 1, z, x % 3 === 0 ? Block.NeonCyan : Block.DarkSteel);
    }
  }
  const archY = (x: number): number => bridge.deckY + 1
    + Math.round(11 * Math.sin(Math.PI * (x - bridge.archStartX) / (landing - bridge.archStartX)));
  for (const z of [bridge.minZ + 1, bridge.maxZ - 1]) {
    for (let x = bridge.archStartX; x <= landing; x++) {
      const y = archY(x);
      const previousY = archY(Math.max(bridge.archStartX, x - 1));
      fill(put, x, Math.min(y, previousY), z, x, Math.max(y, previousY), z, Block.TowerWhite);
      if (x % 2 === 0) put(x, Math.max(y, previousY) + 1, z, Block.NeonCyan);
      if ((x - bridge.archStartX) % 4 === 0 && y > bridge.deckY + 2) {
        fill(put, x, bridge.deckY + 1, z, x, y - 1, z, Block.TrackRail);
        put(x, bridge.deckY + 1, z, Block.NeonGold);
      }
    }
  }
}


function buildShibaPark(put: Put): void {
  const { x, z, minX, minZ, maxX, maxZ } = TOWER;
  fill(put, minX, 1, minZ, maxX, 1, maxZ, Block.Grass);
  for (const walkX of [x - 18, x + 16]) fill(put, walkX, 1, minZ, walkX + 2, 1, maxZ, Block.SidewalkTile);
  for (const walkZ of [z - 18, z + 17]) fill(put, minX, 1, walkZ, maxX, 1, walkZ + 2, Block.SidewalkTile);
  for (const dx of [-25, 22]) {
    for (const dz of [-24, -6, 8, 26]) buildSakura(put, x + dx, z + dz, 6 + Math.abs(dz) % 3);
  }
  fill(put, x - 3, 1, z + 14, x + 3, 1, maxZ, Block.SidewalkTile);
  buildTower(put);
}

function buildMachiya(
  put: Put, x: number, z: number, width: number, depth: number, eave: number, front: 1 | -1,
): void {
  const right = x + width - 1;
  const back = z + depth - 1;
  const facade = front === 1 ? back : z;
  const door = x + Math.floor(width / 2);
  fill(put, x, 2, z, right, 2, back, Block.TatamiGold);
  for (let y = 3; y < eave; y++) for (let dz = z; dz <= back; dz++) for (let dx = x; dx <= right; dx++) {
    if (dx !== x && dx !== right && dz !== z && dz !== back) continue;
    if (dz === facade && Math.abs(dx - door) <= 1 && y <= 4) continue;
    const column = dz === z || dz === back ? dx - x : dz - z;
    const block = column % 4 === 0 || y % 5 === 2 ? Block.Wood
      : y < eave - 2 && (dz === z || dz === back) ? Block.ShojiWall : Block.PlasterWhite;
    put(dx, y, dz, block);
  }
  fill(put, x, 2, facade + front, right, 2, facade + front, Block.TatamiGold);
  fill(put, door - 1, 5, facade + front, door + 1, 5, facade + front, Block.BannerCrimson);
  put(door - 2, 5, facade + front, Block.LanternRed);
  put(door + 2, 5, facade + front, Block.LanternRed);
  buildKawaraRoof(put, x, z, right, back, eave, 3);
}

type KeepTier = { readonly y: number; readonly radius: number; readonly eave: number; readonly rise: number };
function buildKeepTier(put: Put, x: number, z: number, tier: KeepTier, plaster: boolean): void {
  const { y, radius: r, eave, rise } = tier;
  fill(put, x - r, y, z - r, x + r, y, z + r, Block.Wood);
  for (let h = y + 1; h < eave; h++) for (let d = -r; d <= r; d++) {
    const column = d % 4 === 0 || Math.abs(d) === r;
    const wall = h === eave - 1 ? Block.Wood
      : plaster ? (h >= y + 3 && h <= y + 4 && Math.abs(d) % 5 === 2 ? Block.ShojiWall : Block.PlasterWhite)
        : column ? Block.ToriiVermilion : h === y + 1 ? Block.PlasterWhite : Block.ShojiWall;
    for (const side of [-1, 1]) {
      put(x + d, h, z + side * r, wall);
      put(x + side * r, h, z + d, wall);
    }
  }
  buildKawaraRoof(put, x - r, z - r, x + r, z + r, eave, rise, true);
}

function buildAsakusa(put: Put): void {
  const { axisX: x, gateZ, gateEaveY, pagodaZ, tiers, finialTop } = ASAKUSA;
  fill(put, x - 5, 1, pagodaZ + 10, x + 5, 1, ASAKUSA.maxZ, Block.Concrete);
  fill(put, x - 16, 1, pagodaZ - 16, x + 16, 1, pagodaZ + 16, Block.SidewalkTile);
  for (const side of [-1, 1]) {
    const pillar = x + side * 8;
    fill(put, pillar - 1, 2, gateZ - 2, pillar + 1, 11, gateZ + 2, Block.ToriiVermilion);
    fill(put, pillar - 1, 2, gateZ - 2, pillar + 1, 3, gateZ + 2, Block.DarkSteel);
    fill(put, pillar - 3, 10, gateZ - 3, pillar + 3, 12, gateZ + 3, Block.Wood);
    put(x + side * 5, 8, gateZ + 2, Block.LanternRed);
    for (const z of [73, 83, 93, 103]) {
      const frontX = x + side * 8;
      const rotate: Put = (along, y, depth, block) => put(frontX + side * depth, y, z + along, block);
      buildMachiya(rotate, 0, 0, 8, 8, 7, -1);
    }
    for (const z of [46, 65, 87, 109]) buildSakura(put, x + side * 26, z, 6 + z % 3);
  }
  fill(put, x - 11, 11, gateZ - 3, x + 11, 12, gateZ + 3, Block.ToriiVermilion);
  buildKawaraRoof(put, x - 11, gateZ - 3, x + 11, gateZ + 3, gateEaveY, 4, true);
  for (let y = 5; y <= 10; y++) for (let dz = -1; dz <= 1; dz++) {
    const w = y === 5 || y === 10 ? 1 : 2;
    fill(put, x - w, y, gateZ + dz, x + w, y, gateZ + dz, Block.LanternRed);
  }
  put(x, 11, gateZ, Block.NeonGold);
  fill(put, x - 11, 2, pagodaZ - 11, x + 11, 4, pagodaZ + 11, Block.Concrete);
  for (const tier of tiers) buildKeepTier(put, x, pagodaZ, tier, false);
  fill(put, x, 45, pagodaZ, x, finialTop, pagodaZ, Block.NeonGold);
}

function buildMatsuri(put: Put): void {
  const { x, z, stageY, stallX, stallZ } = MATSURI;
  fill(put, MATSURI.minX, 1, MATSURI.minZ, MATSURI.maxX, 1, MATSURI.maxZ, Block.Concrete);
  fill(put, x - 5, 2, z - 5, x + 5, 2, z + 5, Block.Wood);
  fill(put, x - 4, stageY, z - 4, x + 4, stageY, z + 4, Block.TatamiGold);
  for (let step = 0; step <= 3; step++) fill(put, x - 1, stageY - step - 1, z + 5 + step,
    x + 1, stageY - step - 1, z + 5 + step, Block.Wood);
  for (const dx of [-4, 4]) for (const dz of [-4, 4]) {
    for (let y = 3; y < 13; y++) put(x + dx, y, z + dz, y % 4 < 2 ? Block.TowerWhite : Block.ToriiVermilion);
    put(x + dx, 10, z + dz + Math.sign(dz), Block.LanternRed);
  }
  fill(put, x - 2, 7, z - 1, x + 2, 9, z + 1, Block.Wood);
  fill(put, x - 2, 8, z + 2, x + 2, 9, z + 2, Block.PlasterWhite);
  buildKawaraRoof(put, x - 4, z - 4, x + 4, z + 4, 13, 3, true);
  for (const dx of [-1, 1]) for (const dz of [-1, 1]) {
    const endX = x + dx * 15;
    const endZ = z + dz * 9;
    fill(put, endX, 2, endZ, endX, 8, endZ, Block.Wood);
    for (let i = 2; i <= 14; i += 2) {
      put(x + dx * i, 14 - Math.round(i * 0.42), z + dz * Math.round(i * 9 / 15), Block.LanternRed);
    }
  }
  for (const [side, sx] of stallX.entries()) for (const [row, sz] of stallZ.entries()) {
    const front = sx + (side === 0 ? 5 : 0);
    for (const dx of [0, 5]) for (const dz of [0, 4]) fill(put, sx + dx, 2, sz + dz, sx + dx, 5, sz + dz, Block.Wood);
    fill(put, front, 3, sz + 1, front, 3, sz + 3, Block.WarmWindow);
    fill(put, front, 5, sz + 1, front, 5, sz + 3, Block.BannerCrimson);
    for (let dz = 0; dz < 5; dz++) {
      fill(put, sx, 6, sz + dz, sx + 5, 6, sz + dz, dz % 2 === 0 ? Block.PlasterWhite : OFFICE_NEON[row]);
    }
  }
}

export const ONSEN_BOULDERS = [
  [-9, -3, 1.45], [-6, -7, 1.65], [1, -8, 1.1], [7, -5, 1.5], [9, 1, 1.7], [5, 6, 1.25], [-3, 7, 1.2], [-8, 4, 1.4],
] as const;
export const ONSEN_BAMBOO = Array.from({ length: 24 }, (_, i) => [
  ONSEN.bamboo.minX + 2 + (i % 8) * 3 + (Math.floor(i / 8) % 2),
  ONSEN.bamboo.minZ + 2 + Math.floor(i / 8) * 4 + (i % 2),
  5 + (i * 7) % 6,
] as const);

function buildOnsen(put: Put): void {
  const { minX, minZ, maxX, maxZ, entrance, pool, garden } = ONSEN;
  fill(put, minX, 1, minZ, maxX, 1, maxZ, Block.Grass);
  fill(put, entrance.x - 2, 1, entrance.z, entrance.x + 2, 1, maxZ, Block.SidewalkTile);
  fill(put, 42, 1, 243, 76, 1, 247, Block.SidewalkTile);
  buildMachiya(put, 20, 228, 30, 14, 10, 1);
  buildMachiya(put, 23, 245, 13, 11, 9, 1);
  buildMachiya(put, 40, 245, 12, 11, 9, 1);
  fill(put, entrance.x - 4, 2, entrance.z - 2, entrance.x + 4, 2, entrance.z + 2, Block.TatamiGold);
  for (const dx of [-4, 4]) fill(put, entrance.x + dx, 3, entrance.z - 1, entrance.x + dx, 7, entrance.z + 1, Block.Wood);
  buildKawaraRoof(put, entrance.x - 4, entrance.z - 1, entrance.x + 4, entrance.z + 1, entrance.eave, 2, true);
  fill(put, entrance.x - 3, 6, entrance.z + 2, entrance.x + 3, 7, entrance.z + 2, Block.BannerCrimson);
  put(entrance.x - 5, 5, entrance.z + 1, Block.LanternRed);
  for (let dz = -pool.rz; dz <= pool.rz; dz++) for (let dx = -pool.rx; dx <= pool.rx; dx++) {
    const t = (dx / pool.rx) ** 2 + (dz / pool.rz) ** 2;
    if (t <= 1.08) put(pool.x + dx, pool.waterY, pool.z + dz, t <= 0.85 ? Block.OnsenTeal : Block.Concrete);
  }
  for (const [dx, dz, radius] of ONSEN_BOULDERS) {
    const x = pool.x + dx;
    const z = pool.z + dz;
    fill(put, x - 1, 2, z, x + 1, 2, z, Block.DarkSteel);
    put(x, Math.round(radius + 1), z, Block.Grass);
  }
  for (let x = 51; x <= 78; x++) {
    if (x >= 59 && x <= 62) continue;
    fill(put, x, 2, 220, x, x % 4 === 0 ? 4 : 3, 220, Block.BambooGreen);
  }
  for (let z = 222; z <= 243; z++) {
    if (z >= 232 && z <= 235) continue;
    fill(put, 78, 2, z, 78, z % 4 === 0 ? 4 : 3, z, z % 4 === 0 ? Block.Wood : Block.BambooGreen);
  }
  fill(put, garden.minX, 1, garden.minZ, garden.maxX, 1, garden.maxZ, Block.ZenGravel);
  for (const [x, z] of [[61, 258], [66, 263], [72, 257]]) {
    fill(put, x - 1, 1, z - 1, x + 1, 1, z + 1, Block.Grass);
    fill(put, x, 2, z, x, 4, z, Block.DarkSteel);
    put(x - 1, 2, z, Block.Concrete);
  }
  for (const [x, z, height] of ONSEN_BAMBOO) fill(put, x, 2, z, x, height + 1, z, Block.BambooGreen);
}

function buildHanamachi(put: Put): void {
  const { minX, maxX, brookZ, walkZ } = HANAMACHI;
  for (let x = minX; x <= maxX; x++) {
    const z = brookZ + Math.round(1.2 * Math.sin((x - minX) / 8));
    fill(put, x, 1, z - 1, x, 1, z + 1, Block.Water);
    put(x, 1, z - 2, Block.Grass);
    put(x, 1, z + 2, Block.Grass);
    put(x, 1, walkZ, Block.Concrete);
    if (x % 16 <= 2) fill(put, x, 1, z - 2, x, 1, z + 2, Block.Wood);
  }
  for (const x of [17, 30, 43, 56, 69, 79]) {
    buildMachiya(put, x, 161, 8, 7, 9 + (x % 2), 1);
    buildMachiya(put, x, 184, 8, 9, 9 + ((x + 1) % 2), -1);
  }
  for (const [x, z] of [[23, 173], [47, 172], [72, 173]]) buildSakura(put, x, z, 7);
  for (const x of [33, 61, 80]) {
    fill(put, x, 2, 173, x, 7, 173, Block.Wood);
    for (let dx = -2; dx <= 2; dx++) {
      fill(put, x + dx, 4 + (2 - Math.abs(dx)), 174, x + dx, 7, 174, Block.Grass);
    }
  }
}

function buildCastle(put: Put): void {
  const { x, z, minX, maxX, minZ, maxZ, tiers } = CASTLE;
  fill(put, minX, 1, minZ, maxX, 1, maxZ, Block.Grass);
  fill(put, minX + 2, 1, minZ + 9, maxX - 2, 1, maxZ - 10, Block.Water);
  fill(put, x - 15, 1, z - 18, x + 15, 1, z + 18, Block.Grass);
  fill(put, x - 2, 1, minZ, x + 2, 1, z - 15, Block.SidewalkTile);
  fill(put, x - 2, 1, minZ, maxX, 1, minZ + 2, Block.SidewalkTile);
  fill(put, x - 2, 2, minZ + 8, x + 2, 2, z - 15, Block.Wood);
  for (let y = 2; y <= 10; y++) {
    const radius = 15 - Math.floor((y - 2) / 2);
    for (let d = -radius; d <= radius; d++) for (const side of [-1, 1]) {
      const stone = hash(d + x, y, z) % 5 === 0 ? Block.Concrete : Block.DarkSteel;
      put(x + d, y, z + side * radius, stone);
      put(x + side * radius, y, z + d, stone);
    }
  }
  for (let step = 0; step < 9; step++) fill(put, x - 2, step + 2, z - 17 + step, x + 2, step + 2, z - 17 + step, Block.Concrete);
  for (const tier of tiers) buildKeepTier(put, x, z, tier, true);
  for (const [dx, dz] of [[-18, -31], [16, -30], [-18, 32], [-5, 32], [8, 32], [17, 31]]) buildSakura(put, x + dx, z + dz, 6 + Math.abs(dx) % 3);
}

export function taikobashiHeight(x: number): number {
  const { minX, maxX } = RIVER.taikobashi;
  const t = Math.max(0, Math.min(1, (x - minX) / (maxX - minX)));
  return 1 + 5 * Math.sin(Math.PI * t);
}

function buildTaikobashi(put: Put): void {
  const { minX, maxX, minZ, maxZ } = RIVER.taikobashi;
  for (let x = minX; x <= maxX; x++) {
    const y = Math.round(taikobashiHeight(x));
    fill(put, x, y, minZ, x, y, maxZ, Block.Wood);
    for (const z of [minZ, maxZ]) {
      put(x, y + 1, z, Block.ToriiVermilion);
      if ((x - minX) % 4 === 0) put(x, y + 2, z, Block.ToriiVermilion);
    }
  }
  for (const z of RIVER.streamerPosts) fill(put, RIVER.bankX - 1, 2, z, RIVER.bankX - 1, 11, z, Block.Wood);
}

export type UrbanUse =
  | 'hiraya' | 'kodate' | 'villa' | 'machiya' | 'shop'
  | 'cbd_twin' | 'cbd_slant' | 'cbd_terrace' | 'zakkyo' | 'mansion';

function buildHiraya(put: Put, right: number, front: number, roof: number, seed: number): void {
  const facade = front - 2;
  const slab = roof - 2;
  const traditional = seed % 2 === 0;
  fill(put, 1, 2, 1, right - 1, 2, front, Block.Wood);
  fill(put, 2, 2, facade, right - 2, 2, front, Block.TatamiGold);
  for (let y = 3; y < slab; y++) {
    for (const x of [1, right - 1]) {
      for (let z = 1; z <= facade; z++) put(x, y, z, z % 3 === 1 ? Block.Wood : Block.GlassTower);
    }
    for (let x = 2; x < right - 1; x++) {
      const mullion = x % 4 === 1;
      put(x, y, 1, mullion ? Block.Wood : Block.PlasterWhite);
      put(x, y, facade, mullion ? Block.Wood : traditional ? Block.ShojiWall
        : y === 3 ? Block.WarmWindow : Block.GlassTower);
    }
  }
  fill(put, 0, slab, 0, right, slab, front - 1, traditional ? Block.RoofTile : Block.DarkSteel);
  fill(put, right - 2, slab + 1, 1, right - 1, slab + 1, 2, Block.Grass);
  put(right - 2, roof, 1, traditional ? Block.SakuraLeaves : Block.BambooGreen);
}

function buildKodate(put: Put, right: number, front: number, roof: number, seed: number): void {
  const facade = front - 1;
  const gabled = seed % 2 === 0;
  const rise = gabled ? 2 : Math.min(3, roof - 7);
  const eave = roof - rise;
  const door = Math.floor(right / 2);
  fill(put, 1, 2, 1, right - 1, 2, front, Block.TatamiGold);
  for (let y = 3; y < eave; y++) {
    for (let z = 1; z <= facade; z++) for (let x = 1; x < right; x++) {
      const side = x === 1 || x === right - 1;
      if (!side && z !== 1 && z !== facade) continue;
      if (!side && z === facade && y <= 4 && x === door) {
        put(x, y, z - 1, Block.Wood);
      } else if (!side && z === facade && y >= 5) {
        if (y === 5) {
          put(x, y, z, Block.Wood);
          put(x, y, z + 1, Block.DarkSteel);
        } else {
          put(x, y, z - 1, Block.WarmWindow);
        }
      } else {
        put(x, y, z, y === 5 || (side && (z === 1 || z === facade)) ? Block.Wood
          : y === 4 || y === 6 ? Block.ShojiWall : Block.PlasterWhite);
      }
    }
  }
  put(door - 1, 4, facade + 1, Block.LanternRed);
  if (gabled) {
    buildKawaraRoof(put, 1, 1, right - 1, facade, eave, rise);
  } else {
    for (let z = 0; z <= front; z++) {
      const high = eave + Math.floor(rise * z / front);
      const low = eave + Math.floor(rise * Math.max(0, z - 1) / front);
      fill(put, 0, low, z, right, high, z, Block.DarkSteel);
      if (z >= 1 && z <= facade) {
        fill(put, 1, eave, z, 1, low - 1, z, Block.Wood);
        fill(put, right - 1, eave, z, right - 1, low - 1, z, Block.Wood);
      }
    }
    fill(put, 1, eave, facade, right - 1, roof - 1, facade, Block.PlasterWhite);
  }
}

function buildVilla(put: Put, right: number, front: number, roof: number, seed: number): void {
  const gate = right - 3;
  fill(put, 0, 1, 0, right, 1, front, Block.Grass);
  for (const x of [0, right]) fill(put, x, 2, 0, x, 3, front, Block.PlasterWhite);
  fill(put, 0, 2, 0, right, 3, 0, Block.PlasterWhite);
  fill(put, 0, 2, front, right, 3, front, Block.PlasterWhite);
  for (const x of [0, right]) fill(put, x, 4, 0, x, 4, front, Block.RoofTile);
  for (const z of [0, front]) fill(put, 0, 4, z, right, 4, z, Block.RoofTile);
  fill(put, gate - 1, 2, front, gate + 1, 4, front, Block.Air);
  for (const x of [gate - 2, gate + 2]) fill(put, x, 2, front, x, 5, front, Block.Wood);
  fill(put, gate - 2, 5, front, gate + 2, 5, front, Block.RoofTile);
  fill(put, gate, 1, 5, gate, 1, front, Block.SidewalkTile);
  fill(put, 6, 1, front - 4, gate - 1, 1, front - 3, Block.OnsenTeal);
  buildStreetTree(put, right - 2, front - 4, seed % 2 === 0);

  // The rear wing and the long side wing share a timber frame around the courtyard.
  const wingEnd = front - 2;
  const rear = 4;
  const side = 4;
  const eave = roof - 2;
  for (let z = 1; z <= wingEnd; z++) for (let x = 1; x < right; x++) {
    if (x > side && z > rear) continue;
    put(x, 2, z, Block.Wood);
    const boundary = x === 1 || z === 1 || x === right - 1 || z === wingEnd
      || (x === side && z > rear) || (z === rear && x > side);
    if (!boundary) continue;
    const court = (x === side && z > rear) || (z === rear && x > side);
    for (let y = 3; y < eave; y++) {
      const timber = y === 6 || (x + z) % 4 === 0;
      put(x, y, z, timber ? Block.Wood : court ? (y <= 5 ? Block.ShojiWall : Block.WarmWindow) : Block.PlasterWhite);
    }
  }
  fill(put, 1, 2, rear + 1, right - 1, 2, rear + 1, Block.TatamiGold);
  fill(put, side + 1, 2, rear + 1, side + 1, 2, wingEnd, Block.TatamiGold);
  buildKawaraRoof(put, 1, 1, right - 1, rear, eave, 2);
  fill(put, 0, eave, rear + 1, side + 1, eave, wingEnd + 1, Block.RoofTile);
  fill(put, 1, eave + 1, rear + 1, side - 1, eave + 1, wingEnd, Block.DarkSteel);
}

function buildCurtainWall(
  put: Put, left: number, right: number, back: number, front: number, base: number, top: number,
  seed: number, frame: BlockId,
): void {
  fill(put, left, base, back, right, base, front, frame);
  for (let y = base + 1; y <= top; y++) {
    for (let z = back; z <= front; z++) for (let x = left; x <= right; x++) {
      const end = x === left || x === right;
      const side = z === back || z === front;
      if (!end && !side) continue;
      const bay = side ? x - left : z - back;
      const glazing = y <= 5 && z === front ? Block.WarmWindow
        : (Math.floor(y / 4) + Math.floor(bay / 3) + seed % 3) % 3 === 0 ? Block.CoolWindow : Block.GlassTower;
      put(x, y, z, (end && side) || bay % 4 === 0 || y % 5 === 0 ? frame : glazing);
    }
  }
}

function buildTwinTower(put: Put, right: number, front: number, roof: number, seed: number): void {
  const split = Math.floor(roof * 2 / 3);
  const wing = Math.floor((right - 3) / 2);
  buildCurtainWall(put, 0, right, 0, front, 2, 6, seed, Block.Concrete);
  buildCurtainWall(put, 1, right - 1, 1, front - 1, 7, split - 1, seed, Block.Concrete);
  fill(put, 1, split, 1, right - 1, split, front - 1, Block.Concrete);
  for (const [left, end] of [[0, wing], [right - wing, right]]) {
    buildCurtainWall(put, left, end, 1, front - 1, split, roof - 2, seed, Block.Concrete);
    fill(put, left, roof - 1, 1, end, roof - 1, front - 1, Block.DarkSteel);
    fill(put, left + 1, roof, 2, end - 1, roof, front - 2, Block.Concrete);
    for (const x of [left, end]) fill(put, x, split, front - 2, x, roof - 1, front - 2, Block.PlasterWhite);
  }
  const bridge = split + Math.floor((roof - split) / 2);
  const midZ = Math.floor(front / 2);
  fill(put, wing, bridge, midZ - 1, right - wing, bridge + 2, midZ + 1, Block.GlassTower);
  fill(put, wing, bridge, midZ - 1, right - wing, bridge, midZ - 1, Block.NeonCyan);
  fill(put, wing, bridge, midZ + 1, right - wing, bridge, midZ + 1, Block.NeonCyan);
}

function buildSlantTower(put: Put, right: number, front: number, roof: number, seed: number): void {
  const ascending = seed % 2 === 0;
  const low = roof - right;
  const neon = OFFICE_NEON[seed % OFFICE_NEON.length];
  buildCurtainWall(put, 0, right, 0, front, 2, low - 1, seed, Block.DarkSteel);
  for (let x = 0; x <= right; x++) {
    const high = low + (ascending ? x : right - x);
    for (const z of [0, front]) {
      fill(put, x, low, z, x, high - 1, z, x % 4 === 0 ? Block.DarkSteel : Block.CoolWindow);
      put(x, high, z, neon);
    }
    if (x === 0 || x === right) fill(put, x, low, 1, x, high - 1, front - 1, Block.GlassTower);
    fill(put, x, high - 1, 1, x, high, front - 1, x % 4 === 0 ? Block.DarkSteel : Block.GlassTower);
  }
}

function buildTerraceTower(put: Put, right: number, front: number, roof: number, seed: number): void {
  const first = Math.floor(roof / 3);
  const second = Math.floor(roof * 2 / 3);
  buildCurtainWall(put, 0, right, 0, front, 2, first - 1, seed, Block.Concrete);
  buildCurtainWall(put, 0, right - 2, 0, front - 3, first, second - 1, seed, Block.DarkSteel);
  buildCurtainWall(put, 2, right - 2, 0, front - 5, second, roof - 2, seed, Block.DarkSteel);
  for (const [y, edge, end] of [[first, front, right], [second, front - 3, right - 2]]) {
    fill(put, 0, y, edge - 2, end, y, edge, Block.Concrete);
    fill(put, 1, y + 1, edge - 1, end - 1, y + 1, edge - 1, Block.Grass);
    for (let x = 2; x < end; x += 4) {
      const leaves = x % 3 === 0 ? Block.SakuraLeaves : Block.Grass;
      put(x, y + 2, edge - 1, Block.Wood);
      fill(put, x - 1, y + 3, edge - 1, x + 1, y + 3, edge - 1, leaves);
    }
    fill(put, 0, y + 1, edge, end, y + 1, edge, Block.GlassTower);
    fill(put, 2, y + 2, edge - (y === first ? 3 : 2), end - 2, y + 2, edge - (y === first ? 3 : 2), Block.WarmWindow);
  }
  fill(put, 2, roof - 2, 0, right - 2, roof - 2, front - 5, Block.DarkSteel);
  put(Math.floor(right / 2), roof - 1, 1, Block.DarkSteel);
  put(Math.floor(right / 2), roof, 1, Block.NeonGold);
}

function buildUrbanMidrise(put: Put, right: number, front: number, roof: number, mansion: boolean, seed: number): void {
  const wall = mansion ? (seed % 3 === 0 ? Block.Concrete : Block.PlasterWhite) : Block.DarkSteel;
  const door = Math.floor(right / 2);
  const stripes = [Block.NeonCyan, Block.NeonEmerald, Block.NeonGold] as const;
  fill(put, 0, 2, 0, right, 2, front, wall);
  for (let y = 3; y < roof; y++) {
    for (let z = 0; z <= front; z++) for (let x = 0; x <= right; x++) {
      const end = x === 0 || x === right;
      const side = z === 0 || z === front;
      if (!end && !side) continue;
      const column = side ? x : z;
      const facing = z === front && !end;
      if (y <= 5 && facing) {
        if (y === 5) put(x, y, z, mansion ? stripes[Math.floor(3 * x / (right + 1))] : OFFICE_NEON[seed % OFFICE_NEON.length]);
        else if (x !== door) put(x, y, z, y === 3 ? Block.WarmWindow : Block.GlassTower);
        continue;
      }
      const windowPhase = Math.floor(column / 3) + Math.floor(y / 4) + seed % 7;
      const window = windowPhase % 3 === 0 ? Block.CoolWindow : mansion ? Block.WarmWindow : Block.GlassTower;
      const frame = (end && side) || column % 3 === 0 || y % 4 === 0;
      if (mansion && facing && !frame) {
        put(x, y, z - 1, window);
        if (y % 4 === 1) put(x, y, z, Block.GlassTower);
      } else if (!mansion && facing && ((x === 1 && y % 7 !== 0) || (x >= 3 && y % 5 === 0))) {
        put(x, y, z, OFFICE_NEON[(Math.floor(y / 5) + seed % OFFICE_NEON.length) % OFFICE_NEON.length]);
      } else {
        put(x, y, z, frame ? wall : window);
      }
    }
  }
  fill(put, 0, roof - 1, 0, right, roof - 1, front, Block.DarkSteel);
  if (mansion) fill(put, 1, roof, front, 3, roof, front, wall);
  else put(right - 1, roof, front - 1, Block.LanternRed);
}

function buildShop(put: Put, right: number, front: number, roof: number, seed: number, traditional: boolean): void {
  const variant = traditional ? 1 + 2 * (seed % 2) : seed % 4;
  const wall = [Block.PlasterWhite, Block.Wood, Block.DarkSteel, Block.TowerRed][variant];
  const face = front - 1;
  const door = Math.floor(right / 2);
  const slab = variant === 2 ? Math.max(10, roof) : roof - (variant === 3 ? 2 : 0);
  fill(put, 0, 2, 0, right, 2, face, Block.Concrete);
  for (let y = 3; y < slab; y++) {
    const cladding = variant === 3 && y % 3 === 0 ? Block.Concrete : wall;
    for (const x of [0, right]) for (let z = 0; z <= face; z++) {
      const cornerDisplay = variant === 3 && x === right && z >= face - 2 && y <= 4;
      put(x, y, z, cornerDisplay ? Block.GlassTower : cladding);
    }
    for (let x = 1; x < right; x++) {
      put(x, y, 0, cladding);
      const upperWindow = y >= 7 && y % 3 !== 0 && x % 3 !== 0;
      put(x, y, face, upperWindow ? (variant === 2 ? Block.CoolWindow : Block.WarmWindow) : cladding);
    }
  }
  fill(put, 0, slab, 0, right, slab, face, variant === 1 ? Block.RoofTile : Block.Concrete);
  for (let x = 1; x < right; x++) {
    for (let y = variant === 0 ? 2 : 3; y <= 4; y++) {
      if (x !== door || y === 2) put(x, y, face, variant === 1 ? Block.WarmWindow : Block.GlassTower);
    }
  }
  fill(put, door, 3, face, door, 4, face, Block.Air);
  fill(put, door - 1, 2, front, door + 1, 2, front, variant === 1 ? Block.Wood : Block.Concrete);

  switch (variant) {
    case 0: // Konbini fascia and lit shelves behind the display windows.
      for (const [i, stripe] of [Block.NeonCyan, Block.ShojiWall, Block.NeonGold].entries()) {
        fill(put, 0, 5 + i, face, right, 5 + i, face, stripe);
      }
      fill(put, 1, 3, 1, right - 1, 3, 1, Block.Wood);
      fill(put, 1, 4, 1, right - 1, 4, 1, Block.WarmWindow);
      fill(put, 1, 3, 3, 2, 3, 3, Block.ShojiWall);
      break;
    case 1: // Izakaya timber frame, noren and lanterns.
      fill(put, 0, 6, face, right, 6, front, Block.RoofTile);
      fill(put, door - 1, 5, front, door + 1, 5, front, Block.BannerCrimson);
      for (const x of [0, right]) {
        fill(put, x, 3, face, x, 5, face, Block.DarkSteel);
        put(x, 5, front, Block.LanternRed);
      }
      put(door, 5, face, Block.WarmWindow);
      break;
    case 2: // Electronics and arcade sign blades, with bands of lit upper windows.
      for (let y = 5; y < slab; y++) {
        const neon = OFFICE_NEON[Math.floor((y - 5) / 2) % 3];
        fill(put, 0, y, face, 1, y, front, neon);
        put(0, y, face - 1, neon);
        if (y % 3 !== 0) put(right - 1, y, face, Block.CoolWindow);
      }
      break;
    case 3: // Corner café with a wrapping display and a planted studio terrace.
      fill(put, 0, 5, face, right, 5, front, Block.Wood);
      fill(put, right, 5, face - 2, right, 5, face, Block.Wood);
      fill(put, right - 2, slab + 1, 1, right - 1, slab + 1, 2, Block.Grass);
      put(right - 2, roof, 1, Block.SakuraLight);
      break;
  }
}

function buildUrbanLot(
  put: Put, lot: DistrictBounds, use: UrbanUse, front: Front, roof: number, seed: number,
  traditionalShop: boolean, riverwalkShops: boolean,
): void {
  const { minX, maxX, minZ, maxZ } = lot;
  const rotated = front === 'west' || front === 'east';
  const right = rotated ? maxZ - minZ : maxX - minX;
  const face = rotated ? maxX - minX : maxZ - minZ;
  const set: Put = (x, y, z, block) => {
    switch (front) {
      case 'north': return put(maxX - x, y, maxZ - z, block);
      case 'west': return put(maxX - z, y, minZ + x, block);
      case 'east': return put(minX + z, y, maxZ - x, block);
      case 'south': return put(minX + x, y, minZ + z, block);
    }
  };
  switch (use) {
    case 'hiraya': return buildHiraya(set, right, face, roof, seed);
    case 'kodate': return buildKodate(set, right, face, roof, seed);
    case 'villa': return buildVilla(set, right, face, roof, seed);
    case 'shop': return buildShop(set, right, face, roof, seed, traditionalShop);
    case 'machiya':
      buildMachiya(set, 1, 1, right - 1, face - 1, roof - 3, 1);
      fill(set, 1, 6, face, right - 1, 6, face, Block.RoofTile);
      return;
    case 'cbd_twin': return buildTwinTower(set, right, face, roof, seed);
    case 'cbd_slant': buildSlantTower(set, right, face, roof, seed); break;
    case 'cbd_terrace': buildTerraceTower(set, right, face, roof, seed); break;
    case 'zakkyo':
    case 'mansion': buildUrbanMidrise(set, right, face, roof, use === 'mansion', seed); break;
  }
  if (riverwalkShops) {
    const door = Math.floor(right / 2);
    fill(set, 0, 5, face, right, 5, face, Block.Wood);
    fill(set, 1, 3, face, right - 1, 4, face, Block.GlassTower);
    fill(set, door, 3, face, door, 4, face, Block.Air);
    for (const x of [1, right - 1]) set(x, 5, face, Block.LanternRed);
  }
}

function buildFerrisWheel(put: Put): void {
  const { x, z, hubY, radius, minX, maxX, minZ, maxZ } = FERRIS_WHEEL;
  fill(put, minX, 1, minZ, maxX, 1, maxZ, Block.SidewalkTile);
  for (const side of [-1, 1]) for (const leg of [-1, 1]) {
    for (let y = 2; y <= hubY; y++) {
      const progress = (y - 2) / (hubY - 2);
      const bx = x + side * (y < hubY - 4 ? 2 : 1);
      const outer = z + leg * Math.round((radius - 1) * (1 - progress));
      const previous = z + leg * Math.round((radius - 1) * (1 - Math.max(0, y - 3) / (hubY - 2)));
      const previousX = y === hubY - 4 ? x + side * 2 : bx;
      fill(put, Math.min(bx, previousX), y, Math.min(outer, previous),
        Math.max(bx, previousX), y, Math.max(outer, previous), Block.DarkSteel);
    }
  }

  const colors = [Block.NeonPink, Block.NeonCyan, Block.NeonGold] as const;
  for (let i = 0; i < 12; i++) {
    const angle = i * Math.PI / 6;
    for (let r = 0; r <= radius; r++) {
      put(x, hubY + Math.round(r * Math.sin(angle)), z + Math.round(r * Math.cos(angle)), Block.DarkSteel);
    }
  }
  for (let dy = -radius; dy <= radius; dy++) for (let dz = -radius; dz <= radius; dz++) {
    if (Math.abs(Math.hypot(dy, dz) - radius) >= 0.8) continue;
    put(x, hubY + dy, z + dz, Block.TowerWhite);
    const sector = Math.floor((Math.atan2(dy, dz) + Math.PI) * 6 / Math.PI);
    put(x - 1, hubY + dy, z + dz, colors[sector % colors.length]);
  }
  fill(put, x - 2, hubY, z, x + 2, hubY, z, Block.NeonGold);
  for (let i = 0; i < 12; i++) {
    const angle = i * Math.PI / 6;
    const cy = hubY + Math.round(radius * Math.sin(angle));
    const cz = z + Math.round(radius * Math.cos(angle));
    const lamp = colors[i % colors.length];
    put(x, cy - 1, cz, Block.DarkSteel);
    fill(put, x - 1, cy - 2, cz - 1, x + 1, cy - 2, cz + 1, Block.GlassTower);
    fill(put, x - 1, cy - 3, cz - 1, x + 1, cy - 3, cz + 1, lamp);
    put(x - 1, cy - 2, cz, lamp);
    put(x + 1, cy - 2, cz, lamp);
  }
}

function buildHeritageHall(put: Put): void {
  const { minX, maxX, minZ, maxZ, domeX, domeZ, top } = HERITAGE_HALL;
  const left = minX + 1;
  const right = maxX - 1;
  const back = minZ + 2;
  const front = maxZ - 3;
  const entry = (minX + maxX) >> 1;
  fill(put, minX, 1, minZ, maxX, 1, maxZ, Block.SidewalkTile);
  fill(put, left, 2, back, right, 2, front + 1, Block.PlasterWhite);
  for (let y = 3; y <= 9; y++) for (let z = back; z <= front; z++) for (let x = left; x <= right; x++) {
    const end = x === left || x === right;
    const facade = z === front;
    if (!end && !facade && z !== back) continue;
    const bay = facade || z === back ? (x - left + 1) % 5 : (z - back + 1) % 5;
    const pier = (end && (z === back || facade)) || (facade && bay === 0);
    const arch = (y === 4 || y === 5) ? bay >= 1 && bay <= 3 : y === 6 && bay === 2;
    if (facade && Math.abs(x - entry) <= 1 && y <= 4) continue;
    const brick = (x + z + y) % 4 === 0 ? Block.TowerRed : Block.ToriiVermilion;
    put(x, y, z, y === 3 || y === 7 || pier ? Block.PlasterWhite : arch ? Block.WarmWindow : brick);
  }
  fill(put, minX, 10, back - 1, maxX, 10, front + 1, Block.PlasterWhite);
  fill(put, left, 11, back, right, 11, front, Block.RoofTile);
  for (const x of domeX) {
    for (let r = 3; r >= 1; r--) {
      const y = top - 1 - r;
      for (let dz = -r; dz <= r; dz++) for (let dx = -r; dx <= r; dx++) {
        if (Math.abs(dx) + Math.abs(dz) > r + 1) continue;
        put(x + dx, y, domeZ + dz, Math.abs(dx) === r || Math.abs(dz) === r ? Block.DarkSteel : Block.RoofTile);
      }
    }
    put(x, top - 1, domeZ, Block.DarkSteel);
    put(x, top, domeZ, Block.NeonGold);
  }
}

// Minimum plot sides, target plot sides, and roof elevations by building type.
const URBAN_DIMENSIONS: Readonly<Record<UrbanUse, readonly [number, number, number, number]>> = {
  hiraya: [8, 10, 8, 9],
  kodate: [6, 8, 9, 11],
  villa: [11, 13, 10, 13],
  machiya: [6, 11, 10, 13],
  shop: [6, 10, 8, 12],
  cbd_twin: [11, 15, 38, 54],
  cbd_slant: [8, 12, 28, 38],
  cbd_terrace: [9, 13, 24, 32],
  zakkyo: [6, 8, 16, 22],
  mansion: [8, 12, 14, 26],
};

const CBD_STYLES: readonly UrbanUse[] = [
  'cbd_twin', 'cbd_slant', 'cbd_terrace', 'cbd_terrace', 'zakkyo', 'zakkyo', 'shop', 'mansion',
];
const TRANSITION_STYLES: readonly UrbanUse[] = [
  'machiya', 'machiya', 'kodate', 'hiraya', 'hiraya', 'shop', 'zakkyo', 'cbd_terrace', 'mansion',
];
const QUIET_STYLES: readonly UrbanUse[] = [
  'villa', 'villa', 'hiraya', 'hiraya', 'kodate', 'machiya', 'shop',
];
const HERITAGE_STYLES: readonly UrbanUse[] = ['machiya', 'machiya', 'hiraya', 'kodate', 'shop'];
const PARK_STYLES: readonly UrbanUse[] = ['hiraya', 'machiya', 'shop'];

// Set aside complete tower parcels between offices before filling the smaller frontages.
const SCULPTED_TOWER_SITES = [
  [95, 104, 12, 12, 'cbd_twin'], [95, 118, 12, 12, 'cbd_terrace'],
  [114, 104, 13, 12, 'cbd_slant'], [114, 118, 13, 12, 'cbd_twin'],
  [158, 47, 14, 14, 'cbd_slant'], [158, 86, 14, 14, 'cbd_terrace'],
  [158, 101, 13, 8, 'cbd_terrace'], [12, 73, 10, 12, 'cbd_terrace'],
  [235, 157, 12, 12, 'cbd_terrace'],
] as const;

function urbanRoof(use: UrbanUse, seed: number, core: boolean, cap: number): number {
  const [, , min, max] = URBAN_DIMENSIONS[use];
  if (use === 'cbd_terrace' && !core) return min;
  const lower = core && (use === 'zakkyo' || use === 'mansion') ? 22 : min;
  const upper = Math.min(cap, use === 'mansion' && !core ? 20 : max);
  return lower + (seed >>> 12) % (upper - lower + 1);
}

function heritageZone(minX: number, maxX: number, minZ: number, maxZ: number): 'park' | 'asakusa' | 'sacred' | null {
  if (maxX >= 196 && maxZ >= 175) return 'park';
  if (maxX >= 178 && minZ <= 132) return 'asakusa';
  if (maxZ >= 175 || (minX <= 132 && maxZ >= 156)) return 'sacred';
  return null;
}

function buildStreetTree(put: Put, x: number, z: number, blossom: boolean): void {
  put(x, 1, z, Block.Grass);
  const leaves = blossom ? Block.SakuraLeaves : Block.Grass;
  fill(put, x - 1, 4, z, x + 1, 5, z, leaves);
  fill(put, x, 4, z - 1, x, 5, z + 1, leaves);
  put(x, 6, z, blossom ? Block.SakuraLight : leaves);
  fill(put, x, 2, z, x, 4, z, Block.Wood);
}

function streetFront(world: Uint8Array, lot: DistrictBounds, seed: number): Front {
  const { minX, maxX, minZ, maxZ } = lot;
  const x = Math.floor((minX + maxX) / 2);
  const z = Math.floor((minZ + maxZ) / 2);
  const sides = [
    { front: 'south', x, z: maxZ, dx: 0, dz: 1 }, { front: 'north', x, z: minZ, dx: 0, dz: -1 },
    { front: 'west', x: minX, z, dx: -1, dz: 0 }, { front: 'east', x: maxX, z, dx: 1, dz: 0 },
  ] as const;
  for (let d = 1; d <= 16; d++) for (const side of sides) {
    const ground = readVoxel(world, side.x + d * side.dx, 1, side.z + d * side.dz);
    if (ground === Block.Asphalt || ground === Block.CrosswalkWhite
      || side.z + d * side.dz === VIADUCT.maxZ) return side.front;
  }
  return sides[seed % sides.length].front;
}

const BILLBOARD_ART = [
  ['11111', '00100', '11111'], ['01110', '11011', '01110'], ['10101', '11111', '10101'],
] as const;

function drawBillboard(set: (column: number, row: number, block: BlockId) => void, width: number, seed: number): void {
  const art = BILLBOARD_ART[seed % BILLBOARD_ART.length];
  const neon = OFFICE_NEON[seed % 3];
  const offset = Math.floor((width - 5) / 2);
  for (let column = 0; column < width; column++) {
    set(column, 0, Block.Concrete);
    for (let row = 0; row < art.length; row++) {
      const pixel = art[row][column - offset];
      set(column, row + 1, pixel === '1' || (pixel === undefined && row === 1) ? neon : Block.DarkSteel);
    }
  }
}

function buildRooftopBillboard(
  put: Put, world: Uint8Array, lot: DistrictBounds, front: Front, roof: number, seed: number,
): boolean {
  const lateral = front === 'east' || front === 'west';
  const span = lateral ? lot.maxZ - lot.minZ + 1 : lot.maxX - lot.minX + 1;
  const depth = lateral ? lot.maxX - lot.minX + 1 : lot.maxZ - lot.minZ + 1;
  const edge = front === 'east' ? lot.maxX : front === 'west' ? lot.minX : front === 'south' ? lot.maxZ : lot.minZ;
  const inward = front === 'east' || front === 'south' ? -1 : 1;
  for (let inset = 1; inset < depth - 1; inset++) {
    for (let width = Math.min(9, span - 2); width >= 5; width--) {
      const first = (lateral ? lot.minZ : lot.minX) + Math.floor((span - width) / 2);
      const across = edge + inward * inset;
      const position = (column: number): readonly [number, number] => lateral ? [across, first + column] : [first + column, across];
      let clear = roof + 5 < WORLD_HEIGHT;
      for (let column = 0; clear && column < width; column++) {
        const [x, z] = position(column);
        const support = readVoxel(world, x, roof, z);
        clear = support === Block.DarkSteel || support === Block.Concrete || support === Block.CrosswalkWhite;
        for (let y = roof + 1; clear && y <= roof + 5; y++) clear = readVoxel(world, x, y, z) === Block.Air;
      }
      if (!clear) continue;
      for (const column of [0, width - 1]) {
        const [x, z] = position(column);
        put(x, roof + 1, z, Block.DarkSteel);
      }
      drawBillboard((column, row, block) => {
        const [x, z] = position(column);
        put(x, roof + 2 + row, z, block);
      }, width, seed);
      return true;
    }
  }
  return false;
}

function buildUrbanFabric(put: Put, world: Uint8Array): {
  styleCounts: Readonly<Record<UrbanUse, number>>; billboardCount: number;
} {
  const reserved: Uint8Array = new Uint8Array(WORLD_WIDTH * WORLD_DEPTH);
  const reserve = (minX: number, maxX: number, minZ: number, maxZ: number): void => {
    const left = Math.max(0, minX);
    const right = Math.min(WORLD_WIDTH - 1, maxX);
    for (let z = Math.max(0, minZ); z <= Math.min(WORLD_DEPTH - 1, maxZ); z++) {
      reserved.fill(1, voxelIndex(left, 0, z), voxelIndex(right, 0, z) + 1);
    }
  };
  const clear = (minX: number, maxX: number, minZ: number, maxZ: number): boolean => {
    if (!isInsideWorld(minX, 0, minZ) || !isInsideWorld(maxX, 0, maxZ)) return false;
    for (let z = minZ; z <= maxZ; z++) for (let x = minX; x <= maxX; x++) {
      if (reserved[voxelIndex(x, 0, z)]) return false;
    }
    return true;
  };

  // Overhangs, signs, trees and furniture all reserve their complete projected footprint.
  for (let z = VIADUCT.maxZ + 2; z < WORLD_DEPTH; z++) for (let x = 0; x < WORLD_WIDTH; x++) {
    const ground = readVoxel(world, x, 1, z);
    if (ground === Block.Water || ground === Block.OnsenTeal || ground === Block.ZenGravel) reserve(x, x, z, z);
    for (let y = 2; y < WORLD_HEIGHT; y++) {
      if (readVoxel(world, x, y, z) === Block.Air) continue;
      reserve(x - 1, x + 1, z - 1, z + 1);
      break;
    }
  }
  reserve(0, WORLD_WIDTH - 1, 0, VIADUCT.maxZ + 2);
  reserve(250, 279, 0, WORLD_DEPTH - 1);
  reserve(247, WORLD_WIDTH - 1, RIVER.bridge.minZ - 3, RIVER.bridge.maxZ + 3);
  reserve(247, WORLD_WIDTH - 1, RIVER.taikobashi.minZ - 2, RIVER.taikobashi.maxZ + 2);
  reserve(126, 133, 154, 160);
  for (const { minX, maxX, minZ, maxZ } of [FERRIS_WHEEL, HERITAGE_HALL]) {
    reserve(minX - 1, maxX + 1, minZ - 1, maxZ + 1);
  }

  // Keep the destinations and pedestrian approaches open within each landmark district.
  reserve(TOWER.minX, TOWER.maxX, TOWER.minZ, TOWER.maxZ);
  const dog = SHIBUYA.hachiko;
  reserve(dog.x - 8, dog.x + 8, dog.z - 4, dog.z + 8);
  const { axisX, pagodaZ } = ASAKUSA;
  reserve(axisX - 8, axisX + 8, ASAKUSA.minZ, ASAKUSA.maxZ);
  reserve(axisX - 16, axisX + 16, pagodaZ - 16, pagodaZ + 16);
  reserve(160, 192, 170, 234);
  reserve(51, 79, 220, 243);
  for (const area of [ONSEN.bamboo, ONSEN.garden]) reserve(area.minX, area.maxX, area.minZ, area.maxZ);
  reserve(42, 76, 243, 247);
  reserve(ONSEN.entrance.x - 2, ONSEN.entrance.x + 2, ONSEN.entrance.z, ONSEN.maxZ);
  reserve(HANAMACHI.minX, HANAMACHI.maxX, 172, 184);
  reserve(ALLEY.minX - 1, ALLEY.maxX + 2, ALLEY.z - 1, ALLEY.z + 2);
  reserve(SHRINE.x - 9, SHRINE.x + 9, SHRINE.minZ, SHRINE.frontZ);
  reserve(SHRINE.x - 9, SHRINE.maxX, SHRINE.frontZ - 3, SHRINE.z + 15);
  reserve(204, 246, 208, 270);
  reserve(CASTLE.x - 2, CASTLE.maxX, CASTLE.minZ, CASTLE.minZ + 2);
  reserve(CASTLE.x - 2, CASTLE.x + 2, CASTLE.minZ, CASTLE.z - 15);

  for (const { axis, minX, maxX, minZ, maxZ } of SECONDARY_STREETS) {
    const center = axis === 'x' ? (minZ + maxZ) >> 1 : (minX + maxX) >> 1;
    for (let z = minZ; z <= maxZ; z++) for (let x = minX; x <= maxX; x++) {
      const across = axis === 'x' ? z : x;
      const along = axis === 'x' ? x : z;
      put(x, 1, z, across === center && along % 8 < 3 ? Block.CrosswalkWhite : Block.Asphalt);
    }
    reserve(minX, maxX, minZ, maxZ);
  }

  // A curb on each side, with poles wholly outside the lane and clear of intersections.
  for (const { axis, minX, maxX, minZ, maxZ } of SECONDARY_STREETS) {
    const start = axis === 'x' ? minX : minZ;
    const end = axis === 'x' ? maxX : maxZ;
    const across = axis === 'x' ? minZ - 1 : minX - 1;
    const opposite = axis === 'x' ? maxZ + 1 : maxX + 1;
    for (let along = start + 5; along <= end - 5; along += 17) {
      const curb = (along - start - 5) % 34 === 0 ? across : opposite;
      const x = axis === 'x' ? along : curb;
      const z = axis === 'x' ? curb : along;
      const dx = Number(axis === 'x');
      const dz = Number(axis === 'z');
      if (!clear(x - dx, x + dx, z - dz, z + dz)) continue;
      fill(put, x, 2, z, x, 4, z, Block.DarkSteel);
      put(x, 5, z, Block.NeonGold);
    }
    if (axis === 'x') {
      reserve(minX, maxX, across, across);
      reserve(minX, maxX, opposite, opposite);
    } else {
      reserve(across, across, minZ, maxZ);
      reserve(opposite, opposite, minZ, maxZ);
    }
  }

  let billboardCount = 0;
  for (const [minX, minZ, width, depth, height, , front] of OFFICE_LOTS) {
    const lot = { minX, maxX: minX + width - 1, minZ, maxZ: minZ + depth - 1 };
    if (buildRooftopBillboard(put, world, lot, front, height + 1, hash(minX, height, minZ))) billboardCount++;
  }
  const sidewalks = [
    ...[29, 46, 63, 79, 97, 112].flatMap((z) => [[AVENUE.min - 3, z, 0, 1], [AVENUE.max + 3, z, 0, 1]]),
    ...[94, 108, 120, 165, 180, 194, 208, 222, 236].map((x) => [x, AVENUE.min - 3, 1, 0]),
    ...[165, 179, 192, 207, 220, 233].map((x) => [x, AVENUE.max + 3, 1, 0]),
  ];
  for (const [x, z, dx, dz] of sidewalks) {
    // The three-cell footprint stays on the outer sidewalk, away from crosswalk approaches.
    if (x === AVENUE.min - 3 && z >= 104) continue;
    if (!clear(x - dx, x + dx, z - dz, z + dz)) continue;
    if ([-1, 0, 1].some((i) => readVoxel(world, x + i * dx, 1, z + i * dz) !== Block.SidewalkTile)) continue;
    put(x, 2, z, Block.DarkSteel);
    drawBillboard((column, row, block) => {
      put(x + (column - 1) * dx, 3 + row, z + (column - 1) * dz, block);
    }, 3, hash(x, 0, z));
    if (dx === 0 && z <= 46) {
      fill(put, x, 2, z - 1, x, 2, z + 1, Block.Concrete);
      fill(put, x, 6, z - 1, x, 6, z + 1, Block.DarkSteel);
      put(x, 3, z, Block.GlassTower);
    }
    reserve(x - dx, x + dx, z - dz, z + dz);
    billboardCount++;
  }

  for (let along = 37; along <= 242; along += 17) {
    if (along >= 122 && along <= 165) continue;
    const west = AVENUE.min - 3;
    const east = AVENUE.max + 3;
    for (const [x, z] of [[west, along], [east, along], [along, west], [along, east]]) {
      const pedestrianPath = x === west && ((z >= 104 && z <= 129) || (z >= 158 && z <= 175));
      if (pedestrianPath || readVoxel(world, x, 1, z) !== Block.SidewalkTile || !clear(x - 1, x + 1, z - 1, z + 1)) continue;
      const seed = hash(x, 0, z);
      if (seed % 5 === 0) {
        fill(put, x, 2, z, x, 4, z, Block.DarkSteel);
        put(x, 3, z, Block.CoolWindow);
        put(x, 4, z, Block.NeonCyan);
      } else {
        buildStreetTree(put, x, z, seed % 3 === 0);
      }
      reserve(x - 1, x + 1, z - 1, z + 1);
    }
  }
  reserve(AVENUE.min - 3, AVENUE.max + 3, 0, WORLD_DEPTH - 1);
  reserve(0, WORLD_WIDTH - 1, AVENUE.min - 3, AVENUE.max + 3);

  const counts: Record<UrbanUse, number> = {
    hiraya: 0, kodate: 0, villa: 0, machiya: 0, shop: 0,
    cbd_twin: 0, cbd_slant: 0, cbd_terrace: 0, zakkyo: 0, mansion: 0,
  };
  const placeLot = (
    lot: DistrictBounds, use: UrbanUse, front: Front, seed: number, roof: number,
    options: { cbd?: boolean; traditionalShop?: boolean; riverwalkShops?: boolean } = {},
  ): void => {
    buildUrbanLot(put, lot, use, front, roof, seed, options.traditionalShop ?? false, options.riverwalkShops ?? false);
    if (options.cbd && (use === 'cbd_terrace' || use === 'zakkyo')) {
      const slab = roof - (use === 'cbd_terrace' ? 2 : 1);
      if (buildRooftopBillboard(put, world, lot, front, slab, seed)) billboardCount++;
    }
    counts[use]++;
    reserve(lot.minX - 1, lot.maxX + 1, lot.minZ - 1, lot.maxZ + 1);
  };

  for (const [minX, minZ, width, depth, use] of SCULPTED_TOWER_SITES) {
    const lot = { minX, maxX: minX + width - 1, minZ, maxZ: minZ + depth - 1 };
    if (!clear(lot.minX, lot.maxX, lot.minZ, lot.maxZ)) continue;
    const seed = hash(minX, 0, minZ);
    placeLot(lot, use, streetFront(world, lot, seed >>> 5), seed, urbanRoof(use, seed, true, WORLD_HEIGHT - 1), { cbd: true });
  }

  // The east-bank walk links three waterfront neighborhoods and passes the wheel's forecourt.
  const northBank = { boardwalk: Block.SidewalkTile, styles: ['hiraya', 'shop'], top: 10, midtown: false } as const;
  const midtown = { boardwalk: Block.SidewalkTile, styles: ['cbd_terrace', 'mansion', 'cbd_slant'], top: 28, midtown: true } as const;
  const boatmanQuarter = { boardwalk: Block.Wood, styles: ['machiya', 'hiraya', 'kodate'], top: 12, midtown: false } as const;
  const waterfront = [
    [25, FERRIS_WHEEL.minZ - 2, northBank], [FERRIS_WHEEL.maxZ + 2, 130, northBank],
    [157, 193, midtown], [209, 286, boatmanQuarter],
  ] as const;
  fill(put, 279, 1, FERRIS_WHEEL.minZ - 1, 279, 1, FERRIS_WHEEL.maxZ + 1, northBank.boardwalk);
  for (const [start, end, bank] of waterfront) {
    fill(put, 279, 1, start, 279, 1, end, bank.boardwalk);
    let lots = 0;
    for (let z = start; z + 7 <= end;) {
      const use = bank.styles[lots % bank.styles.length];
      const seed = hash(280, 0, z);
      const length = Math.min(bank.midtown ? 11 : 8 + seed % 3, end - z + 1);
      const lot = { minX: 280, maxX: 285, minZ: z, maxZ: z + length - 1 };
      if (!clear(lot.minX, lot.maxX, lot.minZ, lot.maxZ)) {
        z++;
        continue;
      }
      const minimum = bank.midtown ? 21 : URBAN_DIMENSIONS[use][2];
      const roof = minimum + (seed >>> 12) % (bank.top - minimum + 1);
      placeLot(lot, use, 'west', seed, roof, { traditionalShop: !bank.midtown, riverwalkShops: bank.midtown });
      lots++;
      z += length + 1;
      if (!bank.midtown && z + 3 <= end && clear(280, 284, z, z + 2)) {
        if (lots % 2 === 0) buildGroveTree(put, 282, z + 1, 8, true);
        else buildStreetTree(put, 282, z + 1, true);
        reserve(280, 284, z, z + 2);
        z += 3;
      }
    }
  }
  reserve(280, WORLD_WIDTH - 1, 0, WORLD_DEPTH - 1);

  for (let z = VIADUCT.maxZ + 3; z < WORLD_DEPTH; z++) for (let x = 0; x < 250; x++) {
    if (reserved[voxelIndex(x, 0, z)]) continue;
    const seed = hash(x, 0, z);
    const zone = heritageZone(x, x, z, z);
    if (zone === 'park' && (x % 15 !== 1 || z % 13 !== 7)) continue;
    const quiet = x < 91;
    const core = zone === null && ((x >= 92 && x <= 175 && z <= 130)
      || (x >= 2 && x <= 21 && z <= 86) || (x >= 156 && z >= 157 && z <= 169));
    const commercial = zone !== 'park' && (z <= 34 || Math.abs(x - AVENUE.center) <= 23
      || Math.abs(z - AVENUE.center) <= 23 || (zone === 'asakusa' && Math.abs(x - ASAKUSA.axisX) <= 23));
    const styles = zone === 'park' ? PARK_STYLES : zone === 'asakusa' ? HERITAGE_STYLES
      : zone === 'sacred' ? QUIET_STYLES : core ? CBD_STYLES : quiet ? QUIET_STYLES : TRANSITION_STYLES;
    const start = seed % styles.length;
    const stationFront = zone === null && x >= 29 && x < TOWER.maxX && z <= 27;
    const fallback: readonly UrbanUse[] = zone === 'park' ? [] : [quiet || zone ? 'machiya' : 'zakkyo', 'kodate'];
    const options = new Set<UrbanUse>([
      ...(stationFront ? ['cbd_terrace' as const] : []),
      ...(commercial && seed % 3 === 0 ? ['shop' as const] : []),
      ...styles.slice(start), ...styles.slice(0, start), ...fallback,
    ]);

    for (const use of options) {
      const [minimum, maximum] = URBAN_DIMENSIONS[use];
      const range = maximum - minimum + 1;
      const targetWidth = maximum - (seed >>> 4) % Math.min(range, 3);
      const targetDepth = maximum - (seed >>> 8) % Math.min(range, 3);
      let width = 0;
      let depth = 0;
      let rowWidth = targetWidth;
      for (let dz = 0; dz < targetDepth && rowWidth >= minimum; dz++) {
        while (rowWidth >= minimum && (!clear(x, x + rowWidth - 1, z + dz, z + dz)
          || heritageZone(x, x + rowWidth - 1, z, z + dz) !== zone)) rowWidth--;
        if (dz + 1 >= minimum && rowWidth >= minimum && rowWidth * (dz + 1) > width * depth) {
          width = rowWidth;
          depth = dz + 1;
        }
      }
      if (width === 0) continue;
      const lot = { minX: x, maxX: x + width - 1, minZ: z, maxZ: z + depth - 1 };
      const roof = urbanRoof(use, seed, core, zone === null ? WORLD_HEIGHT - 1 : 13);
      placeLot(lot, use, streetFront(world, lot, seed >>> 5), seed, roof, { cbd: core, traditionalShop: zone !== null });
      break;
    }
  }


  // Plant the Edo park's clear ground and leave its paths and teahouses intact.
  for (let z = 175; z < WORLD_DEPTH; z++) for (let x = 196; x < 250; x++) {
    if (!reserved[voxelIndex(x, 0, z)]) put(x, 1, z, Block.Grass);
  }
  for (let z = 27; z < WORLD_DEPTH - 2; z += 5) for (let x = 2; x < 248; x += 4) {
    const seed = hash(x, 1, z);
    const park = x >= 198 && z >= 177;
    const radius = park && seed % 3 !== 0 ? 2 : 1;
    if ((!park && seed % 3 !== 0) || !clear(x - radius, x + radius, z - radius, z + radius)) continue;
    fill(put, x - radius, 1, z - radius, x + radius, 1, z + radius, Block.Grass);
    if (radius === 2) buildGroveTree(put, x, z, 8 + seed % 6, false);
    else buildStreetTree(put, x, z, seed % 2 === 0);
    reserve(x - radius, x + radius, z - radius, z + radius);
  }
  return { styleCounts: Object.freeze(counts), billboardCount };
}

function buildTokyoWorld(): { world: Uint8Array; styleCounts: Readonly<Record<UrbanUse, number>>; billboardCount: number } {
  const world: Uint8Array = new Uint8Array(WORLD_VOLUME);
  const put: Put = (x, y, z, block) => {
    if (isInsideWorld(x, y, z)) world[voxelIndex(x, y, z)] = block;
  };

  layStreets(put);
  buildStreetFurniture(put);
  buildShibaPark(put);
  buildHachikoPlaza(put);
  buildMediaTower(put);
  for (const lot of OFFICE_LOTS) buildOffice(put, lot);
  buildAsakusa(put);
  buildMatsuri(put);
  buildOnsen(put);
  buildHanamachi(put);
  buildAlley(put);
  buildShrineQuarter(put);
  buildCastle(put);
  buildRiverfront(put);
  buildTaikobashi(put);
  for (const [x, crown, z] of SCULPTED_SAKURA) {
    const inPromenade = x === RIVER.promenadeX;
    buildSakura(inPromenade ? (bx, y, bz, block) => {
      if (bx >= RIVER.bridge.firstRiseX && bx < RIVER.bankX) put(bx, y, bz, block);
    } : put, x, z, crown);
  }
  buildShrineForest(put);
  buildViaduct(put);
  const fabric = buildUrbanFabric(put, world);
  buildFerrisWheel(put);
  buildHeritageHall(put);
  return { world, ...fabric };
}

const { world: initialWorld, styleCounts, billboardCount } = buildTokyoWorld();
export const BILLBOARD_COUNT: number = billboardCount;
export const URBAN_STYLE_COUNTS: Readonly<Record<UrbanUse, number>> = styleCounts;
export const URBAN_INFILL_COUNT = Object.values(URBAN_STYLE_COUNTS).reduce((total, count) => total + count, 0);

export function generateTokyoWorld(): Uint8Array {
  return initialWorld.slice();
}
