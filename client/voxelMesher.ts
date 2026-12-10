import { BufferGeometry, DoubleSide, Float32BufferAttribute, Group, Int16BufferAttribute, Mesh, MeshBasicMaterial, MeshStandardMaterial, Uint8BufferAttribute, Vector2 } from 'three';
import { Block, BLOCKS } from '../shared/blocks.js';
import type { BlockId } from '../shared/blocks.js';
import { CASTLE, CHUNK_SIZE, FERRIS_WHEEL, HERITAGE_HALL, readVoxel, VIADUCT, voxelIndex, WORLD_HEIGHT, WORLD_WIDTH } from '../shared/tokyoWorld.js';
import { getBlockPbrMaps, getMetalRoofUv, getTileUv } from './textures.js';
import type { TextureFace } from './textures.js';

type Axis = readonly [number, number, number];
type Box = readonly [number, number, number, number, number, number];
type BlockReader = (x: number, y: number, z: number) => BlockId;
type MicroMask = (x: number, y: number, z: number, block: BlockId) => boolean;

interface Face {
  normal: Axis;
  origin: Axis;
  u: Axis;
  v: Axis;
  shade: number;
  texture: TextureFace;
}

const FACES: readonly Face[] = [
  { normal: [1, 0, 0], origin: [1, 0, 1], u: [0, 0, -1], v: [0, 1, 0], shade: 0.77, texture: 'side' },
  { normal: [-1, 0, 0], origin: [0, 0, 0], u: [0, 0, 1], v: [0, 1, 0], shade: 0.88, texture: 'side' },
  { normal: [0, 1, 0], origin: [0, 1, 1], u: [1, 0, 0], v: [0, 0, -1], shade: 1, texture: 'top' },
  { normal: [0, -1, 0], origin: [0, 0, 0], u: [1, 0, 0], v: [0, 0, 1], shade: 0.56, texture: 'bottom' },
  { normal: [0, 0, 1], origin: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0], shade: 0.92, texture: 'side' },
  { normal: [0, 0, -1], origin: [1, 0, 0], u: [-1, 0, 0], v: [0, 1, 0], shade: 0.69, texture: 'side' },
];
const CORNERS = [[0, 0], [1, 0], [1, 1], [0, 1]] as const;
const AO_LEVELS = [1, 0.86, 0.72, 0.54] as const;
const FULL_BLOCK: Box = [0, 0, 0, 1, 1, 1];
const [EAST, WEST, TOP, , SOUTH, NORTH] = FACES;
const NORMAL_SCALE = 32767;
const CORNICE = 1;
const SPANDREL = 2;

interface MeshBuffers {
  positions: number[];
  normals: number[];
  uvs: number[];
  colors: number[];
  indices: number[];
}

export function createChunkMaterials() {
  const { map, normalMap, roughnessMap } = getBlockPbrMaps();
  return {
    opaque: new MeshStandardMaterial({
      map, normalMap, normalScale: new Vector2(1.18, 1.18), roughnessMap,
      vertexColors: true, roughness: 1, metalness: 0.14,
    }),
    transparent: new MeshStandardMaterial({
      map, normalMap, normalScale: new Vector2(0.45, 0.45), roughnessMap,
      vertexColors: true, transparent: true, opacity: 0.76, roughness: 1,
      metalness: 0.35, depthWrite: false, side: DoubleSide, forceSinglePass: true,
    }),
    emissive: new MeshBasicMaterial({ map, vertexColors: true }),
  };
}

type ChunkMaterials = ReturnType<typeof createChunkMaterials>;

function buffers(): MeshBuffers {
  return { positions: [], normals: [], uvs: [], colors: [], indices: [] };
}

function surfaceHeight(block: BlockId): number {
  switch (block) {
    case Block.Asphalt:
    case Block.CrosswalkWhite: return 0.86;
    case Block.Water:
    case Block.OnsenTeal: return 0.82;
    case Block.Air:
    case Block.LanternRed:
    case Block.TrackRail: return 0;
    default: return 1;
  }
}

function blocksLight(at: BlockReader, x: number, y: number, z: number): number {
  const block = at(x, y, z);
  return !BLOCKS[block].transparent && surfaceHeight(block) > 0 ? 1 : 0;
}

function cornerOcclusion(at: BlockReader, x: number, y: number, z: number, u: Axis, v: Axis, su: number, sv: number): number {
  const ux = su * u[0];
  const uy = su * u[1];
  const uz = su * u[2];
  const vx = sv * v[0];
  const vy = sv * v[1];
  const vz = sv * v[2];
  const sideU = blocksLight(at, x + ux, y + uy, z + uz);
  const sideV = blocksLight(at, x + vx, y + vy, z + vz);
  if (sideU && sideV) return 3;
  return sideU + sideV + blocksLight(at, x + ux + vx, y + uy + vy, z + uz + vz);
}

function addFace(
  target: MeshBuffers, originX: number, y: number, originZ: number, face: Face, block: BlockId,
  box: Box, aoAt?: (u: number, v: number) => number,
  alternate = false, rotate = false, uvBottom = 0, uvTop = 1,
): void {
  const { normal, origin, u, v } = face;
  const tile = getTileUv(block, face.texture, alternate);
  const [x0, y0, z0, x1, y1, z1] = box;
  const emissive = BLOCKS[block].emissive;
  const first = target.positions.length / 3;
  let diagonal = 0;
  for (let i = 0; i < CORNERS.length; i++) {
    const [du, dv] = CORNERS[i];
    const ao = AO_LEVELS[aoAt?.(du * 2 - 1, dv * 2 - 1) ?? 0];
    diagonal += i % 2 === 0 ? ao : -ao;
    const brightness = Math.round(255 * (emissive ? 0.81 + 0.19 * ao : ao * (0.3 + 0.7 * face.shade)));
    target.positions.push(
      originX + x0 + (origin[0] + du * u[0] + dv * v[0]) * (x1 - x0),
      y + y0 + (origin[1] + du * u[1] + dv * v[1]) * (y1 - y0),
      originZ + z0 + (origin[2] + du * u[2] + dv * v[2]) * (z1 - z0),
    );
    target.normals.push(normal[0] * NORMAL_SCALE, normal[1] * NORMAL_SCALE, normal[2] * NORMAL_SCALE);
    const vRatio = (rotate ? 1 - du : dv) ? uvTop : uvBottom;
    target.uvs.push((rotate ? dv : du) ? tile.u1 : tile.u0, tile.v0 + (tile.v1 - tile.v0) * vRatio);
    target.colors.push(brightness, brightness, brightness);
  }
  if (diagonal > 0) target.indices.push(first, first + 1, first + 3, first + 1, first + 2, first + 3);
  else target.indices.push(first, first + 1, first + 2, first, first + 2, first + 3);
}

function hasWindowRelief(block: BlockId): boolean {
  return block === Block.WarmWindow || block === Block.CoolWindow || block === Block.GlassTower || block === Block.ShojiWall;
}

function hasWallRelief(block: BlockId): boolean {
  return block === Block.Concrete || block === Block.DarkSteel || block === Block.PlasterWhite;
}

function isHeritageBrick(block: BlockId, x: number, y: number, z: number): boolean {
  return (block === Block.TowerRed || block === Block.ToriiVermilion) && y >= 3 && y <= 9
    && x >= HERITAGE_HALL.minX && x <= HERITAGE_HALL.maxX && z >= HERITAGE_HALL.minZ && z <= HERITAGE_HALL.maxZ;
}

function isCastleRampart(x: number, y: number, z: number): boolean {
  return y <= 10 && x >= CASTLE.x - 16 && x <= CASTLE.x + 16 && z >= CASTLE.z - 16 && z <= CASTLE.z + 16;
}

function isFerrisStructure(x: number, z: number): boolean {
  return x >= FERRIS_WHEEL.minX && x <= FERRIS_WHEEL.maxX && z >= FERRIS_WHEEL.minZ && z <= FERRIS_WHEEL.maxZ;
}

function isHeritageRoof(x: number, y: number, z: number): boolean {
  return y >= 11 && x >= HERITAGE_HALL.minX && x <= HERITAGE_HALL.maxX
    && z >= HERITAGE_HALL.minZ && z <= HERITAGE_HALL.maxZ;
}

function isViaductZone(z: number): boolean {
  return z >= VIADUCT.minZ && z <= VIADUCT.maxZ;
}

function isNeonSign(block: BlockId): boolean {
  return block === Block.NeonPink || block === Block.NeonCyan || block === Block.NeonGold || block === Block.NeonEmerald;
}

function facadeBox(face: Face, left: number, right: number, bottom: number, top: number, back: number, front: number): Box {
  const { origin, u, normal } = face;
  const x0 = origin[0] + left * u[0] + back * normal[0];
  const z0 = origin[2] + left * u[2] + back * normal[2];
  const x1 = origin[0] + right * u[0] + front * normal[0];
  const z1 = origin[2] + right * u[2] + front * normal[2];
  return [Math.min(x0, x1), bottom, Math.min(z0, z1), Math.max(x0, x1), top, Math.max(z0, z1)];
}

function addWallBand(
  target: MeshBuffers, x: number, y: number, z: number, face: Face, block: BlockId,
  bottom: number, top: number, depth: number, capLeft: boolean, capRight: boolean,
  left = 0, right = 1,
): void {
  const box = facadeBox(face, left, right, bottom, top, 0, depth);
  for (const side of FACES) {
    const tangent = side.normal[0] * face.u[0] + side.normal[2] * face.u[2];
    if (side === face || side.normal[1] !== 0 || (tangent < 0 && capLeft) || (tangent > 0 && capRight)) {
      addFace(target, x, y, z, side, block, box, undefined, true, false,
        side === face && bottom >= 0 ? bottom : 0, side === face && bottom >= 0 ? top : 1);
    }
  }
}

function addNeonSign(
  steel: MeshBuffers, glow: MeshBuffers, x: number, y: number, z: number, face: Face, block: BlockId, alternate: boolean,
): void {
  const border = 0.06;
  const inside = 1 - border;
  const panel = 0.03;
  const rim = 0.055;
  const bars = [[0, 1, 0, border], [0, 1, inside, 1], [0, border, border, inside], [inside, 1, border, inside]] as const;
  for (const [left, right, bottom, top] of bars) {
    const box = facadeBox(face, left, right, bottom, top, 0, rim);
    const recess = facadeBox(face, left, right, bottom, top, panel, rim);
    addFace(steel, x, y, z, face, Block.DarkSteel, box, undefined, true);
    for (const side of FACES) {
      const tangent = side.normal[0] * face.u[0] + side.normal[2] * face.u[2];
      const vertical = side.normal[1];
      const outside = (tangent < 0 && left === 0) || (tangent > 0 && right === 1)
        || (vertical < 0 && bottom === 0) || (vertical > 0 && top === 1);
      const insideLip = (tangent > 0 && right === border) || (tangent < 0 && left === inside)
        || (vertical > 0 && top === border) || (vertical < 0 && bottom === inside);
      if (outside || insideLip) addFace(steel, x, y, z, side, Block.DarkSteel, outside ? box : recess, undefined, true);
    }
  }
  addFace(glow, x, y, z, face, block, facadeBox(face, border, inside, border, inside, panel, panel), undefined, alternate);
}

type RoofAxis = 'x' | 'z';
type RoofKnot = readonly [position: number, height: number];
type RoofPitch = readonly RoofKnot[];
type RoofBlock = typeof Block.RoofTile | typeof Block.DarkSteel;

interface RoofSpan {
  min: number;
  max: number;
  eave: number;
  peak: number;
  highAtMax: boolean;
}

interface RoofProfile {
  block: RoofBlock;
  x: RoofPitch;
  z: RoofPitch;
  topY: number;
  thickness: number;
  xSpan?: RoofSpan;
  zSpan?: RoofSpan;
  eaveY?: number;
  support?: BlockId;
  upperWall?: BlockId;
}

const ROOF_AXES = ['x', 'z'] as const;
const ROOF_SIDES = [EAST, WEST, SOUTH, NORTH] as const;
const ROOF_LOOKAHEAD = 10;
// A column can find a ridge, follow it to the far eave, and meet the neighboring chunk's roof.
export const ROOF_REBUILD_RADIUS = 2 * ROOF_LOOKAHEAD + 2;
const FLAT_PITCH: RoofPitch = [[0, 1], [1, 1]];
const UNBOUNDED_PITCH: RoofPitch = [[0, Infinity], [1, Infinity]];
const EPSILON = 1e-7;

function pitchAt(pitch: RoofPitch, t: number): number {
  for (let i = 1; i < pitch.length; i++) {
    const [a, h0] = pitch[i - 1];
    const [b, h1] = pitch[i];
    if (t <= b || i === pitch.length - 1) return h0 === h1 ? h0 : h0 + (h1 - h0) * (t - a) / (b - a);
  }
  return pitch[0][1];
}

function roofBlock(block: BlockId): block is RoofBlock {
  return block === Block.RoofTile || block === Block.DarkSteel;
}

function roofSupport(block: BlockId): boolean {
  return BLOCKS[block].solid && block !== Block.LanternRed && block !== Block.BannerCrimson;
}

function sameSpan(a?: RoofSpan, b?: RoofSpan): boolean {
  return a === b || !!a && !!b && a.min === b.min && a.max === b.max
    && a.eave === b.eave && a.peak === b.peak && a.highAtMax === b.highAtMax;
}

function roofStep(at: BlockReader, block: RoofBlock, x: number, y: number, z: number): number | undefined {
  // Find the top of the neighboring course at this height, without jumping to another storey.
  if (at(x, y + 1, z) === block && at(x, y + 2, z) !== block) {
    if (block === Block.RoofTile || at(x, y + 2, z) === Block.Air) return y + 1;
  }
  if (at(x, y, z) === block && at(x, y + 1, z) !== block) {
    if (block === Block.RoofTile || at(x, y + 1, z) === Block.Air) return y;
  }
  if (at(x, y - 1, z) === block && (block === Block.RoofTile
    ? at(x, y, z) !== block : at(x, y, z) === Block.Air)) return y - 1;
  return undefined;
}

function preferSpan(candidate: RoofSpan, current: RoofSpan | undefined): boolean {
  if (!current) return true;
  if (candidate.peak !== current.peak) return candidate.peak > current.peak;
  if (candidate.eave !== current.eave) return candidate.eave < current.eave;
  const width = candidate.max - candidate.min, currentWidth = current.max - current.min;
  return width === currentWidth ? candidate.min < current.min : width > currentWidth;
}

function scanRoofSpan(at: BlockReader, block: RoofBlock, x: number, y: number, z: number, axis: RoofAxis): RoofSpan | undefined {
  const tile = block === Block.RoofTile;
  const position = axis === 'x' ? x : z;
  const step = (p: number, h: number): number | undefined =>
    roofStep(at, block, axis === 'x' ? p : x, h, axis === 'z' ? p : z);

  // Start at the ridge so all rows use the same endpoints, including columns beside a chunk edge.
  const flank = (ridge: number, peak: number, direction: number) => {
    let last = ridge, low = peak, valley = ridge, ridgeEnd = ridge;
    for (let n = 1; n <= ROOF_LOOKAHEAD; n++) {
      const p = ridge + direction * n;
      const h = step(p, low);
      if (h === undefined) break;
      if (h > low) {
        if (low === peak) return undefined;
        // Split a shared valley between its two roofs, even when several columns are level.
        const middle = Math.ceil((valley + last) / 2);
        return { end: direction > 0 ? middle - 1 : middle, low, ridgeEnd, valley: true };
      }
      if (h < low) valley = p;
      if (h === peak) ridgeEnd = p;
      last = p;
      low = h;
    }
    return { end: last, low, ridgeEnd, valley: false };
  };

  let result: RoofSpan | undefined;
  let previousRidge = Infinity;
  for (const direction of [-1, 1]) {
    let ridge = position, peak = y;
    for (let n = 1; n <= ROOF_LOOKAHEAD; n++) {
      const p = position + direction * n;
      const h = step(p, peak);
      if (h === undefined || h < peak) break;
      if (h > peak) ridge = p;
      peak = h;
    }
    if (ridge === previousRidge) continue;
    previousRidge = ridge;
    const left = flank(ridge, peak, -1), right = flank(ridge, peak, 1);
    if (!left || !right) continue;
    let min = left.end, max = right.end;
    const eave = Math.min(left.low, right.low);
    if (tile) {
      if (left.low === peak || right.low === peak) continue;
      // A flat wing can continue the eave course of a symmetric gable on one side.
      const before = left.ridgeEnd - min, after = max - right.ridgeEnd;
      if (!left.valley && !right.valley && left.low === right.low && Math.abs(before - after) > 1) {
        const reach = Math.min(before, after);
        const trim = before > after ? left.ridgeEnd - reach : right.ridgeEnd + reach;
        if (step(trim, eave) === eave) {
          if (before > after) min = trim;
          else max = trim;
        }
      }
    } else if (peak - eave < 2 || peak - eave > 4 || eave < 6 || peak > 13
      || (left.low !== peak && right.low !== peak) || max - min < 4) {
      continue;
    }
    if (position < min || position > max) continue;
    const candidate = { min, max, eave, peak, highAtMax: !tile && right.low === peak };
    if (preferSpan(candidate, result)) result = candidate;
  }
  return result;
}

function curvePitch(span: RoofSpan, column: number, topY: number, metal: boolean, overhang: boolean): RoofPitch {
  const center = (span.min + span.max + 1) * 0.5;
  const halfSpan = (span.max - span.min + 1) * 0.5;
  const surfaceY = (pos: number): number => {
    if (metal) {
      const t = (pos - span.min) / (2 * halfSpan);
      return span.eave + 0.22 + (span.peak - span.eave + 0.56) * (span.highAtMax ? t : 1 - t);
    }
    const t = Math.max(0, 1 - Math.abs(pos - center) / halfSpan);
    return span.eave + 0.22 + (span.peak - span.eave + 0.62) * t ** 1.48;
  };
  const knots: RoofKnot[] = [[0, surfaceY(column) - topY]];
  if (!metal && column < center && center < column + 1) knots.push([center - column, surfaceY(center) - topY]);
  knots.push([1, surfaceY(column + 1) - topY]);
  if (overhang && column === span.min) knots.unshift([-0.18, span.eave + 0.27 - topY]);
  if (overhang && column === span.max) knots.push([1.18, span.eave + 0.27 - topY]);
  return knots;
}

function edgePitch(direction: number, outer: number, inner: number, depth = 1, row = 0): RoofPitch {
  const overhang = 0.16;
  const at = (distance: number): number => inner + (outer - inner) * distance / (depth + overhang);
  const start = row === depth - 1 ? 1 + overhang : 1;
  const pitch: RoofKnot[] = [[0, at(row)], [start, at(row + start)]];
  if (direction < 0) return pitch.reverse().map(([p, h]) => [1 - p, h]);
  return pitch;
}

function flatRoofProfile(at: BlockReader, x: number, y: number, z: number, block: RoofBlock): RoofProfile | null {
  const tile = block === Block.RoofTile;
  const roof = (dx: number, dz: number): boolean => at(x + dx, y, z + dz) === block
    && at(x + dx, y + 1, z + dz) !== block;
  const above = (dx: number, dz: number): BlockId => at(x + dx, y + 1, z + dz);
  const wall = (block: BlockId): boolean => roofSupport(block) && (!BLOCKS[block].emissive
    || block === Block.WarmWindow || block === Block.CoolWindow || block === Block.ShojiWall)
    && block !== Block.RoofTile && block !== Block.Grass && block !== Block.SakuraLeaves
    && block !== Block.SakuraLight && block !== Block.BambooGreen;
  const tallerWall = (dx: number, dz: number): boolean => {
    const upper = above(dx, dz);
    return wall(upper) && (upper !== Block.DarkSteel
      || wall(at(x + dx, y, z + dz)) || wall(at(x + dx, y + 2, z + dz)));
  };
  const air = (dx: number, dz: number): boolean => at(x + dx, y, z + dz) === Block.Air;
  const below = (dx: number, dz: number): BlockId => at(x + dx, y - 1, z + dz);
  const support = (dx: number, dz: number): boolean => roofSupport(below(dx, dz));
  const canopySupport = (dx: number, dz: number): boolean => support(dx, dz) && below(dx, dz) !== Block.DarkSteel;
  const supported = support(0, 0);
  const profile: RoofProfile = { block, x: FLAT_PITCH, z: FLAT_PITCH, topY: y, thickness: 0.18 };
  if (at(x, y - 1, z) === block) return null;

  for (const { normal: [dx, , dz] } of tile ? ROOF_SIDES : []) {
    const axis = dx ? 'x' : 'z';
    const direction = dx || dz;
    // Timber shop canopies include a second row directly below the upper facade.
    if (air(dx, dz) && !canopySupport(0, 0) && tallerWall(-dx, -dz)) {
      const innerRow = Number(roof(-dx, -dz));
      profile[axis] = edgePitch(direction, 0.22, 0.66, 1 + innerRow, innerRow);
      return { ...profile, thickness: 0.20 };
    }
    if (tallerWall(0, 0) && roof(dx, dz) && !canopySupport(dx, dz)
      && above(dx, dz) !== Block.Grass && air(2 * dx, 2 * dz)) {
      profile[axis] = edgePitch(direction, 0.22, 0.66, 2);
      return { ...profile, thickness: 0.20, upperWall: above(0, 0) };
    }
  }
  if (wall(above(0, 0))) return null;

  // Narrow perimeter caps have a low crown, including across the openings between posts.
  const crown: RoofPitch = [[0, 0.30], [1, 0.30]];
  for (const { normal: [dx, , dz], u: [tx, , tz] } of tile ? [EAST, SOUTH] : []) {
    if (!air(dx, dz) || !air(-dx, -dz) || ![-1, 1].some((s) => roof(s * tx, s * tz))) continue;
    if (supported || [-2, -1, 1, 2].some((n) => roof(n * tx, n * tz) && support(n * tx, n * tz))) {
      return { ...profile, x: crown, z: crown, thickness: supported ? 0 : 0.22 };
    }
  }

  if (supported) {
    for (const dx of tile ? [-1, 1] : []) for (const dz of [-1, 1]) {
      if (air(dx, 0) && air(0, dz) && roof(-dx, 0) && roof(0, -dz) && !roof(-dx, -dz)) {
        return { ...profile, x: crown, z: crown, thickness: 0 };
      }
    }
    return { ...profile, support: below(0, 0) };
  }
  if (above(0, 0) === Block.Grass || above(0, 0) === Block.SakuraLeaves) return profile;
  for (const { normal: [dx, , dz] } of ROOF_SIDES) {
    if (!air(dx, dz) || !roof(-dx, -dz)) continue;
    const corner = [-1, 1].some((side) => {
      const tx = dz * side, tz = dx * side;
      return air(tx, tz) && roof(-dx - tx, -dz - tz) && support(-dx - tx, -dz - tz);
    });
    if (!support(-dx, -dz) && !corner) continue;
    const pitch: RoofPitch = [[0, 0.96], [1.16, 0.78]];
    profile[dx ? 'x' : 'z'] = dx + dz > 0 ? pitch : pitch.slice().reverse().map(([p, h]) => [1 - p, h]);
  }
  return profile;
}

function hasSteelPlanter(at: BlockReader, x: number, y: number, z: number): boolean {
  const slab = (bx: number, bz: number): boolean => {
    if (at(bx, y, bz) !== Block.DarkSteel) return false;
    const above = at(bx, y + 1, bz);
    return above === Block.Air || above === Block.Grass;
  };
  // A modern hiraya uses a steel slab with the same grounded planter as the Kawara variant.
  for (const dx of [-1, 1]) {
    for (let nx = dx === -1 ? 0 : 1; nx <= ROOF_LOOKAHEAD && slab(x + nx * dx, z); nx++) {
      const bx = x + nx * dx;
      if (at(bx, y + 1, z) === Block.Grass) return true;
      for (const dz of [-1, 1]) {
        for (let nz = 1; nz <= ROOF_LOOKAHEAD && slab(bx, z + nz * dz); nz++) {
          if (at(bx, y + 1, z + nz * dz) === Block.Grass) return true;
        }
      }
    }
  }
  return false;
}

function createRoofReader(at: BlockReader) {
  const profiles = new Map<number, RoofProfile | null>();
  const spans = { x: new Map<number, RoofSpan | undefined>(), z: new Map<number, RoofSpan | undefined>() };

  const directSpan = (block: RoofBlock, x: number, y: number, z: number, axis: RoofAxis): RoofSpan | undefined => {
    const cache = spans[axis], index = voxelIndex(x, y, z);
    if (!cache.has(index)) cache.set(index, scanRoofSpan(at, block, x, y, z, axis));
    return cache.get(index);
  };
  const wider = (span: RoofSpan, best?: RoofSpan): boolean => !best
    || span.max - span.min > best.max - best.min
    || (span.max - span.min === best.max - best.min && preferSpan(span, best));
  const pitchSpan = (block: RoofBlock, x: number, y: number, z: number, axis: RoofAxis): RoofSpan | undefined => {
    let best = directSpan(block, x, y, z, axis);
    const c = axis === 'x' ? x : z;
    const metal = block === Block.DarkSteel;
    for (const direction of [-1, 1]) {
      const dx = axis === 'z' ? direction : 0, dz = axis === 'x' ? direction : 0;
      let h = y;
      for (let n = 1; n <= ROOF_LOOKAHEAD; n++) {
        const bx = x + dx * n, bz = z + dz * n;
        const next = roofStep(at, block, bx, h, bz);
        if (next === undefined || next < h || (metal && next !== h)) break;
        h = next;
        const span = directSpan(block, bx, h, bz, axis);
        // Tapered gable ends and hipped eaves can hide a ridge in this particular row.
        if (span && c >= span.min && c <= span.max && y >= span.eave && y <= span.peak
          && (metal ? wider(span, best) : preferSpan(span, best))) best = span;
      }
    }
    if (metal && best) {
      // A residential metal shed roof has a multi-column crosswise eave (not a 1-cell spoke or corner rib).
      const { min, max, highAtMax, eave } = best;
      const low = highAtMax ? min : max;
      const bx = axis === 'x' ? low : x, bz = axis === 'z' ? low : z;
      const dx = axis === 'z' ? 1 : 0, dz = axis === 'x' ? 1 : 0;
      let width = 1;
      for (const dir of [-1, 1]) {
        for (let step = 1; step <= 3 && roofStep(at, block, bx + dir * dx * step, eave, bz + dir * dz * step) === eave; step++) {
          width++;
        }
      }
      if (width < 3) return undefined;
    }
    return best;
  };

  const pitchedProfile = (block: RoofBlock, x: number, y: number, z: number, xSpan?: RoofSpan, zSpan?: RoofSpan): RoofProfile => {
    const metal = block === Block.DarkSteel;
    const pitch = (axis: RoofAxis, span: RoofSpan | undefined): RoofPitch => {
      if (!span) return UNBOUNDED_PITCH;
      const column = axis === 'x' ? x : z;
      const d = column === span.min ? -1 : column === span.max ? 1 : 0;
      const overhang = !metal && d !== 0 && roofStep(at, block,
        x + (axis === 'x' ? d : 0), y, z + (axis === 'z' ? d : 0)) === undefined;
      return curvePitch(span, column, y, metal, overhang);
    };
    return {
      block, x: pitch('x', xSpan), z: pitch('z', zSpan),
      topY: y, thickness: metal ? 0.20 : 0.24, xSpan, zSpan,
      eaveY: Math.min(xSpan?.eave ?? Infinity, zSpan?.eave ?? Infinity),
    };
  };

  const naturalProfileAt = (x: number, y: number, z: number, block: RoofBlock): RoofProfile | null => {
    const originalY = y;
    while (at(x, y + 1, z) === block) {
      y++;
      if (block === Block.DarkSteel && y > originalY + 1) return null;
    }
    if (isCastleRampart(x, y, z) || isFerrisStructure(x, z) || isViaductZone(z)) return null;
    if (isHeritageRoof(x, y, z) && y >= 12) return null;
    const above = at(x, y + 1, z);
    if (block === Block.DarkSteel && above !== Block.Air && above !== Block.Grass) return null;
    const index = voxelIndex(x, y, z);
    const cached = profiles.get(index);
    if (cached !== undefined) return cached;
    const metal = block === Block.DarkSteel;
    const allowPitched = !isHeritageRoof(x, y, z) && (!metal || (above === Block.Air && y >= 6 && y <= 13));
    let xSpan = allowPitched ? pitchSpan(block, x, y, z, 'x') : undefined;
    let zSpan = allowPitched ? pitchSpan(block, x, y, z, 'z') : undefined;
    if (metal && xSpan && zSpan) {
      if (wider(xSpan, zSpan)) zSpan = undefined;
      else xSpan = undefined;
    }
    const profile = xSpan || zSpan ? pitchedProfile(block, x, y, z, xSpan, zSpan)
      : !metal || hasSteelPlanter(at, x, y, z) ? flatRoofProfile(at, x, y, z, block) : null;
    profiles.set(index, profile);
    return profile;
  };

  const profileAt = (x: number, y: number, z: number, block: BlockId): RoofProfile | null => {
    if (roofBlock(block)) return naturalProfileAt(x, y, z, block);
    if (block !== Block.PlasterWhite || at(x, y + 1, z) !== Block.Air) return null;
    const index = voxelIndex(x, y, z);
    const cached = profiles.get(index);
    if (cached !== undefined) return cached;
    let profile: RoofProfile | null = null;
    for (const axis of ROOF_AXES) {
      const dx = Number(axis === 'x'), dz = Number(axis === 'z');
      const metal = Block.DarkSteel;
      const low = roofStep(at, metal, x - dx, y, z - dz), high = roofStep(at, metal, x + dx, y, z + dz);
      if (low === undefined || high === undefined) continue;
      const left = naturalProfileAt(x - dx, low, z - dz, metal);
      const right = naturalProfileAt(x + dx, high, z + dz, metal);
      const span = axis === 'x' ? left?.xSpan : left?.zSpan;
      if (!span || !sameSpan(span, axis === 'x' ? right?.xSpan : right?.zSpan)) continue;
      profile = pitchedProfile(metal, x, y, z, axis === 'x' ? span : undefined, axis === 'z' ? span : undefined);
      break;
    }
    profiles.set(index, profile);
    return profile;
  };

  const wallProfiles = new Map<number, RoofProfile | null>();
  const clippedWallAt = (x: number, y: number, z: number, block: BlockId): RoofProfile | null => {
    if (block !== Block.Wood && block !== Block.PlasterWhite) return null;
    const index = voxelIndex(x, y, z);
    const cached = wallProfiles.get(index);
    if (cached !== undefined) return cached;
    let yy = y, above: BlockId;
    do {
      above = at(x, ++yy, z);
    } while (above === Block.Wood || above === Block.PlasterWhite);
    const roof = profileAt(x, yy, z, above) ?? profileAt(x, yy - 1, z, at(x, yy - 1, z));
    const clipped = roof?.eaveY !== undefined && y >= roof.eaveY && (block === Block.Wood || roof.block === Block.DarkSteel)
      ? roof : null;
    wallProfiles.set(index, clipped);
    return clipped;
  };
  return { profileAt, clippedWallAt };
}


function addRoofPolygon(
  target: MeshBuffers, x: number, y: number, z: number, points: readonly Axis[], face: Face, block: BlockId,
  uv?: readonly (readonly [number, number])[], normalAt?: (point: Axis) => Axis,
): void {
  if (points.length < 3) return;
  const [a, b, c] = points;
  const ab = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
  const ac = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
  const nx = ab[1] * ac[2] - ab[2] * ac[1];
  const ny = ab[2] * ac[0] - ab[0] * ac[2];
  const nz = ab[0] * ac[1] - ab[1] * ac[0];
  const length = Math.hypot(nx, ny, nz);
  if (length < EPSILON) return;
  const scale = NORMAL_SCALE / length;
  const { origin, u, v } = face;
  const tile = block === Block.DarkSteel && face.texture === 'top' ? getMetalRoofUv() : getTileUv(block, face.texture);
  const brightness = Math.round(255 * (BLOCKS[block].emissive ? 1 : 0.3 + 0.7 * face.shade));
  const first = target.positions.length / 3;
  for (const [i, point] of points.entries()) {
    const [px, py, pz] = point;
    target.positions.push(x + px, y + py, z + pz);
    const [ax, ay, az] = normalAt?.(point) ?? [nx * scale, ny * scale, nz * scale];
    target.normals.push(Math.round(ax), Math.round(ay), Math.round(az));
    const [du, dv] = uv?.[i] ?? [
      (px - origin[0]) * u[0] + (pz - origin[2]) * u[2],
      (px - origin[0]) * v[0] + (py - origin[1]) * v[1] + (pz - origin[2]) * v[2],
    ];
    target.uvs.push(tile.u0 + Math.max(0, Math.min(1, du)) * (tile.u1 - tile.u0),
      tile.v0 + Math.max(0, Math.min(1, dv)) * (tile.v1 - tile.v0));
    target.colors.push(brightness, brightness, brightness);
  }
  for (let i = 1; i < points.length - 1; i++) target.indices.push(first, first + i, first + i + 1);
}

function addRoofSurfaces(
  target: MeshBuffers, x: number, y: number, z: number, block: BlockId, roof: RoofProfile, worldX: number, worldZ: number,
): void {
  for (let i = 1; i < roof.x.length; i++) for (let j = 1; j < roof.z.length; j++) {
    const [x0, hx0] = roof.x[i - 1], [x1, hx1] = roof.x[i];
    const [z0, hz0] = roof.z[j - 1], [z1, hz1] = roof.z[j];
    const corners = [[x0, hx0, z1, hz1], [x1, hx1, z1, hz1], [x1, hx1, z0, hz0], [x0, hx0, z0, hz0]];
    const differences = corners.map(([, hx, , hz]) => hx - hz);
    const xBeneath = differences.some((d) => d < -EPSILON);
    const zBeneath = differences.some((d) => d > EPSILON);
    for (const axis of xBeneath && zBeneath ? ROOF_AXES : [xBeneath ? 'x' : 'z']) {
      const points: Axis[] = [];
      // Each hip panel follows the lower of the two planes, splitting at their intersection.
      const sign = axis === 'x' ? 1 : -1;
      for (let k = 0; k < corners.length; k++) {
        const [px, hx, pz, hz] = corners[k];
        const next = (k + 1) % corners.length;
        const a = sign * differences[k], b = sign * differences[next];
        const h = axis === 'x' ? hx : hz;
        if (a <= EPSILON) points.push([px, h, pz]);
        if ((a < -EPSILON && b > EPSILON) || (a > EPSILON && b < -EPSILON)) {
          const [qx, ex, qz, ez] = corners[next];
          const t = a / (a - b);
          points.push([px + (qx - px) * t, h + ((axis === 'x' ? ex : ez) - h) * t, pz + (qz - pz) * t]);
        }
      }
      const edge = axis === 'x' ? hx1 >= hx0 ? WEST : EAST : hz1 >= hz0 ? NORTH : SOUTH;
      const top = { ...TOP, origin: edge.origin, u: edge.u, v: [-edge.normal[0], 0, -edge.normal[2]] as Axis };
      const span = axis === 'x' ? roof.xSpan : roof.zSpan;
      const start = axis === 'x' ? x0 : z0, end = axis === 'x' ? x1 : z1;
      let normalAt: ((point: Axis) => Axis) | undefined;
      if (block === Block.RoofTile && span && start >= 0 && end <= 1) {
        const column = axis === 'x' ? worldX : worldZ;
        const center = (span.min + span.max + 1) * 0.5;
        const half = (span.max - span.min + 1) * 0.5;
        const sign = column + (start + end) * 0.5 < center ? 1 : -1;
        const derivativeScale = sign * (span.peak - span.eave + 0.62) * 1.48 / half;
        normalAt = (point) => {
          const pos = column + point[axis === 'x' ? 0 : 2];
          const t = Math.max(0, 1 - Math.abs(pos - center) / half);
          const slope = derivativeScale * t ** 0.48;
          const up = NORMAL_SCALE / Math.hypot(1, slope);
          return axis === 'x' ? [-slope * up, up, 0] : [0, up, -slope * up];
        };
      }
      addRoofPolygon(target, x, y, z, points, top, block, undefined, normalAt);
      if (roof.thickness && !roof.support) {
        const soffit = points.reverse().map(([px, py, pz]): Axis => [px, py - roof.thickness, pz]);
        addRoofPolygon(target, x, y, z, soffit, FACES[3], Block.Wood, undefined, normalAt && ((point) => {
          const [nx, ny, nz] = normalAt(point);
          return [-nx, -ny, -nz];
        }));
      }
    }
  }
}

function roofEdge(roof: RoofProfile, face: Face, adjacent = false): RoofPitch | null {
  const axis = face.normal[0] ? 0 : 2;
  const along = axis === 0 ? 2 : 0;
  const across = axis === 0 ? roof.x : roof.z;
  const pitch = along === 0 ? roof.x : roof.z;
  const [edge, height] = across[(face.normal[axis] > 0) !== adjacent ? across.length - 1 : 0];
  if (adjacent && Math.abs(edge - face.origin[axis] + face.normal[axis]) > EPSILON) return null;
  const knots: RoofKnot[] = [];
  for (let i = 0; i < pitch.length; i++) {
    const [t, h] = pitch[i];
    const previous = pitch[i - 1];
    if (previous && (previous[1] - height) * (h - height) < -EPSILON) {
      const cut = previous[0] + (t - previous[0]) * (height - previous[1]) / (h - previous[1]);
      knots.push([(cut - face.origin[along]) * face.u[along], height]);
    }
    knots.push([(t - face.origin[along]) * face.u[along], Math.min(h, height)]);
  }
  return face.u[along] < 0 ? knots.reverse() : knots;
}

function addRoofBoundary(
  target: MeshBuffers, x: number, y: number, z: number, face: Face, block: BlockId, offset: number,
  edge: RoofPitch, thickness: number, neighbor: RoofPitch | null, neighborThickness = 0, neighborY = 0,
): void {
  if (neighbor && neighborY === 0 && thickness === neighborThickness && edge.length === neighbor.length
    && edge.every(([t, h], i) => t === neighbor[i][0] && Math.abs(h - neighbor[i][1]) < EPSILON)) return;
  const start = edge[0][0], end = edge[edge.length - 1][0];
  const low = neighbor?.[0][0] ?? 0, high = neighbor?.[neighbor.length - 1][0] ?? 0;
  const cuts = edge.map(([t]) => t);
  for (const [t] of neighbor ?? []) if (t > start && t < end && !cuts.includes(t)) cuts.push(t);
  cuts.sort((a, b) => a - b);
  const point = (t: number, h: number): Axis => [
    face.origin[0] + t * face.u[0] + offset * face.normal[0], h,
    face.origin[2] + t * face.u[2] + offset * face.normal[2],
  ];
  const band = (a: number, b: number, l0: number, l1: number, h0: number, h1: number): void => {
    const da = h0 - l0, db = h1 - l1;
    if (da <= EPSILON && db <= EPSILON) return;
    const t = da === db ? 0 : Math.max(0, Math.min(1, da / (da - db)));
    const join = a + (b - a) * t, joinY = l0 + (l1 - l0) * t;
    const points = da <= EPSILON ? [point(join, joinY), point(b, l1), point(b, h1)]
      : db <= EPSILON ? [point(a, l0), point(join, joinY), point(a, h0)]
        : [point(a, l0), point(b, l1), point(b, h1), point(a, h0)];
    const uvs = da <= EPSILON ? [[join, 0], [b, 0], [b, 1]] as const
      : db <= EPSILON ? [[a, 0], [join, 0], [a, 1]] as const : [[a, 0], [b, 0], [b, 1], [a, 1]] as const;
    addRoofPolygon(target, x, y, z, points, face, block, thickness && block === Block.RoofTile ? uvs : undefined);
  };
  for (let i = 1; i < cuts.length; i++) {
    const a = cuts[i - 1], b = cuts[i];
    if (b - a < EPSILON) continue;
    const h0 = pitchAt(edge, a), h1 = pitchAt(edge, b);
    const l0 = thickness ? h0 - thickness : 0, l1 = thickness ? h1 - thickness : 0;
    if (!neighbor || b <= low || a >= high) {
      band(a, b, l0, l1, h0, h1);
      continue;
    }
    const n0 = neighborY + pitchAt(neighbor, a), n1 = neighborY + pitchAt(neighbor, b);
    const m0 = neighborThickness ? n0 - neighborThickness : neighborY;
    const m1 = neighborThickness ? n1 - neighborThickness : neighborY;
    // A neighbor can cover the middle of a thicker edge but leave both the top and underside exposed.
    const splits = [0, 1];
    for (const [d0, d1] of [[h0 - m0, h1 - m1], [l0 - n0, l1 - n1]]) {
      if (d0 * d1 < -EPSILON) splits.splice(1, 0, d0 / (d0 - d1));
    }
    splits.sort((p, q) => p - q);
    for (let j = 1; j < splits.length; j++) {
      const p = splits[j - 1], q = splits[j];
      const t0 = a + (b - a) * p, t1 = a + (b - a) * q;
      const at = (v0: number, v1: number, t: number): number => v0 + (v1 - v0) * t;
      const upper = (t: number): number => Math.min(at(h0, h1, t), at(m0, m1, t));
      const lower = (t: number): number => Math.max(at(l0, l1, t), at(n0, n1, t));
      band(t0, t1, at(l0, l1, p), at(l0, l1, q), upper(p), upper(q));
      band(t0, t1, lower(p), lower(q), at(h0, h1, p), at(h0, h1, q));
    }
  }
}

function addRidgeCap(
  target: MeshBuffers, x: number, y: number, z: number, roof: RoofProfile, center: number,
  joins: (face: Face) => boolean,
): void {
  const span = roof.xSpan ?? roof.zSpan!;
  const alongX = !!roof.xSpan;
  const pitch = alongX ? roof.x : roof.z;
  const negative = alongX ? NORTH : WEST, positive = alongX ? SOUTH : EAST;
  const joinNeg = joins(negative), joinPos = joins(positive);
  const addBar = (halfW: number, y0: number, y1: number, start: number, end: number, block: BlockId, capStart: boolean, capEnd: boolean): void => {
    const lo = Math.max(0, center - halfW), hi = Math.min(1, center + halfW);
    if (hi - lo < EPSILON || y1 - y0 < EPSILON) return;
    const box: Box = alongX ? [lo, y0, start, hi, y1, end] : [start, y0, lo, end, y1, hi];
    for (const face of FACES) {
      if (face === FACES[3] || (face === negative && !capStart) || (face === positive && !capEnd)) continue;
      const side = face.normal[alongX ? 0 : 2];
      if ((side < 0 && center - halfW < 0) || (side > 0 && center + halfW > 1)) continue;
      addFace(target, x, y, z, face, block, box, undefined, false, !alongX);
    }
  };
  const lo = Math.max(0, center - 0.14), hi = Math.min(1, center + 0.14);
  if (hi - lo < EPSILON) return;
  const a = joinNeg ? 0 : -0.06, b = joinPos ? 1 : 1.06;
  const bottom = Math.min(pitchAt(pitch, lo), pitchAt(pitch, hi));
  const mainTop = span.peak + 0.99 - y;
  // Main Ōmune (large ridge beam) + stepped upper crest bar.
  addBar(0.14, bottom, mainTop, a, b, Block.RoofTile, !joinNeg, !joinPos);
  addBar(0.08, mainTop, mainTop + 0.09, a, b, Block.RoofTile, !joinNeg, !joinPos);
  // Sculpted Onigawara gable-end finial tiles where the ridge meets open sky.
  if (!joinNeg) {
    addBar(0.17, bottom + 0.02, mainTop + 0.19, -0.10, 0.04, Block.RoofTile, true, true);
    addBar(0.11, mainTop + 0.19, mainTop + 0.27, -0.09, 0.01, Block.DarkSteel, true, true);
  }
  if (!joinPos) {
    addBar(0.17, bottom + 0.02, mainTop + 0.19, 0.96, 1.10, Block.RoofTile, true, true);
    addBar(0.11, mainTop + 0.19, mainTop + 0.27, 0.99, 1.09, Block.DarkSteel, true, true);
  }
}

function wallBandsAt(at: BlockReader, block: BlockId, x: number, y: number, z: number, face: Face): number {
  if (y < 5 || isCastleRampart(x, y, z) || isFerrisStructure(x, z) || isViaductZone(z)
    || (isHeritageRoof(x, y, z) && y >= 12)) return 0;
  if (!(hasWallRelief(block) || isHeritageBrick(block, x, y, z))) return 0;
  const below = at(x, y - 1, z);
  if (!BLOCKS[below].solid) return 0;
  const above = at(x, y + 1, z);
  const wallBelow = hasWallRelief(below) || hasWindowRelief(below) || isHeritageBrick(below, x, y - 1, z);
  const cornice = y >= 6 && above === Block.Air && wallBelow ? CORNICE : 0;
  if (y % 4 !== 0) return cornice;
  const { u } = face;
  const spandrel = hasWindowRelief(above) || hasWallRelief(above) || isHeritageBrick(above, x, y + 1, z)
    || hasWindowRelief(at(x + u[0], y, z + u[2])) || hasWindowRelief(at(x - u[0], y, z - u[2]));
  return cornice | (spandrel ? SPANDREL : 0);
}

function addWindow(
  shell: MeshBuffers, pane: MeshBuffers, x: number, y: number, z: number, face: Face, block: BlockId,
  wrapLeft: boolean, wrapRight: boolean, wrapBottom: boolean, wrapTop: boolean,
): void {
  const { origin, u, normal } = face;
  const bounds = (left: number, bottom: number, right: number, top: number, front: number, back = -0.11): Box => {
    const ax = origin[0] + left * u[0] + back * normal[0];
    const az = origin[2] + left * u[2] + back * normal[2];
    const bx = origin[0] + right * u[0] + front * normal[0];
    const bz = origin[2] + right * u[2] + front * normal[2];
    return [Math.min(ax, bx), bottom, Math.min(az, bz), Math.max(ax, bx), top, Math.max(az, bz)];
  };
  const frame = block === Block.ShojiWall ? Block.Wood : Block.DarkSteel;
  const bar = (left: number, bottom: number, right: number, top: number, lowU: boolean, highU: boolean, lowY: boolean, highY: boolean): void => {
    const box = bounds(left, bottom, right, top, 0.12);
    for (const side of FACES) {
      const [nx, ny, nz] = side.normal;
      const tangent = nx * u[0] + nz * u[2];
      if (side === face || (tangent < 0 && lowU) || (tangent > 0 && highU) || (ny < 0 && lowY) || (ny > 0 && highY)) {
        const exterior = (tangent < 0 && left === 0) || (tangent > 0 && right === 1)
          || (ny < 0 && bottom === 0) || (ny > 0 && top === 1);
        addFace(shell, x, y, z, side, frame, exterior ? bounds(left, bottom, right, top, 0.12, 0) : box, undefined, true);
      }
    }
  };
  bar(0, 0, 1, 0.12, wrapLeft, wrapRight, wrapBottom, true);
  bar(0, 0.88, 1, 1, wrapLeft, wrapRight, true, wrapTop);
  bar(0, 0.12, 0.1, 0.88, wrapLeft, true, false, false);
  bar(0.9, 0.12, 1, 0.88, true, wrapRight, false, false);
  bar(0.475, 0.12, 0.525, 0.88, true, true, false, false);
  addFace(pane, x, y, z, face, block, bounds(0.1, 0.12, 0.9, 0.88, -0.11), undefined, true);
}

function addLantern(opaque: MeshBuffers, glow: MeshBuffers, x: number, y: number, z: number): void {
  const tiers: readonly (readonly [number, number, number, BlockId])[] = [
    [0.31, 0.04, 0.14, Block.Wood], [0.24, 0.14, 0.24, Block.LanternRed],
    [0.18, 0.24, 0.69, Block.LanternRed], [0.24, 0.69, 0.79, Block.LanternRed],
    [0.31, 0.79, 0.89, Block.Wood], [0.43, 0.89, 1, Block.DarkSteel],
  ];
  for (const [inset, bottom, top, block] of tiers) {
    const target = block === Block.LanternRed ? glow : opaque;
    const edge = 1 - inset;
    const cut = Math.min(0.11, (edge - inset) / 4);
    const a = inset + cut;
    const b = edge - cut;
    // Three strips make a squared octagon with connected faces at each corner.
    const boxes: readonly Box[] = [
      [a, bottom, inset, b, top, edge],
      [inset, bottom, a, a, top, b],
      [b, bottom, a, edge, top, b],
    ];
    for (const [index, box] of boxes.entries()) {
      for (const face of FACES) {
        if ((index === 1 && face.normal[0] === 1) || (index === 2 && face.normal[0] === -1)) continue;
        if (index === 0 && face.normal[0] !== 0) {
          addFace(target, x, y, z, face, block, [a, bottom, inset, b, top, a], undefined, true);
          addFace(target, x, y, z, face, block, [a, bottom, b, b, top, edge], undefined, true);
        } else addFace(target, x, y, z, face, block, box, undefined, true);
      }
    }
  }
}

function railRunsAlongZ(at: BlockReader, x: number, y: number, z: number): boolean {
  const alongX = at(x - 1, y, z) === Block.TrackRail || at(x + 1, y, z) === Block.TrackRail;
  return !alongX && (at(x, y, z - 1) === Block.TrackRail || at(x, y, z + 1) === Block.TrackRail);
}

function addRails(target: MeshBuffers, at: BlockReader, x: number, y: number, z: number, startX: number, startZ: number): void {
  const alongZ = railRunsAlongZ(at, x, y, z);
  const box = (a: number, b: number, c: number, d: number, bottom: number, top: number, block: BlockId): void => {
    const dimensions: Box = alongZ ? [c, bottom, a, d, top, b] : [a, bottom, c, b, top, d];
    for (const face of FACES) {
      const [dx, dy, dz] = face.normal;
      const along = alongZ ? dz : dx;
      if (dy === -1 && bottom === 0 && surfaceHeight(at(x, y - 1, z)) === 1) continue;
      if (block === Block.TrackRail && along !== 0 && at(x + dx, y, z + dz) === block
        && railRunsAlongZ(at, x + dx, y, z + dz) === alongZ) continue;
      addFace(target, x - startX, y, z - startZ, face, block, dimensions, undefined, true);
    }
  };
  for (const a of [0.12, 0.62]) box(a, a + 0.22, 0.04, 0.96, 0, 0.12, Block.DarkSteel);
  for (const c of [0.22, 0.64]) box(0, 1, c, c + 0.14, 0.12, 0.30, Block.TrackRail);
}

function isSakura(block: BlockId): boolean {
  return block === Block.SakuraLeaves || block === Block.SakuraLight;
}

function isCanopy(at: BlockReader, x: number, y: number, z: number, block: BlockId): boolean {
  if (isSakura(block)) return true;
  if (block !== Block.Grass || y < 3) return false;
  let yy = y - 1;
  while (yy >= 2 && at(x, yy, z) === Block.Grass) yy--;
  const support = at(x, yy, z);
  return support === Block.Air || support === Block.Wood || support === Block.BambooGreen || isSakura(support);
}

function isTreeTrunk(at: BlockReader, x: number, y: number, z: number, block: BlockId): boolean {
  if (block !== Block.Wood || y < 2 || ROOF_SIDES.some(({ normal: [dx, , dz] }) => at(x + dx, y, z + dz) !== Block.Air)) return false;
  let topY = y;
  while (topY < WORLD_HEIGHT - 1 && at(x, topY + 1, z) === Block.Wood) topY++;
  const cap = at(x, topY + 1, z);
  if (cap === Block.BambooGreen || isCanopy(at, x, topY + 1, z, cap)) return true;
  return ROOF_SIDES.some(({ normal: [dx, , dz] }) => isCanopy(at, x + dx, topY, z + dz, at(x + dx, topY, z + dz)));
}

const OCTAGON = Array.from({ length: 8 }, (_, i) => [Math.cos((i + 0.5) * Math.PI / 4), Math.sin((i + 0.5) * Math.PI / 4)]);
const CULM_SIDES = [SOUTH, SOUTH, WEST, WEST, NORTH, NORTH, EAST, EAST];
const FOLIAGE_SIDES = [NORTH, EAST, SOUTH, WEST].map((face): Face => ({ ...face, texture: 'top' }));
const FOLIAGE_BOTTOM: Face = { ...FACES[3], texture: 'top' };

// The ring advances around X/Z with downward-facing cap winding.
function addRingStrip(
  target: MeshBuffers, x: number, y: number, z: number, block: BlockId,
  lower: readonly Axis[], upper: readonly Axis[], i: number, face: Face,
  normalAt?: (point: Axis) => Axis,
): void {
  const j = (i + 1) % lower.length;
  const a = lower[i], b = upper[i], c = upper[j], d = lower[j];
  const same = (p: Axis, q: Axis): boolean => p[0] === q[0] && p[1] === q[1] && p[2] === q[2];
  const points = [a, b, c, d].filter((p, k, ring) => !same(p, ring[(k + 1) % ring.length]));
  if (points.length < 3) return;
  // Mixed-height canopy shoulders can leave one triangle of a quad flat.
  if (points.length === 4 && (a[0] !== b[0] || a[2] !== b[2] || c[0] !== d[0] || c[2] !== d[2])) {
    addRoofPolygon(target, x, y, z, [a, b, c], face, block, undefined, normalAt);
    addRoofPolygon(target, x, y, z, [a, c, d], face, block, undefined, normalAt);
  } else {
    addRoofPolygon(target, x, y, z, points, face, block, undefined, normalAt);
  }
}

function addCanopy(at: BlockReader, target: MeshBuffers, x: number, y: number, z: number, lx: number, lz: number, block: BlockId): void {
  const above = at(x, y + 1, z), below = at(x, y - 1, z);
  const joinedTop = isCanopy(at, x, y + 1, z, above);
  const joinedBottom = isCanopy(at, x, y - 1, z, below);
  const open = (dx: number, dz: number, dy = 0): boolean => surfaceHeight(at(x + dx, y + dy, z + dz)) < 1;
  const sideOpen = [open(0, -1), open(1, 0), open(0, 1), open(-1, 0)];
  const crown = above === Block.Air;
  const underside = !joinedBottom && (surfaceHeight(below) < 1 || below === Block.Wood || below === Block.BambooGreen);
  if (!sideOpen.some(Boolean) && !crown && !underside) return;
  const faces = block === Block.Grass ? FOLIAGE_SIDES : [NORTH, EAST, SOUTH, WEST];
  const bottomFace = block === Block.Grass ? FOLIAGE_BOTTOM : FACES[3];
  const corners = [[0, 0], [1, 0], [1, 1], [0, 1]];
  const hash = (Math.imul(x + 17, 73856093) ^ Math.imul(y + 11, 19349663) ^ Math.imul(z + 23, 83492791)) >>> 0;
  const puff = ((hash >>> 8) & 255) / 255;
  const ring = (h: number, join: number, bevelY: number): Axis[] => {
    const points: Axis[] = [];
    for (let i = 0; i < 4; i++) {
      const prev = (i + 3) % 4;
      const [cx, cz] = corners[i];
      const [px, pz] = corners[prev];
      const [nx, nz] = corners[(i + 1) % 4];
      const sharesCorners = join === 0 || [prev, i].every((s) => open(faces[s].normal[0], faces[s].normal[2], join));
      const openCorner = sideOpen[prev] && sideOpen[i] && sharesCorners;
      const cut = openCorner ? 0.31 : 0;
      const height = bevelY !== 0 && openCorner ? h + bevelY : h;
      points.push([cx + (px - cx) * cut, height, cz + (pz - cz) * cut], [cx + (nx - cx) * cut, height, cz + (nz - cz) * cut]);
    }
    return points;
  };
  const midLow = ring(0, joinedBottom ? -1 : 0, underside ? 0.22 : 0);
  const low = underside ? ring(0, 0, 0).map(([px, py, pz], i): Axis => midLow[i][1] > 0
    ? [px + (0.5 - px) * 0.28, py + 0.04, pz + (0.5 - pz) * 0.28] : [px, py, pz]) : midLow;
  const shoulder = ring(1, joinedTop ? 1 : 0, crown ? -0.28 : 0);
  // Shared cardinal edges stay flush at y=1 so adjacent crowns remain watertight while outer lobes dome softly.
  const top = crown ? ring(1, 0, 0).map(([px, py, pz], i): Axis => shoulder[i][1] < 1
    ? [px + (0.5 - px) * 0.30, py, pz + (0.5 - pz) * 0.30] : [px, py, pz]) : shoulder;
  const crownPeak = 1.11 + puff * 0.09;
  const bellyY = underside && below === Block.Air ? -0.05 - puff * 0.04 : 0;
  const smoothNormal = (face: Face) => (point: Axis): Axis => {
    const rx = point[0] - 0.5;
    const ry = (point[1] - 0.45) * 1.15;
    const rz = point[2] - 0.5;
    const rLen = Math.hypot(rx, ry, rz) || 1;
    const nx = face.normal[0] * 0.48 + (rx / rLen) * 0.52;
    const ny = face.normal[1] * 0.48 + (ry / rLen) * 0.52;
    const nz = face.normal[2] * 0.48 + (rz / rLen) * 0.52;
    const len = Math.hypot(nx, ny, nz) || 1;
    return [nx / len * NORMAL_SCALE, ny / len * NORMAL_SCALE, nz / len * NORMAL_SCALE];
  };
  const topNormal = smoothNormal(TOP);
  const bottomNormal = smoothNormal(bottomFace);
  for (let i = 0; i < 8; i++) {
    const side = i >> 1;
    const exposed = i % 2 ? sideOpen[side] : sideOpen[(side + 3) % 4] && sideOpen[side];
    const sideNormal = smoothNormal(faces[side]);
    if (exposed) addRingStrip(target, lx, y, lz, block, midLow, shoulder, i, faces[side], sideNormal);
    if (crown) addRingStrip(target, lx, y, lz, block, shoulder, top, i, TOP, topNormal);
    if (underside) addRingStrip(target, lx, y, lz, block, low, midLow, i, bottomFace, bottomNormal);
    const j = (i + 1) % 8;
    if (!BLOCKS[above].solid || above === Block.BambooGreen) {
      addRoofPolygon(target, lx, y, lz, [[0.5, crown ? crownPeak : 1, 0.5], top[j], top[i]], TOP, block, undefined, topNormal);
    }
    if (underside) {
      addRoofPolygon(target, lx, y, lz, [[0.5, bellyY, 0.5], low[i], low[j]], bottomFace, block, undefined, bottomNormal);
    }
  }
}

function culmRing(cx: number, y: number, cz: number, radius: number): Axis[] {
  return OCTAGON.map(([dx, dz]): Axis => [cx + dx * radius, y, cz + dz * radius]);
}

function addCulm(
  target: MeshBuffers, x: number, y: number, z: number, cx: number, cz: number,
  courses: readonly (readonly [height: number, radius: number, block: BlockId])[], bottom: boolean, top: boolean,
): void {
  let lower = culmRing(cx, courses[0][0], cz, courses[0][1]);
  if (bottom) addRoofPolygon(target, x, y, z, lower, FACES[3], courses[0][2]);
  const radialNormal = (point: Axis): Axis => {
    const dx = point[0] - cx, dz = point[2] - cz;
    const len = Math.hypot(dx, dz) || 1;
    return [dx / len * NORMAL_SCALE, 0, dz / len * NORMAL_SCALE];
  };
  for (let k = 1; k < courses.length; k++) {
    const [h, radius, block] = courses[k];
    const upper = culmRing(cx, h, cz, radius);
    const UV = [[0, courses[k - 1][0]], [0, h], [1, h], [1, courses[k - 1][0]]] as const;
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8;
      addRoofPolygon(target, x, y, z, [lower[i], upper[i], upper[j], lower[j]], CULM_SIDES[i], block, UV, radialNormal);
    }
    lower = upper;
  }
  if (top) addRoofPolygon(target, x, y, z, lower.reverse(), TOP, courses[courses.length - 1][2]);
}

function addBamboo(at: BlockReader, target: MeshBuffers, x: number, y: number, z: number, lx: number, lz: number): void {
  const below = at(x, y - 1, z);
  const above = at(x, y + 1, z);
  const hash = (Math.imul(x + 1, 73856093) ^ Math.imul(z + 1, 19349663)) >>> 0;
  const rotation = hash / 4294967296 * Math.PI * 2;
  for (let stalk = 0; stalk < 3; stalk++) {
    const angle = rotation + stalk * Math.PI * 2 / 3;
    const cx = 0.5 + Math.cos(angle) * 0.23, cz = 0.5 + Math.sin(angle) * 0.23;
    const r = 0.071 + 0.002 * ((hash >>> (stalk * 4)) & 7);
    const b = Block.BambooGreen, node = Block.Grass;
    addCulm(target, lx, y, lz, cx, cz, [
      [0, r * 1.08, node], [0.021, r * 1.08, node], [0.041, r, b], [0.48, r, b],
      [0.49, r * 1.08, b], [0.52, r * 1.08, node], [0.54, r, b], [0.98, r, b], [1, r * 1.08, node],
    ], below !== b, above !== b);
    if (above !== Block.Air) continue;
    for (let leaf = 0; leaf < 3; leaf++) {
      const a = angle + leaf * 2.4;
      const dx = Math.cos(a), dz = Math.sin(a), h = 0.78 + leaf * 0.095;
      const base: Axis = [cx, h, cz], tip: Axis = [cx + dx * 0.37, h + 0.12, cz + dz * 0.37];
      const ridge: Axis = [cx + dx * 0.17, h + 0.12, cz + dz * 0.17];
      for (const side of [-1, 1]) {
        const edge: Axis = [ridge[0] - dz * 0.065 * side, h + 0.078, ridge[2] + dx * 0.065 * side];
        for (const points of [[base, edge, ridge], [ridge, edge, tip]]) {
          addRoofPolygon(target, lx, y, lz, points, TOP, b);
          addRoofPolygon(target, lx, y, lz, points.reverse(), TOP, b);
        }
      }
    }
  }
}

function pilasterBlock(at: BlockReader, x: number, y: number, z: number, block: BlockId): boolean {
  if (y < 6 || (block !== Block.Concrete && block !== Block.DarkSteel)) return false;
  if (isCastleRampart(x, y, z) || isFerrisStructure(x, z) || isViaductZone(z) || isHeritageRoof(x, y, z)) return false;
  if (!BLOCKS[at(x, y - 1, z)].solid || !BLOCKS[at(x, y - 2, z)].solid) return false;
  return ROOF_SIDES.some(({ normal: [dx, , dz] }) => BLOCKS[at(x + dx, y, z + dz)].solid);
}

function addPilasters(at: BlockReader, target: MeshBuffers, x: number, y: number, z: number, lx: number, lz: number, block: BlockId): void {
  if (!pilasterBlock(at, x, y, z, block)) return;
  for (const dx of [-1, 1]) {
    if (at(x + dx, y, z) !== Block.Air) continue;
    for (const dz of [-1, 1]) {
      if (at(x, y, z + dz) !== Block.Air || at(x + dx, y, z + dz) !== Block.Air) continue;
      const cx = (dx + 1) * 0.5, cz = (dz + 1) * 0.5;
      const ix = cx - dx * 0.11, iz = cz - dz * 0.11;
      const ex = cx + dx * 0.045, ez = cz + dz * 0.045;
      const box = (ax: number, bx: number, az: number, bz: number): Box =>
        [Math.min(ax, bx), 0, Math.min(az, bz), Math.max(ax, bx), 1, Math.max(az, bz)];
      addFace(target, lx, y, lz, dx > 0 ? EAST : WEST, block, box(ix, ex, iz, ez), undefined, true);
      addFace(target, lx, y, lz, dz > 0 ? SOUTH : NORTH, block, box(ix, ex, iz, ez), undefined, true);
      addFace(target, lx, y, lz, dx > 0 ? WEST : EAST, block, box(ix, ex, cz, ez), undefined, true);
      addFace(target, lx, y, lz, dz > 0 ? NORTH : SOUTH, block, box(cx, ex, iz, ez), undefined, true);
      for (const dy of [-1, 1]) {
        if (pilasterBlock(at, x, y + dy, z, at(x, y + dy, z)) && at(x + dx, y + dy, z) === Block.Air
          && at(x, y + dy, z + dz) === Block.Air && at(x + dx, y + dy, z + dz) === Block.Air) continue;
        addFace(target, lx, y, lz, dy > 0 ? TOP : FACES[3], block, box(ix, ex, cz, ez), undefined, true);
        addFace(target, lx, y, lz, dy > 0 ? TOP : FACES[3], block, box(cx, ex, iz, cz), undefined, true);
      }
    }
  }
}

export function buildChunkMeshes(
  world: Uint8Array, chunkX: number, chunkZ: number, materials: ChunkMaterials, isHiddenByMicro?: MicroMask,
): Group {
  const layers = { opaque: buffers(), transparent: buffers(), emissive: buffers() };
  const startX = chunkX * CHUNK_SIZE;
  const startZ = chunkZ * CHUNK_SIZE;
  const at: BlockReader = (x, y, z) => {
    const block = readVoxel(world, x, y, z);
    return block !== Block.Air && isHiddenByMicro?.(x, y, z, block) ? Block.Air : block;
  };
  const { profileAt, clippedWallAt } = createRoofReader(at);
  const nearbyRoof = (x: number, y: number, z: number): RoofProfile | null => {
    for (const dy of [0, 1, -1]) {
      const profile = profileAt(x, y + dy, z, at(x, y + dy, z));
      if (profile) return profile;
    }
    return null;
  };
  // Scan raw contiguous rows from the top, without consulting the micro mask for air.
  let maxY = WORLD_HEIGHT - 1;
  findTop: for (; maxY >= 0; maxY--) {
    let row = voxelIndex(startX, maxY, startZ);
    for (let dz = 0; dz < CHUNK_SIZE; dz++, row += WORLD_WIDTH) {
      for (let dx = 0; dx < CHUNK_SIZE; dx++) {
        if (world[row + dx]) break findTop;
      }
    }
  }
  for (let y = 0; y <= maxY; y++) {
    let row = voxelIndex(startX, y, startZ);
    for (let z = startZ; z < startZ + CHUNK_SIZE; z++, row += WORLD_WIDTH) {
      for (let dx = 0; dx < CHUNK_SIZE; dx++) {
        const x = startX + dx;
        const block = (world[row + dx] ?? Block.Air) as BlockId;
        if (block === Block.Air || isHiddenByMicro?.(x, y, z, block)) continue;
        if (block === Block.LanternRed) {
          addLantern(layers.opaque, layers.emissive, x - startX, y, z - startZ);
          continue;
        }
        if (block === Block.TrackRail) {
          addRails(layers.opaque, at, x, y, z, startX, startZ);
          continue;
        }
        const definition = BLOCKS[block];
        const layer = layers[definition.emissive ? 'emissive' : definition.transparent ? 'transparent' : 'opaque'];
        const height = surfaceHeight(block);
        const localX = x - startX;
        const localZ = z - startZ;
        if (block === Block.BambooGreen) {
          addBamboo(at, layer, x, y, z, localX, localZ);
          continue;
        }
        if (isCanopy(at, x, y, z, block)) {
          addCanopy(at, layer, x, y, z, localX, localZ, block);
          continue;
        }
        if (isTreeTrunk(at, x, y, z, block)) {
          const below = at(x, y - 1, z), above = at(x, y + 1, z);
          const base = Math.max(0.246, 0.292 - (y - 2) * 0.005);
          const tip = Math.max(0.246, 0.292 - (y - 1) * 0.005);
          addCulm(layer, localX, y, localZ, 0.5, 0.5, [[0, base, block], [1, tip, block]],
            !BLOCKS[below].solid || below === Block.BambooGreen, !BLOCKS[above].solid || above === Block.BambooGreen);
          continue;
        }
        const roof = profileAt(x, y, z, block);
        if (roof) {
          if (y < roof.topY) continue;
          addRoofSurfaces(layer, localX, y, localZ, roof.block, roof, x, z);
          const joins = (other: RoofProfile | null): boolean => !!other && roof.eaveY !== undefined
            && roof.block === other.block && sameSpan(roof.xSpan, other.xSpan) && sameSpan(roof.zSpan, other.zSpan);
          for (const face of ROOF_SIDES) {
            const [nx, , nz] = face.normal;
            const axis = nx ? 0 : 2;
            const across = nx ? roof.x : roof.z;
            const t = across[face.normal[axis] > 0 ? across.length - 1 : 0][0];
            const offset = (t - face.origin[axis]) * face.normal[axis];
            const edge = roofEdge(roof, face)!;
            const otherX = x + nx, otherZ = z + nz;
            const neighbor = at(otherX, y, otherZ);
            const other = nearbyRoof(otherX, y, otherZ);
            const joined = joins(other);
            let adjacent: RoofPitch | null = null;
            let adjacentThickness = 0, adjacentY = 0;
            if (Math.abs(offset) <= EPSILON) {
              if (joined) {
                adjacent = edge;
                adjacentThickness = roof.thickness;
              } else if (other) {
                adjacent = roofEdge(other, face, true);
                adjacentThickness = other.thickness;
                adjacentY = other.topY - y;
              } else if (!BLOCKS[neighbor].transparent && !clippedWallAt(otherX, y, otherZ, neighbor)) {
                const h = surfaceHeight(neighbor);
                if (h > 0) adjacent = h === 1 ? FLAT_PITCH : [[0, h], [1, h]];
              }
            }
            if (!adjacent && roof.block === Block.RoofTile && roof.eaveY !== undefined) {
              addRoofBoundary(layer, localX, y, localZ, face, roof.block, offset, edge, 0.18, null);
              const lip = edge.map(([p, h]): RoofKnot => [p, h - 0.18]);
              addRoofBoundary(layer, localX, y, localZ, face, Block.Wood, offset, lip, 0.06, null);
            } else {
              addRoofBoundary(layer, localX, y, localZ, face, roof.block, offset, edge, roof.thickness,
                adjacent, adjacentThickness, adjacentY);
            }

            const eave = roof.eaveY;
            if (eave !== undefined && roofSupport(at(x, eave - 1, z))
              && (!joined || !roofSupport(at(otherX, eave - 1, otherZ)))) {
              const middle = edge.filter(([p]) => p > 0 && p < 1).map(([p]): number => p);
              const fill = [0, ...middle, 1].map((p): RoofKnot =>
                [p, pitchAt(edge, p) + y - eave - roof.thickness]);
              addRoofBoundary(layer, localX, eave, localZ, face, Block.Wood, 0, fill, 0, null);
            } else if (roof.support && !other?.support && (other || !roofSupport(neighbor))) {
              const fill = edge.map(([p, h]): RoofKnot => [p, h - roof.thickness]);
              const wall = BLOCKS[roof.support].transparent || BLOCKS[roof.support].emissive ? Block.Wood : roof.support;
              addRoofBoundary(layer, localX, y, localZ, face, wall, 0, fill, 0, null);
            }
            if (roof.upperWall && !other?.upperWall) {
              const wall = BLOCKS[roof.upperWall].emissive || BLOCKS[roof.upperWall].transparent ? Block.Wood : roof.upperWall;
              addRoofBoundary(layer, localX, y, localZ, face, wall, 0, FLAT_PITCH, 0, edge);
            }
          }
          if (roof.block === Block.RoofTile && !!roof.xSpan !== !!roof.zSpan) {
            const span = roof.xSpan ?? roof.zSpan!;
            const center = (span.min + span.max + 1) * 0.5 - (roof.xSpan ? x : z);
            addRidgeCap(layer, localX, y, localZ, roof, center, ({ normal: [nx, , nz] }) => joins(nearbyRoof(x + nx, y, z + nz)));
          }
          continue;
        }
        if (clippedWallAt(x, y, z, block)) continue;
        addPilasters(at, layers.opaque, x, y, z, localX, localZ, block);

        for (const face of FACES) {
          const [nx, ny, nz] = face.normal;
          const bx = x + nx, by = y + ny, bz = z + nz;
          const original = at(bx, by, bz);
          const neighbor = original === Block.BambooGreen || (ny !== 0 && isTreeTrunk(at, bx, by, bz, original))
            || clippedWallAt(bx, by, bz, original) ? Block.Air : original;
          const neighborHeight = surfaceHeight(neighbor);
          const occludes = neighborHeight > 0 && (!BLOCKS[neighbor].transparent || (definition.transparent && block >= neighbor));
          if (ny === 0) {
            const other = profileAt(x + nx, y, z + nz, neighbor);
            if (other) {
              addRoofBoundary(layer, localX, y, localZ, face, block, 0,
                height === 1 ? FLAT_PITCH : [[0, height], [1, height]], 0, roofEdge(other, face, true),
                other.thickness, other.topY - y);
              continue;
            }
          }
          const bottom = ny === 0 && occludes ? neighborHeight : 0;
          if (ny === 0 && bottom >= height) continue;
          if (ny === -1 && occludes && neighborHeight === 1) continue;
          if (ny === 1 && occludes && height === 1) continue;
          if (ny === 0 && bottom === 0 && hasWindowRelief(block)) {
            const { u } = face;
            const joins = (dx: number, dy: number, dz: number): boolean => hasWindowRelief(at(x + dx, y + dy, z + dz))
              && surfaceHeight(at(x + dx + nx, y + dy, z + dz + nz)) === 0;
            const left = !joins(-u[0], 0, -u[2]), right = !joins(u[0], 0, u[2]);
            const base = !joins(0, -1, 0);
            addWindow(layers.opaque, layer, localX, y, localZ, face, block, left, right, base, !joins(0, 1, 0));
            if (y >= 3 && base) {
              const sill = facadeBox(face, left ? 0.025 : 0, right ? 0.975 : 1, 0.008, 0.068, 0.12, 0.17);
              for (const side of FACES) {
                const tangent = side.normal[0] * u[0] + side.normal[2] * u[2];
                if (side === face || side.normal[1] || (tangent < 0 && left) || (tangent > 0 && right)) {
                  addFace(layers.opaque, localX, y, localZ, side, block === Block.ShojiWall ? Block.Wood : Block.DarkSteel, sill, undefined, true);
                }
              }
            }
            continue;
          }
          let alternate = ny === 0 && isHeritageBrick(block, x, y, z);
          let rotate = false;
          if (block === Block.TactileYellow && ny === 1) {
            const alongX = at(x - 1, y, z) === block && at(x + 1, y, z) === block;
            const alongZ = at(x, y, z - 1) === block && at(x, y, z + 1) === block;
            alternate = alongX !== alongZ;
            rotate = alongZ && !alongX;
          } else if ((block === Block.NeonPink || block === Block.NeonGold) && ny === 0) {
            alternate = ((x >> 2) + (z >> 2)) % 2 === 1;
          }
          if (ny === 0 && neighbor === Block.Air && isNeonSign(block)) {
            addNeonSign(layers.opaque, layer, localX, y, localZ, face, block, alternate);
            continue;
          }
          const shape: Box = height === 1 && bottom === 0 ? FULL_BLOCK : [0, bottom, 0, 1, height, 1];
          const aoAt = (su: number, sv: number): number => cornerOcclusion(at, x + nx, y + ny, z + nz, face.u, face.v, su, sv);
          addFace(layer, localX, y, localZ, face, block, shape, bottom === 0 ? aoAt : undefined,
            alternate, rotate, ny === 0 ? bottom : 0, ny === 0 ? height : 1);
          if (ny !== 0) continue;
          const bands = wallBandsAt(at, block, x, y, z, face);
          if (!bands) continue;
          const cap = (direction: number, band: number): boolean => {
            const sx = x + direction * face.u[0], sz = z + direction * face.u[2];
            return at(sx + nx, y, sz + nz) !== Block.Air || !(wallBandsAt(at, at(sx, y, sz), sx, y, sz, face) & band);
          };
          if (bands & CORNICE) {
            addWallBand(layer, localX, y, localZ, face, block, Math.max(bottom, 0.84), 1, 0.07, cap(-1, CORNICE), cap(1, CORNICE));
          }
          if ((bands & SPANDREL) && bottom < 0.14) {
            addWallBand(layer, localX, y, localZ, face, block, bottom, 0.14, 0.045, cap(-1, SPANDREL), cap(1, SPANDREL));
          }
        }
      }
    }
  }

  const group = new Group();
  group.position.set(startX, 0, startZ);
  for (const name of ['opaque', 'transparent', 'emissive'] as const) {
    const data = layers[name];
    if (data.indices.length === 0) continue;
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new Float32BufferAttribute(data.positions, 3));
    geometry.setAttribute('normal', new Int16BufferAttribute(data.normals, 3, true));
    geometry.setAttribute('uv', new Float32BufferAttribute(data.uvs, 2));
    geometry.setAttribute('color', new Uint8BufferAttribute(data.colors, 3, true));
    geometry.setIndex(data.indices);
    geometry.computeBoundingSphere();
    const mesh = new Mesh(geometry, materials[name]);
    mesh.castShadow = name === 'opaque';
    mesh.receiveShadow = name !== 'emissive';
    group.add(mesh);
  }
  return group;
}

export function disposeChunk(chunk: Group): void {
  for (const child of chunk.children) {
    if (child instanceof Mesh) child.geometry.dispose();
  }
  chunk.removeFromParent();
}
