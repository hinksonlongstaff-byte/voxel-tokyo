import { BufferGeometry, DoubleSide, Float32BufferAttribute, Group, Int8BufferAttribute, Mesh, MeshBasicMaterial, MeshStandardMaterial, Uint8BufferAttribute } from 'three';
import { Block, BLOCKS } from '../shared/blocks.js';
import type { BlockId } from '../shared/blocks.js';
import { CHUNK_SIZE, readVoxel, voxelIndex, WORLD_HEIGHT, WORLD_WIDTH } from '../shared/tokyoWorld.js';
import { getBlockTexture, getTileUv } from './textures.js';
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

interface MeshBuffers {
  positions: number[];
  normals: number[];
  uvs: number[];
  colors: number[];
  indices: number[];
}

export function createChunkMaterials() {
  const map = getBlockTexture();
  return {
    opaque: new MeshStandardMaterial({ map, vertexColors: true, roughness: 0.86, metalness: 0.06 }),
    transparent: new MeshStandardMaterial({
      map, vertexColors: true, transparent: true, opacity: 0.76, roughness: 0.16,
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
    target.normals.push(normal[0], normal[1], normal[2]);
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
        for (const face of FACES) {
          const [nx, ny, nz] = face.normal;
          const neighbor = at(x + nx, y + ny, z + nz);
          const neighborHeight = surfaceHeight(neighbor);
          const occludes = neighborHeight > 0 && (!BLOCKS[neighbor].transparent || (definition.transparent && block >= neighbor));
          const bottom = ny === 0 && occludes ? neighborHeight : 0;
          if (ny === 0 && bottom >= height) continue;
          if (ny === -1 && occludes && neighborHeight === 1) continue;
          if (ny === 1 && occludes && height === 1) continue;
          if (ny === 0 && bottom === 0 && hasWindowRelief(block)) {
            const { u } = face;
            const joins = (dx: number, dy: number, dz: number): boolean => hasWindowRelief(at(x + dx, y + dy, z + dz))
              && surfaceHeight(at(x + dx + nx, y + dy, z + dz + nz)) === 0;
            addWindow(layers.opaque, layer, x - startX, y, z - startZ, face, block,
              !joins(-u[0], 0, -u[2]), !joins(u[0], 0, u[2]), !joins(0, -1, 0), !joins(0, 1, 0));
            continue;
          }
          let alternate = false;
          let rotate = false;
          if (block === Block.TactileYellow && ny === 1) {
            const alongX = at(x - 1, y, z) === block && at(x + 1, y, z) === block;
            const alongZ = at(x, y, z - 1) === block && at(x, y, z + 1) === block;
            alternate = alongX !== alongZ;
            rotate = alongZ && !alongX;
          } else if ((block === Block.NeonPink || block === Block.NeonGold) && ny === 0) {
            alternate = ((x >> 2) + (z >> 2)) % 2 === 1;
          }
          const shape: Box = height === 1 && bottom === 0 ? FULL_BLOCK : [0, bottom, 0, 1, height, 1];
          const aoAt = (su: number, sv: number): number => cornerOcclusion(at, x + nx, y + ny, z + nz, face.u, face.v, su, sv);
          addFace(layer, x - startX, y, z - startZ, face, block, shape, bottom === 0 ? aoAt : undefined,
            alternate, rotate, ny === 0 ? bottom : 0, ny === 0 ? height : 1);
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
    geometry.setAttribute('normal', new Int8BufferAttribute(data.normals, 3));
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
