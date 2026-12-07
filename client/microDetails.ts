import * as THREE from 'three';
import { Block } from '../shared/blocks.js';
import type { BlockId } from '../shared/blocks.js';
import {
  ALLEY, ALLEY_VENDING, ASAKUSA, AVENUE, avenueSurfaceY, CASTLE, isInsideWorld, MATSURI, OFFICE_LOTS,
  ONSEN, ONSEN_BAMBOO, ONSEN_BOULDERS, readVoxel, RIVER, SCULPTED_SAKURA, SHIBUYA, SHRINE,
  taikobashiHeight, TOWER, TRAFFIC_APPROACHES, voxelIndex, WORLD_DEPTH, WORLD_HEIGHT, WORLD_VOLUME, WORLD_WIDTH,
} from '../shared/tokyoWorld.js';

type Layer = 'opaque' | 'glass' | 'emissive';
type Point = readonly [number, number, number];

const LAYERS: readonly Layer[] = ['opaque', 'glass', 'emissive'];
const SIDES = [-1, 1] as const;
const FACES = [
  { normal: [1, 0, 0], corners: [[1, 0, 1], [1, 0, 0], [1, 1, 0], [1, 1, 1]], shade: 0.85 },
  { normal: [-1, 0, 0], corners: [[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]], shade: 0.94 },
  { normal: [0, 1, 0], corners: [[0, 1, 1], [1, 1, 1], [1, 1, 0], [0, 1, 0]], shade: 1 },
  { normal: [0, -1, 0], corners: [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]], shade: 0.59 },
  { normal: [0, 0, 1], corners: [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]], shade: 0.92 },
  { normal: [0, 0, -1], corners: [[1, 0, 0], [0, 0, 0], [0, 1, 0], [1, 1, 0]], shade: 0.76 },
] as const;
const ALL_FACES = (1 << FACES.length) - 1;
const RED = 0xea5048;
const WHITE = 0xf2ede8;
const STEEL = 0x343d50;
const VERMILION = 0xd24835;
const GOLD = 0xfdbf61;
export const EDIT_MASK_WIDTH = 2048;

interface LayerBuffers {
  positions: number[];
  colors: number[];
  normals: number[];
  indices: number[];
}

function noise(x: number, y: number, z: number): number {
  const hash = Math.imul(x, 73856093) ^ Math.imul(y, 19349663) ^ Math.imul(z, 83492791);
  return ((Math.imul(hash ^ (hash >>> 13), 1597334677) >>> 8) & 255) / 255;
}

class MicroVoxelBuilder {
  private readonly buffers: Record<Layer, LayerBuffers> = {
    opaque: { positions: [], colors: [], normals: [], indices: [] },
    glass: { positions: [], colors: [], normals: [], indices: [] },
    emissive: { positions: [], colors: [], normals: [], indices: [] },
  };
  private readonly palette = new Map<number, THREE.Color>();
  readonly covered = new Set<number>();

  addBox(x: number, y: number, z: number, w: number, h: number, d: number, hexColor: number, layer: Layer = 'opaque', mask = ALL_FACES): void {
    const { positions, colors, normals, indices } = this.buffers[layer];
    let color = this.palette.get(hexColor);
    if (!color) {
      color = new THREE.Color(hexColor);
      this.palette.set(hexColor, color);
    }
    const shade = 0.94 + 0.11 * noise(Math.round(x * 19), Math.round(y * 19), Math.round(z * 19));
    for (let i = 0; i < FACES.length; i++) {
      if (!(mask & (1 << i))) continue;
      const face = FACES[i];
      const light = shade * (layer === 'emissive' ? 0.85 + 0.15 * face.shade : face.shade);
      const first = positions.length / 3;
      for (const [dx, dy, dz] of face.corners) {
        positions.push(x + dx * w, y + dy * h, z + dz * d);
        normals.push(face.normal[0], face.normal[1], face.normal[2]);
        colors.push(Math.round(255 * Math.min(1, color.r * light)),
          Math.round(255 * Math.min(1, color.g * light)), Math.round(255 * Math.min(1, color.b * light)));
      }
      indices.push(first, first + 1, first + 2, first, first + 2, first + 3);
    }
    // Keep track of edit cells that can intersect the finished geometry.
    for (let by = Math.max(0, Math.floor(y + 1e-5)); by < Math.min(WORLD_HEIGHT, Math.ceil(y + h - 1e-5)); by++) {
      for (let bz = Math.max(0, Math.floor(z + 1e-5)); bz < Math.min(WORLD_DEPTH, Math.ceil(z + d - 1e-5)); bz++) {
        for (let bx = Math.max(0, Math.floor(x + 1e-5)); bx < Math.min(WORLD_WIDTH, Math.ceil(x + w - 1e-5)); bx++) {
          this.covered.add(voxelIndex(bx, by, bz));
        }
      }
    }
  }

  geometry(layer: Layer): THREE.BufferGeometry {
    const data = this.buffers[layer];
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(data.positions, 3));
    geometry.setAttribute('normal', new THREE.Int8BufferAttribute(data.normals, 3));
    geometry.setAttribute('color', new THREE.Uint8BufferAttribute(data.colors, 3, true));
    geometry.setIndex(data.indices);
    geometry.computeBoundingSphere();
    return geometry;
  }
}

function cube(builder: MicroVoxelBuilder, [x, y, z]: Point, size: number, color: number, layer: Layer = 'opaque'): void {
  const half = size / 2;
  builder.addBox(x - half, y - half, z - half, size, size, size, color, layer);
}

/** Sample a thin beam into touching steps along its dominant axis. */
function beam(builder: MicroVoxelBuilder, from: Point, to: Point, size: number, color: number): void {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const dz = to[2] - from[2];
  const spans = [Math.abs(dx), Math.abs(dy), Math.abs(dz)];
  const longest = Math.max(...spans);
  const axis = spans.indexOf(longest);
  const steps = Math.max(1, Math.ceil(longest / size));
  const lengths = [size, size, size];
  lengths[axis] = longest / steps || size;
  const [w, h, d] = lengths;
  for (let i = 0; i < steps; i++) {
    const t = (i + 0.5) / steps;
    builder.addBox(from[0] + dx * t - w / 2, from[1] + dy * t - h / 2, from[2] + dz * t - d / 2, w, h, d, color);
  }
}

function railing(builder: MicroVoxelBuilder, x: number, y: number, z: number, length: number, alongX: boolean, color: number, height = 0.82): void {
  const box = (offset: number, rise: number, span: number, tall: number, depth: number): void => {
    builder.addBox(x + (alongX ? offset : -depth / 2), y + rise, z + (alongX ? -depth / 2 : offset),
      alongX ? span : depth, tall, alongX ? depth : span, color);
  };
  for (const h of [height * 0.37, height - 0.10]) box(0, h, length, 0.09, 0.10);
  const sections = Math.ceil(length / 1.4);
  for (let i = 0; i <= sections; i++) {
    const offset = Math.min(length - 0.12, i * length / sections);
    box(offset, 0, 0.12, height, 0.12);
    box(offset - 0.035, 0, 0.19, 0.09, 0.19);
  }
}

function tower(builder: MicroVoxelBuilder): void {
  const x = TOWER.x + 0.5;
  const z = TOWER.z + 0.5;
  const span = (y: number): number => 1 + 12 * Math.max(0, 1 - (y - 3) / 57) ** 1.52;
  const band = (y: number): number => Math.floor((y - 3) / 7) % 2 === 0 ? RED : WHITE;
  const joint = (y: number, a: number, b: number): Point => [x + a * span(y), y, z + b * span(y)];
  for (const [base, top] of [[10, TOWER.mainDeckY], [40, TOWER.topDeckY], [58, 60]]) {
    for (const a of SIDES) for (const b of SIDES) {
      for (let y = base; y < top; y += 0.25) {
        const [px, , pz] = joint(y + 0.125, a, b);
        const size = y < 34 ? 0.90 - (y - 10) * 0.016 : 0.43 - (y - 40) * 0.009;
        builder.addBox(px - size / 2, y, pz - size / 2, size, 0.25, size, band(y));
        if (y % 1 === 0) cube(builder, [px, y + 0.125, pz], size + 0.13, band(y));
      }
    }
  }
  for (const [base, top] of [[11, 34], [40, 54]]) {
    for (let y = base; y < top; y += 4) {
      const next = Math.min(top, y + 4);
      const r = span(y);
      for (const side of SIDES) {
        for (const a of SIDES) {
          beam(builder, joint(y, a, side), joint(next, -a, side), 0.25, band(y + 1));
          beam(builder, joint(y, side, a), joint(next, side, -a), 0.25, band(y + 1));
        }
        builder.addBox(x - r, y - 0.11, z + side * r - 0.14, 2 * r, 0.25, 0.28, band(y));
        builder.addBox(x + side * r - 0.14, y - 0.11, z - r, 0.28, 0.25, 2 * r, band(y));
      }
    }
  }
  for (const side of SIDES) {
    for (let i = 0; i < 88; i++) {
      const t = (i + 0.5) / 88 * 2 - 1;
      const y = 12 + 9 * (1 - t * t);
      const cross = t * span(12);
      cube(builder, [x + cross, y, z + side * span(y)], 0.43, band(y));
      cube(builder, [x + side * span(y), y, z + cross], 0.43, band(y));
    }
  }

  const platform = (y: number, r: number, h: number, trim: number): void => {
    builder.addBox(x - r + 0.5, y, z - r, 2 * r - 1, h, 2 * r, trim);
    for (const side of SIDES) {
      builder.addBox(x + side * (r - 0.25) - 0.25, y, z - r + 0.5, 0.5, h, 2 * r - 1, trim, 'opaque',
        ALL_FACES ^ (side < 0 ? 1 : 2));
    }
  };
  const deck = (y: number, radius: number, top: number, glow: number): void => {
    platform(y, radius - 0.18, 0.24, STEEL);
    platform(y + 0.24, radius, 0.24, WHITE);
    platform(y + 0.48, radius - 0.15, 0.2, RED);
    platform(top - 0.35, radius - 0.32, 0.20, WHITE);
    platform(top - 0.15, radius - 0.55, 0.22, RED);
    const floor = y + 0.68;
    const r = radius - 0.94;
    const height = top - 0.35 - floor;
    for (const side of SIDES) {
      const sx = x + side * r;
      const sz = z + side * r;
      const windows = Math.round(2 * r / 0.65);
      const pitch = (2 * r - 0.24) / windows;
      for (let i = 0; i < windows; i++) {
        const offset = -r + 0.12 + i * pitch;
        const lit = (i + side + Math.floor(y)) % 5 !== 0;
        const color = lit ? glow : 0x526180;
        const layer = lit ? 'emissive' : 'opaque';
        builder.addBox(x + offset, floor, sz - 0.055, 0.10, height, 0.11, STEEL);
        builder.addBox(sx - 0.055, floor, z + offset, 0.11, height, 0.10, STEEL);
        builder.addBox(x + offset + 0.10, floor + 0.05, sz - 0.024, pitch - 0.10, height - 0.1, 0.048, 0x83c9ed, 'glass');
        builder.addBox(sx - 0.024, floor + 0.05, z + offset + 0.10, 0.048, height - 0.1, pitch - 0.10, 0x83c9ed, 'glass');
        builder.addBox(x + offset + 0.15, floor + 0.19, sz - side * 0.25 - 0.03, pitch - 0.20, height - 0.36, 0.06, color, layer);
        builder.addBox(sx - side * 0.25 - 0.03, floor + 0.19, z + offset + 0.15, 0.06, height - 0.36, pitch - 0.20, color, layer);
      }
      railing(builder, x - radius + 0.45, floor, z + side * (radius - 0.23), 2 * radius - 0.9, true, WHITE, 0.62);
      railing(builder, x + side * (radius - 0.23), floor, z - radius + 0.45, 2 * radius - 0.9, false, WHITE, 0.62);
    }
    builder.addBox(x - 1.1, floor, z - 1.1, 2.2, height, 2.2, glow, 'emissive');
  };
  deck(TOWER.mainDeckY, 8.55, 37.05, 0xffbd72);
  deck(37.05, 7.6, 40, 0xffd78e);
  deck(TOWER.topDeckY, 4.55, 58, 0xffcf85);
  for (const [side, cy] of [[-1, 45], [1, 48], [-1, 61]]) {
    const cz = z + side * (span(cy) + 1.05);
    builder.addBox(x - 0.11, cy - 0.10, Math.min(cz, z + side * span(cy)), 0.22, 0.2, 1.05, STEEL);
    for (let dx = -4; dx <= 4; dx++) for (let dy = -4; dy <= 4; dy++) {
      const r2 = dx * dx + dy * dy;
      if (r2 > 18) continue;
      cube(builder, [x + dx * 0.22, cy + dy * 0.22, cz + side * r2 * 0.018], 0.23, r2 > 12 ? WHITE : 0xa4a9b2);
    }
    builder.addBox(x - 0.05, cy - 0.05, cz + (side < 0 ? -0.48 : 0), 0.10, 0.10, 0.48, STEEL);
  }
  for (let y = 58; y < TOWER.top + 1; y += 0.25) {
    const width = Math.max(0.15, 1.22 - (y - 58) * 0.067);
    builder.addBox(x - width / 2, y, z - width / 2, width, 0.25, width,
      Math.floor((y - 58) / 2.8) % 2 === 0 ? RED : WHITE);
    if (y < 70 && y % 2 === 0) cube(builder, [x, y + 0.12, z], width + 0.38, WHITE);
  }
}

function octagonalPost(builder: MicroVoxelBuilder, x: number, y: number, z: number, width: number, height: number, color: number): void {
  const r = width / 2;
  const q = r * 0.59;
  builder.addBox(x - r, y, z - q, width, height, q * 2, color);
  builder.addBox(x - q, y, z - r, q * 2, height, r - q, color, 'opaque', ALL_FACES ^ (1 << 4));
  builder.addBox(x - q, y, z + q, q * 2, height, r - q, color, 'opaque', ALL_FACES ^ (1 << 5));
}

function shrine(builder: MicroVoxelBuilder): void {
  const x = SHRINE.x + 0.5;
  for (const [index, gate] of SHRINE.gates.entries()) {
    const z = gate + 0.5;
    const height = index === 0 ? 9 : 8;
    for (const side of SIDES) {
      const px = x + side * 4;
      octagonalPost(builder, px, 2, z, 1.38, 0.22, 0x596071);
      octagonalPost(builder, px, 2.22, z, 1.12, 0.82, 0x352c37);
      for (let y = 3.04; y < height; y += 0.20) {
        const width = 0.99 - (y - 3) * 0.034;
        octagonalPost(builder, px - side * (y - 3) * 0.042, y, z, width, 0.20, VERMILION);
      }
      octagonalPost(builder, x + side * 3.75, height - 0.35, z, 1.16, 0.39, 0xec6750);
    }
    builder.addBox(x - 5.65, height - 2, z - 0.31, 11.3, 0.43, 0.62, VERMILION);
    builder.addBox(x - 5.9, height - 1.94, z - 0.23, 11.8, 0.20, 0.46, 0xe86a50);
    for (let step = -31; step <= 31; step++) {
      const t = Math.abs(step) / 31;
      const y = height + 0.77 + 1.14 * t ** 3.7;
      const left = x + step * 0.20 - 0.10;
      builder.addBox(left + 0.001, y - 0.53, z - 0.43, 0.198, 0.58, 0.86, VERMILION);
      builder.addBox(left, y - 0.12, z - 0.57, 0.199, 0.31, 1.14, 0x783136);
      builder.addBox(left, y + 0.17, z - 0.66, 0.199, 0.21, 1.32, 0x393546);
    }
    builder.addBox(x - 0.40, height - 1.49, z - 0.48, 0.80, 1.12, 0.34, 0x5a3634);
    builder.addBox(x - 0.32, height - 1.39, z - 0.51, 0.64, 0.91, 0.08, 0xe2a645);
    for (const y of [height - 1.15, height - 0.91, height - 0.67]) {
      builder.addBox(x - 0.16, y, z - 0.54, 0.32, 0.072, 0.04, 0x6e442d);
    }
  }

  const front = SHRINE.frontZ - 1.94;
  const back = SHRINE.z + 7.94;
  const middle = (front + back) / 2;
  const half = (back - front) / 2;
  const rows = Math.ceil(half / 0.22);
  const pitch = half / rows;
  const roofColors = [0x424658, 0x4a4d62, 0x4e5269, 0x56596e];
  for (const side of SIDES) {
    for (let row = 0; row < rows; row++) {
      const t = (row + 0.5) / rows;
      const z = middle + side * (half - (row + 0.5) * pitch) - pitch / 2;
      const y = 11.25 + 5.38 * t ** 1.7 + 0.23 * (1 - t) ** 10;
      const r = 9.28 - 2.78 * t ** 1.2;
      const endLift = 0.43 * (1 - t) ** 3;
      const columns = Math.ceil(r * 2 / 0.22);
      const width = r * 2 / columns;
      builder.addBox(x - r + 0.14, y - 0.28, z, 2 * r - 0.28, 0.53, pitch, 0x36394b);
      for (let col = 0; col < columns; col++) {
        const bx = x - r + col * width;
        const lift = endLift * (Math.abs(bx + width / 2 - x) / r) ** 10;
        const color = roofColors[Math.min(3, Math.floor(noise(col, row, side) * 4))];
        builder.addBox(bx, y + lift, z + 0.008, width - 0.012, 0.27, pitch - 0.012, color);
        builder.addBox(bx + width * 0.21, y + lift + 0.27, z + 0.008, width * 0.58, 0.067, pitch - 0.012, color);
      }
      for (const end of SIDES) {
        builder.addBox(x + end * (r - 0.11) - 0.11, y + endLift - 0.14, z, 0.22, 0.19, pitch, WHITE);
        if (t > 0.38) {
          const gable = x + end * (r - 0.41);
          builder.addBox(gable - 0.18, 11.02, z + 0.005, 0.36, y - 11.02, pitch - 0.01,
            row % 4 < 2 ? 0xe0c8b1 : 0x9b7069);
        }
      }
    }
  }
  for (let i = -29; i <= 29; i++) {
    const bx = x + i * 0.22;
    const rise = 0.61 * (Math.abs(i) / 29) ** 6;
    builder.addBox(bx - 0.11, 16.60 + rise, middle - 0.24, 0.219, 0.36, 0.48, 0x303444);
    builder.addBox(bx - 0.085, 16.96 + rise, middle - 0.12, 0.17, 0.12, 0.24, 0xb78552);
  }
  for (const side of SIDES) {
    const end = x + side * 6.34;
    cube(builder, [end, 17.55, middle], 0.37, GOLD);
    cube(builder, [end + side * 0.18, 17.78, middle], 0.22, 0xefcb76, 'emissive');
  }

  const ropeZ = SHRINE.frontZ - 0.49;
  const ropeY = (t: number): number => 8.72 + 0.76 * t * t;
  for (let i = -22; i <= 22; i++) {
    const t = i / 22;
    const twist = i * 0.9;
    for (const strand of SIDES) {
      cube(builder, [x + i * 0.167, ropeY(t) + strand * 0.115 * Math.sin(twist), ropeZ + strand * 0.12 * Math.cos(twist)],
        0.23, strand < 0 ? 0xddb87a : 0xb88953);
    }
  }
  for (const offset of [-2.6, -1.3, 0, 1.3, 2.6]) {
    for (let i = 0; i < 4; i++) cube(builder, [x + offset + i * 0.064, ropeY(offset / 3.67) - 0.18 - i * 0.16, ropeZ - 0.16], 0.21, WHITE);
  }

  for (const side of SIDES) for (const lz of SHRINE.lanterns) {
    const lx = x + side * 8;
    const z = lz + 0.5;
    octagonalPost(builder, lx, 2, z, 1.30, 0.25, 0x727589);
    octagonalPost(builder, lx, 2.25, z, 1.05, 0.22, 0x8e8a8d);
    octagonalPost(builder, lx, 2.47, z, 0.49, 1.42, 0x7a7a85);
    octagonalPost(builder, lx, 3.89, z, 0.79, 0.22, 0x919196);
    for (const a of SIDES) for (const b of SIDES) {
      builder.addBox(lx + a * 0.35 - 0.10, 4.11, z + b * 0.35 - 0.10, 0.20, 0.75, 0.20, 0x81818c);
    }
    cube(builder, [lx, 4.42, z], 0.34, 0xffaa52, 'emissive');
    for (let i = 0; i < 5; i++) octagonalPost(builder, lx, 4.86 + i * 0.17, z, 1.35 - i * 0.22, 0.17, 0x6f727f);
    cube(builder, [lx, 5.85, z], 0.24, 0x8a8a94);
  }
}

function ellipsoid(x: number, y: number, z: number, rx: number, ry: number, rz: number): number {
  return (x / rx) ** 2 + (y / ry) ** 2 + (z / rz) ** 2;
}

/** Voxelize a local volume and emit only exposed micro-voxel faces. */
function sculptVolume(
  builder: MicroVoxelBuilder, origin: Point, extent: Point, size: number,
  colorAt: (x: number, y: number, z: number, variation: number) => number, layer: Layer = 'opaque',
): void {
  const [minX, minY, minZ] = origin;
  const [nx, ny, nz] = extent.map((length) => Math.ceil(length / size) + 2);
  const stride = nx * nz;
  const cells = new Uint32Array(stride * ny);
  const index = (x: number, y: number, z: number): number => x + z * nx + y * stride;
  const offsets = [1, -1, stride, -stride, nx, -nx];
  for (let y = 1; y < ny - 1; y++) for (let z = 1; z < nz - 1; z++) for (let x = 1; x < nx - 1; x++) {
    cells[index(x, y, z)] = colorAt(minX + (x - 0.5) * size, minY + (y - 0.5) * size, minZ + (z - 0.5) * size,
      noise(x + Math.round(minX), y, z + Math.round(minZ)));
  }
  for (let y = 1; y < ny - 1; y++) for (let z = 1; z < nz - 1; z++) for (let x = 1; x < nx - 1; x++) {
    const i = index(x, y, z);
    if (cells[i] === 0) continue;
    let mask = 0;
    for (let face = 0; face < FACES.length; face++) {
      if (cells[i + offsets[face]] === 0) mask |= 1 << face;
    }
    if (mask) builder.addBox(minX + (x - 1) * size, minY + (y - 1) * size, minZ + (z - 1) * size,
      size, size, size, cells[i], layer, mask);
  }
}

function sakura(builder: MicroVoxelBuilder): void {
  const bark = [0x684646, 0x7e5656, 0x936059];
  const blossom = [0xc96696, 0xda78a6, 0xe78fb5, 0xf2a9c4, 0xf7c1d2, 0xfce0dd];
  for (const [tx, crown, tz] of SCULPTED_SAKURA) {
    const x = tx + 0.5;
    const z = tz + 0.5;
    const xScale = tx === RIVER.promenadeX ? 0.61 : 1;
    const twist = noise(tx, crown, tz) - 0.5;
    const fork: Point = [x - twist * 0.72, crown - 2.15, z + 0.32];
    const trunk: Point[] = [[x, 2, z], [x + twist * 0.56, 2.9, z - 0.14], fork, [x + twist * 0.9, crown + 0.15, z - 0.38]];
    for (let i = 1; i < trunk.length; i++) {
      beam(builder, trunk[i - 1], trunk[i], 0.50 - i * 0.077, bark[i - 1]);
    }
    const lobes = [
      [0, 0.2, 0, 2.55, 1.53, 2.36],
      [-2.12, 0.32 + twist, 0.94, 1.67, 1.33, 1.58],
      [2.24, 0.88, -0.12 + twist, 1.50, 1.36, 1.82],
      [0.1, 1.28, -2.03, 1.59, 1.29, 1.48],
      [0.54, 2.02, 1.02, 1.64, 1.14, 1.62],
      [-1.12, -0.38, -1.37, 1.36, 1.22, 1.30],
      [1.28, -0.38, 1.84, 1.37, 1.06, 1.05],
    ];
    for (const [dx, dy, dz] of lobes.slice(1)) {
      const joint: Point = [x + dx * 0.55, crown - 0.95 + dy * 0.29, z + dz * 0.61];
      beam(builder, fork, joint, 0.24, bark[1]);
      beam(builder, joint, [x + dx * xScale, crown + dy, z + dz], 0.22, bark[2]);
      beam(builder, joint, [x + dx * 0.62, crown + dy + 0.39, z + dz * 1.13], 0.19, bark[1]);
    }
    sculptVolume(builder, [x - 4.1 * xScale, crown - 2.0, z - 3.75], [8.05 * xScale, 5.4, 7.5], 0.27, (px, py, pz, variation) => {
      const dx = (px - x) / xScale;
      const dy = py - crown;
      const dz = pz - z;
      const ripple = 0.08 * Math.sin(dx * 4.0 + dz * 2.0) * Math.sin(dy * 4.3 - dz * 2.2);
      const limit = 0.94 + ripple + 0.16 * (variation - 0.5);
      const inside = lobes.some(([cx, cy, cz, rx, ry, rz]) => ellipsoid(dx - cx, dy - cy, dz - cz, rx, ry, rz) <= limit);
      if (!inside) return 0;
      return blossom[Math.min(5, Math.max(0, Math.floor(2.05 + dy * 0.8 + (variation - 0.5) * 2.65)))];
    });
  }
}

function hachiko(builder: MicroVoxelBuilder): void {
  const x = SHIBUYA.hachiko.x + 0.5;
  const z = SHIBUYA.hachiko.z + 0.5;
  const bronze = [0x6a594a, 0x826a53, 0x96785a, 0xac9067, 0x648077];
  builder.addBox(x - 3.5, 3, z - 2.3, 6.4, 0.19, 4.6, 0x4d4c57);
  builder.addBox(x - 3.26, 3.19, z - 2.12, 5.93, 0.53, 4.24, 0x6c6873);
  builder.addBox(x - 3.40, 3.72, z - 2.24, 6.24, 0.25, 4.48, 0x8e8589);
  builder.addBox(x + 2.685, 3.33, z - 0.71, 0.085, 0.32, 1.42, 0xb48b57);
  for (let i = 0; i < 6; i++) {
    builder.addBox(x + 2.77, 3.42 + (i % 2) * 0.055, z - 0.48 + i * 0.18, 0.015, 0.085, 0.08, 0x665747);
  }
  const base = 3.93;
  const tail: Point[] = [[-1.7, 1.0, 0.32], [-2.16, 1.45, 0.75], [-2.42, 2.06, 0.83],
    [-2.21, 2.51, 0.79], [-1.81, 2.57, 0.69], [-1.55, 2.31, 0.57]];
  sculptVolume(builder, [x - 3.12, base, z - 1.64], [6.9, 6.37, 3.3], 0.18, (px, py, pz, variation) => {
    const a = px - x;
    const b = py - base;
    const c = pz - z;
    const haunches = ellipsoid(a + 0.94, b - 1.17, c, 1.48, 1.47, 1.25);
    const chest = ellipsoid(a - 0.56, b - 2.12, c, 1.15, 1.88, 0.98);
    const neck = ellipsoid(a - 1.05, b - 3.13, c, 0.79, 1.48, 0.89);
    const head = ellipsoid(a - 1.34, b - 4.37, c, 1.14, 1.04, 1.04);
    const snout = ellipsoid(a - 2.30, b - 4.04, c, 0.88, 0.44, 0.67);
    const legs = ellipsoid(a - 1.20, b - 1.0, Math.abs(c) - 0.57, 0.39, 1.16, 0.32);
    const paws = ellipsoid(a - 1.49, b - 0.13, Math.abs(c) - 0.57, 0.58, 0.29, 0.36);
    const earT = (b - 4.90) / 1.12;
    const ear = earT > 0 && earT < 1 && Math.abs(a - 1.08 + earT * 0.25) < 0.43 * (1 - earT) + 0.055
      && Math.abs(Math.abs(c) - 0.68 - earT * 0.13) < 0.40 * (1 - earT) + 0.055;
    const curl = tail.some(([tx, ty, tz]) => ellipsoid(a - tx, b - ty, c - tz, 0.49, 0.49, 0.47) < 1);
    if (Math.min(haunches, chest, neck, head, snout, legs, paws) > 1 && !ear && !curl) return 0;
    if (neck < 1 && b > 3.24 + 0.15 * a && b < 3.52 + 0.15 * a) return 0x51483f;
    if (ear && Math.abs(c) > 0.69 && a > 1.0 - earT * 0.24) return 0x6a5046;
    if (snout < 1 && a > 2.93 && b > 3.97) return 0x42393a;
    if (b > 4.40 && b < 4.62 && a > 1.82 && a < 2.17 && Math.abs(c) > 0.71) return 0x3f3535;
    if (variation < 0.16 && b < 2.0) return bronze[4];
    return bronze[Math.min(3, Math.floor(variation * 2 + (b > 3.6 ? 1.5 : 0.7)))];
  });
  cube(builder, [x + 1.82, base + 3.60, z], 0.24, 0xc5a06c);
}

function crossing(builder: MicroVoxelBuilder): void {
  const near = AVENUE.min - 1.5;
  const far = AVENUE.max + 2.5;
  const y = AVENUE.signalY;
  for (const { axis, direction, stop, centers } of TRAFFIC_APPROACHES) {
    const along = stop + 0.5;
    const at = (across: number, height: number, offset = 0): Point => axis === 'x'
      ? [along + offset, height, across] : [across, height, along + offset];
    for (const edge of [near, far]) {
      const [x, , z] = at(edge, 0);
      octagonalPost(builder, x, 2, z, 0.65, 0.43, 0x7b7881);
      octagonalPost(builder, x, 2.43, z, 0.22, y - 1.11, STEEL);
    }
    const [x, , z] = at(near, 0);
    builder.addBox(x - (axis === 'x' ? 0.11 : 0), y + 1.12, z - (axis === 'z' ? 0.11 : 0),
      axis === 'x' ? 0.22 : far - near, 0.25, axis === 'x' ? far - near : 0.22, STEEL);
    for (const center of centers) {
      const [cx, , cz] = at(center, 0);
      const frame = (across: number, tall: number, depth: number, elevation: number, offset: number, color: number): void => {
        const [fx, fy, fz] = at(center, elevation, offset);
        builder.addBox(fx - (axis === 'x' ? depth : across) / 2, fy, fz - (axis === 'x' ? across : depth) / 2,
          axis === 'x' ? depth : across, tall, axis === 'x' ? across : depth, color);
      };
      builder.addBox(cx - 0.075, y + 0.72, cz - 0.075, 0.15, 0.45, 0.15, STEEL);
      frame(0.49, 0.67, 0.36, y + 0.17, 0, 0x414951);
      frame(0.43, 0.61, 0.10, y + 0.20, -direction * 0.22, 0x272f38);
      for (const elevation of [0.40, 0.60, 0.80]) frame(0.44, 0.062, 0.15, y + elevation, -direction * 0.33, 0x313a43);
    }
  }
  for (const a of SIDES) for (const b of SIDES) {
    const x = a < 0 ? AVENUE.nearCrosswalk - 3.3 : AVENUE.farCrosswalk + 1.55;
    const z = b < 0 ? AVENUE.nearCrosswalk - 3.3 : AVENUE.farCrosswalk + 1.55;
    railing(builder, a < 0 ? x - 1.68 : x + 1.9, 2, z + 0.7, 2.75, true, WHITE);
    railing(builder, x + 0.7, 2, b < 0 ? z - 1.68 : z + 1.9, 2.75, false, WHITE);
    const px = x + (a < 0 ? -2.7 : 2.7);
    const pz = z + (b < 0 ? -1.5 : 1.5);
    for (const offset of [0, 9.5]) {
      const poleZ = pz + b * offset;
      octagonalPost(builder, px, 2, poleZ, 0.36, 0.64, 0x626279);
      octagonalPost(builder, px, 2.64, poleZ, 0.23, 6.8, 0x55566a);
      builder.addBox(px - 0.61, 9.02, poleZ - 0.08, 1.22, 0.13, 0.16, STEEL);
      for (const dx of [-0.42, 0.42]) cube(builder, [px + dx, 9.21, poleZ], 0.17, 0xafafbf);
    }
    for (const dx of [-0.42, 0.42]) {
      const wire = (t: number): Point => [px + dx, 9.21 - 2.52 * t * (1 - t), pz + b * 9.5 * t];
      for (let i = 0; i < 28; i++) beam(builder, wire(i / 28), wire((i + 1) / 28), 0.062, 0x45475e);
    }
  }
}

function alley(builder: MicroVoxelBuilder): void {
  for (let shop = 0; shop < 3; shop++) {
    const x = ALLEY.minX + 1 + shop * 8;
    for (const facing of SIDES) {
      const wall = ALLEY.z + (facing === 1 ? -1 : 3);
      const slope = (offset: number): number => 6.46 - 0.26 * offset;
      for (let i = 0; i < 30; i++) {
        for (let j = 0; j < 7; j++) {
          const offset = j * 0.20;
          builder.addBox(x + i * 0.20, slope(offset), wall + facing * offset - (facing < 0 ? 0.20 : 0),
            0.199, i % 2 === 0 ? 0.18 : 0.11, 0.20, i % 2 === 0 ? 0x686179 : 0x55516a);
        }
      }
      const front = wall + facing * 1.37;
      builder.addBox(x - 0.06, 6.09, front - 0.055, 6.12, 0.12, 0.13, 0x827989);
      const clothZ = wall + facing * 0.27;
      builder.addBox(x + 1.85, 4.93, clothZ - 0.04, 2.3, 0.09, 0.08, 0x62484d);
      const colors = [0x904858, 0x52678e, 0x87514c];
      for (let panel = 0; panel < 3; panel++) {
        for (let pleat = 0; pleat < 4; pleat++) {
          const rise = 0.055 * ((pleat + panel) % 3);
          builder.addBox(x + 1.99 + panel * 0.69 + pleat * 0.156, 4.06 + rise, clothZ + facing * rise,
            0.154, 0.9 - rise, 0.08, colors[(shop + panel) % colors.length]);
        }
        cube(builder, [x + 2.31 + panel * 0.69, 4.61, clothZ + facing * 0.105], 0.13, 0xe2c8ad);
      }
    }
    const wire = (t: number): Point => [x + 3.45, 9.1 - 3.46 * t * (1 - t), ALLEY.z - 1.05 + t * 4.22];
    for (let i = 0; i < 20; i++) beam(builder, wire(i / 20), wire((i + 1) / 20), 0.067, STEEL);
    for (const t of [0.18, 0.4, 0.63, 0.84]) {
      const [cx, cy, cz] = wire(t);
      builder.addBox(cx - 0.05, cy - 0.24, cz - 0.05, 0.10, 0.25, 0.10, STEEL);
      octagonalPost(builder, cx, cy - 0.33, cz, 0.25, 0.12, 0x60423e);
      octagonalPost(builder, cx, cy - 0.92, cz, 0.25, 0.12, 0x60423e);
      for (let i = 0; i < 5; i++) {
        const w = 0.31 + Math.sin(Math.PI * (i + 0.5) / 5) * 0.24;
        builder.addBox(cx - w / 2, cy - 0.81 + i * 0.10, cz - w * 0.39, w, 0.10, w * 0.78,
          i % 2 === 0 ? 0xff754e : 0xff9660, 'emissive');
      }
    }
  }
  for (const [x, z, facing] of ALLEY_VENDING) {
    const front = z + (facing > 0 ? 1 : 0);
    const detail = (left: number, y: number, offset: number, w: number, h: number, d: number, color: number, layer: Layer = 'opaque'): void => {
      builder.addBox(x + left, y, front + (facing > 0 ? offset : -offset - d), w, h, d, color, layer);
    };
    builder.addBox(x + 0.09, 2, z + 0.18, 1.82, 2.28, 0.64, 0x63a7b9);
    detail(0.09, 2.12, -0.25, 1.82, 2.1, 0.23, 0xb9cad5);
    detail(0.20, 2.62, -0.02, 1.06, 1.31, 0.04, 0x394f69);
    const drinks = [0xf77c78, 0xf2cb6a, 0x63d7b5, 0x98cfe9, 0xe9acd9, 0xebe9d7];
    for (let row = 0; row < 3; row++) for (let col = 0; col < 6; col++) {
      const cx = 0.245 + col * 0.163;
      const y = 2.78 + row * 0.395;
      detail(cx, y, 0.03, 0.10, 0.21, 0.08, drinks[(col + row * 2) % drinks.length], 'emissive');
      detail(cx + 0.012, y + 0.18, 0.033, 0.075, 0.035, 0.075, WHITE);
      detail(cx, y - 0.055, 0.03, 0.161, 0.04, 0.09, 0xc1d4df);
    }
    detail(0.21, 2.64, 0.125, 1.035, 1.28, 0.018, 0x9fdcf7, 'glass');
    detail(1.43, 3.44, 0, 0.34, 0.22, 0.061, 0x8ff4e3, 'emissive');
    for (let i = 0; i < 3; i++) detail(1.43 + i * 0.1, 3.30, 0.01, 0.065, 0.06, 0.06, 0xfcd889, 'emissive');
    detail(0.35, 2.29, 0.01, 0.80, 0.23, 0.08, STEEL);
    detail(0.20, 4.00, 0.00, 1.6, 0.19, 0.07, 0x83e6ef, 'emissive');
  }
}

function rooftopCraft(builder: MicroVoxelBuilder, world: Uint8Array, hidden: Set<number>): void {
  for (const [left, north, width, depth, height, , , equipment] of OFFICE_LOTS) {
    const inset = Number(width >= 7 && depth >= 7);
    const y = height + 3;
    const x = left + inset + 1;
    const south = north + depth - 1 - inset;
    railing(builder, left + inset + 0.22, y, south + 0.55, width - 2 * inset - 0.48, true, 0x9ea9ba, 0.72);
    if (equipment !== 'hvac') continue;
    for (const z of [north + inset + 1, north + inset + 3]) {
      if (readVoxel(world, x, y, z) !== Block.TrackRail) continue;
      hidden.add(voxelIndex(x, y, z));
      hidden.add(voxelIndex(x + 1, y, z));
      builder.addBox(x + 0.10, y, z + 0.05, 1.8, 0.91, 0.90, 0xafafb6);
      builder.addBox(x + 0.15, y + 0.06, z + 0.93, 1.70, 0.76, 0.06, 0x4d5666);
      for (const fan of [x + 0.60, x + 1.40]) {
        for (let dx = -3; dx <= 3; dx++) for (let dy = -3; dy <= 3; dy++) {
          const r2 = dx * dx + dy * dy;
          if (r2 > 12 || (r2 < 7 && (dx + dy) % 3 !== 0)) continue;
          builder.addBox(fan + dx * 0.108 - 0.05, y + 0.46 + dy * 0.108, z + 0.99, 0.105, 0.091, 0.048,
            r2 >= 7 ? 0x8b97a1 : 0x657081);
        }
      }
    }
  }
}

function bridge(builder: MicroVoxelBuilder): void {
  const { bridge: spec } = RIVER;
  const palette = [0xff649f, 0xffba72, 0xffeb87, 0x6bebbb, 0x62d9ff, 0xa487fe];
  const start = spec.archStartX + 0.5;
  const end = WORLD_WIDTH - 0.22;
  const span = end - start;
  const arch = (x: number): number => {
    const t = (x - start) / span;
    return avenueSurfaceY(x, spec.minZ) + 1.52 + 10.85 * 4 * t * (1 - t);
  };
  for (const [side, z] of [spec.minZ + 1.5, spec.maxZ - 0.5].entries()) {
    const edge = side === 0 ? spec.minZ + 0.35 : spec.maxZ + 0.65;
    for (const [begin, end] of [[spec.secondRiseX, RIVER.maxX + 3], [RIVER.maxX + 3, RIVER.maxX + 6], [RIVER.maxX + 6, WORLD_WIDTH]]) {
      railing(builder, begin + 0.02, avenueSurfaceY(begin, spec.minZ) + 1, edge, end - begin - 0.04, true, WHITE, 0.9);
    }
    const slices = Math.ceil(span / 0.22);
    const dx = span / slices;
    for (let i = 0; i < slices; i++) {
      const x = start + i * dx;
      const from = arch(x);
      const to = arch(x + dx);
      const bottom = Math.min(from, to) - 0.22;
      builder.addBox(x, bottom, z - 0.29, dx, Math.abs(to - from) + 0.44, 0.58, WHITE);
      builder.addBox(x + 0.01, bottom + Math.abs(to - from) + 0.45, z - 0.16, dx - 0.02, 0.10, 0.32,
        palette[Math.min(palette.length - 1, Math.floor(i * palette.length / slices))], 'emissive');
    }
    for (let i = 1; i < 13; i++) {
      const x = start + i * span / 13;
      const road = avenueSurfaceY(x, spec.minZ) + 1;
      builder.addBox(x - 0.05, road + 0.11, z - 0.05, 0.10, arch(x) - road - 0.24, 0.10, 0xc6d0df);
      builder.addBox(x - 0.18, road, z - 0.2, 0.36, 0.13, 0.40, STEEL);
      builder.addBox(x - 0.13, road + 0.38, edge - 0.12, 0.26, 0.11, 0.10, palette[i % palette.length], 'emissive');
    }
    for (const x of [start, end - 0.20]) {
      builder.addBox(x - 0.49, avenueSurfaceY(x, spec.minZ) + 1, z - 0.48, 0.7, 0.30, 0.96, STEEL);
    }
  }
}

type ClearMacro = (x: number, y: number, z: number, ...blocks: BlockId[]) => void;

function folkRoof(
  builder: MicroVoxelBuilder, clear: ClearMacro, x: number, z: number, rx: number, rz: number,
  eave: number, rise: number,
): void {
  const spanX = rx + 2.5;
  const spanZ = rz + 2.5;
  for (let y = eave; y <= eave + rise + 2; y++) {
    for (let bz = z - rz - 2; bz <= z + rz + 2; bz++) {
      for (let bx = x - rx - 2; bx <= x + rx + 2; bx++) {
        clear(bx, y, bz, Block.RoofTile);
        if (y <= eave + rise - 1 && Math.abs(bx - x) === rx && Math.abs(bz - z) <= rz) clear(bx, y, bz, Block.Wood);
        if (Math.abs(bz - z) <= 1) clear(bx, y, bz, Block.NeonGold);
      }
    }
  }

  const cx = x + 0.5;
  const cz = z + 0.5;
  const rows = Math.ceil(spanZ / 0.23);
  const pitch = spanZ / rows;
  const rimTiles = 9;
  const tileWidth = 0.22;
  const colors = [0x363746, 0x3e4051, 0x484b60, 0x4e5063];
  for (const side of SIDES) {
    for (let row = 0; row < rows; row++) {
      const t = (row + 0.5) / rows;
      const bz = cz + side * (spanZ - (row + 0.5) * pitch) - pitch / 2;
      const y = eave + rise * t ** 1.8;
      const nextY = eave + rise * ((row + 1) / rows) ** 1.8;
      const half = spanX - 0.83 * t;
      const core = half - rimTiles * tileWidth;
      const ridgeHeight = nextY - y + 0.21;
      const color = colors[(row + Math.abs(side)) % colors.length];
      builder.addBox(cx - core, y - 0.12, bz, core * 2, ridgeHeight, pitch, color);
      for (const end of SIDES) {
        for (let tile = 0; tile < rimTiles; tile++) {
          const offset = core + (tile + 0.5) * tileWidth;
          const lift = (0.76 + 0.24 * (1 - t)) * (offset / half) ** 7 * (1 - t) ** 2.4;
          const base = cx + end * offset - tileWidth / 2;
          const tileColor = colors[Math.min(3, Math.floor(noise(tile, row, end) * 4))];
          builder.addBox(base, y + lift - 0.12, bz, tileWidth, ridgeHeight + 0.06, pitch, tileColor);
          if (row < 2) builder.addBox(base + 0.03, y + lift + 0.13, bz + 0.02, tileWidth - 0.06, 0.09, pitch - 0.04, 0x64687b);
        }
      }
      if (row === 0) {
        for (let bx = cx - core + 0.14; bx < cx + core - 0.14; bx += 0.43) {
          builder.addBox(bx, y - 0.26, bz, 0.18, 0.23, pitch + 0.18, 0x925c43);
        }
      }
    }
  }
  const ridge = spanX - 1.3;
  builder.addBox(cx - ridge, eave + rise + 0.12, cz - 0.23, ridge * 2, 0.25, 0.46, 0x353648);
  for (const side of SIDES) {
    for (let step = 0; step < 6; step++) {
      cube(builder, [cx + side * (ridge - 0.62 + step * 0.18), eave + rise + 0.31 + step ** 2 * 0.022, cz], 0.25, 0x737080);
    }
  }
}

function asakusa(builder: MicroVoxelBuilder, clear: ClearMacro): void {
  const { axisX, gateZ, gateEaveY, pagodaZ, tiers, finialTop } = ASAKUSA;
  folkRoof(builder, clear, axisX, gateZ, 11, 3, gateEaveY, 4);
  for (const tier of tiers) folkRoof(builder, clear, axisX, pagodaZ, tier.radius, tier.radius, tier.eave, tier.rise);
  const x = axisX + 0.5;
  const z = gateZ + 0.5;
  for (let y = 5; y <= 10; y++) for (let dx = -2; dx <= 2; dx++) for (let dz = -1; dz <= 1; dz++) {
    clear(axisX + dx, y, gateZ + dz, Block.LanternRed);
  }
  clear(axisX, 11, gateZ, Block.NeonGold);
  sculptVolume(builder, [x - 2.55, 4.85, z - 1.72], [5.1, 6.25, 3.44], 0.23, (px, py, pz, variation) => {
    const dx = px - x;
    const dy = py - 8;
    const dz = pz - z;
    if (ellipsoid(dx, dy, dz, 2.48, 3.07, 1.66) > 1) return 0;
    if (Math.abs(dy) > 2.6) return 0x56202f;
    const thunder = Math.abs(dx) < 0.92 && Math.abs(dz) > 1.16
      && (Math.abs(dy - 0.62) < 0.15 || Math.abs(dy + 0.45) < 0.16 || Math.abs(dx + 0.24) < 0.12);
    if (thunder) return 0x351825;
    return (Math.floor((py - 4.85) / 0.23) % 3 === 0) ? 0xc33b36 : variation < 0.45 ? 0xec4536 : 0xff5140;
  }, 'emissive');
  for (const y of [4.95, 10.91]) {
    builder.addBox(x - 1.18, y, z - 0.83, 2.36, 0.18, 1.66, GOLD);
  }
  builder.addBox(x - 0.13, 11, z - 0.13, 0.26, 1.16, 0.26, 0x5e413c);

  for (let y = 45; y <= finialTop; y++) clear(axisX, y, pagodaZ, Block.NeonGold);
  const pz = pagodaZ + 0.5;
  builder.addBox(x - 0.12, 44.95, pz - 0.12, 0.24, finialTop - 44.28, 0.24, GOLD);
  for (let ring = 0; ring < 9; ring++) octagonalPost(builder, x, 45.28 + ring * 0.45, pz, 1.42 - ring * 0.105, 0.16, GOLD);
  cube(builder, [x, finialTop + 0.62, pz], 0.46, 0xffd97a, 'emissive');
}

function matsuri(builder: MicroVoxelBuilder, clear: ClearMacro): void {
  const { x, z, stallX, stallZ } = MATSURI;
  folkRoof(builder, clear, x, z, 4, 4, 13, 3);
  for (let y = 7; y <= 9; y++) for (let dx = -2; dx <= 2; dx++) for (let dz = -1; dz <= 2; dz++) {
    clear(x + dx, y, z + dz, Block.Wood, Block.PlasterWhite);
  }
  sculptVolume(builder, [x - 2.02, 7, z - 1], [5.04, 3.78, 3.8], 0.23, (px, py, pz, variation) => {
    const r = Math.hypot((px - x - 0.5) / 2.16, (py - 8.9) / 1.62);
    const l = Math.abs(pz - z - 0.75);
    if (r > 1 + 0.07 * (1 - l / 1.75) || l > 1.75) return 0;
    if (l > 1.52 && r < 0.9) return r < 0.68 ? 0xf6dcb9 : 0xcda67f;
    return variation > 0.79 ? 0xb78559 : 0x794333;
  });
  for (const dx of [-1.35, 1.35]) {
    builder.addBox(x + dx + 0.25, 7, z - 0.86, 0.47, 0.89, 2.7, 0x53353b);
  }
  for (const a of SIDES) for (const b of SIDES) {
    const from: Point = [x + 0.5, 14.7, z + 0.5];
    const endpoint = (t: number): Point => [from[0] + a * 15 * t, 14.7 - 6.2 * t - 2.1 * t * (1 - t), from[2] + b * 9 * t];
    for (let i = 0; i < 16; i++) beam(builder, endpoint(i / 16), endpoint((i + 1) / 16), 0.22, 0x563942);
    for (let i = 2; i <= 14; i += 2) {
      clear(x + a * i, 14 - Math.round(i * 0.42), z + b * Math.round(i * 9 / 15), Block.LanternRed);
      const [lx, ly, lz] = endpoint(i / 15);
      const color = i % 4 === 0 ? 0xff8761 : 0xffd392;
      cube(builder, [lx, ly - 0.17, lz], 0.22, 0x743942);
      builder.addBox(lx - 0.28, ly - 0.63, lz - 0.26, 0.56, 0.45, 0.52, color, 'emissive');
      cube(builder, [lx, ly - 0.65, lz], 0.24, 0x9a4a4d);
    }
  }
  const banners = [0xc23b53, 0x397e99, 0x437b61, 0xc6843e];
  for (const [side, sx] of stallX.entries()) for (const [row, sz] of stallZ.entries()) {
    for (let dz = 0; dz < 5; dz++) for (let dx = 0; dx < 6; dx++) {
      clear(sx + dx, 6, sz + dz, Block.PlasterWhite, Block.NeonCyan, Block.NeonPink, Block.NeonGold, Block.NeonEmerald);
    }
    for (let i = 0; i < 24; i++) {
      const front = sx + (side === 0 ? 5.65 : 0.35);
      const stripe = i % 8 < 4 ? banners[row] : 0xf3dbc8;
      builder.addBox(sx - 0.2, 6.08, sz - 0.11 + i * 0.22, 6.4, 0.20, 0.219, stripe);
      builder.addBox(front - 0.12, 5.80 - (i % 4 === 2 ? 0.08 : 0), sz - 0.11 + i * 0.22,
        0.25, 0.38, 0.219, stripe);
    }
  }
}

function onsen(builder: MicroVoxelBuilder, clear: ClearMacro): void {
  const { entrance, pool } = ONSEN;
  folkRoof(builder, clear, entrance.x, entrance.z, 4, 1, entrance.eave, 2);
  const x = entrance.x + 0.5;
  const z = entrance.z + 2.95;
  for (let dx = -3; dx <= 3; dx++) for (let y = 6; y <= 7; y++) {
    clear(entrance.x + dx, y, entrance.z + 2, Block.BannerCrimson);
  }
  builder.addBox(x - 3.5, 7.9, z - 0.22, 7, 0.16, 0.27, 0x62423a);
  for (let i = -15; i <= 15; i++) {
    const lift = 0.12 * Math.sin(i * 0.8);
    builder.addBox(x + i * 0.22 - 0.10, 6.06 + lift, z + lift - 0.15, 0.209, 1.86 - lift, 0.19,
      i % 5 === 0 ? 0x98364c : 0x662a47);
  }
  for (const offset of [-0.38, 0, 0.38]) {
    for (let i = 0; i < 5; i++) cube(builder, [x + offset + 0.10 * Math.sin(i * 1.5), 6.7 + i * 0.18, z + 0.21], 0.19, 0xf7dca8);
  }
  for (let i = 0; i <= 8; i++) {
    const t = Math.PI * i / 8;
    cube(builder, [x + 0.75 * Math.cos(t), 6.6 - 0.27 * Math.sin(t), z + 0.20], 0.19, 0xf7dca8);
  }

  for (const [dx, dz, r] of ONSEN_BOULDERS) {
    const bx = pool.x + dx;
    const bz = pool.z + dz;
    for (let i = -1; i <= 1; i++) clear(bx + i, 2, bz, Block.DarkSteel, Block.Grass);
    clear(bx, 3, bz, Block.Grass);
    sculptVolume(builder, [bx + 0.5 - r, 1.76, bz + 0.5 - r], [2 * r, r * 1.5, 2 * r], 0.22, (px, py, pz, variation) => {
      if (ellipsoid(px - bx - 0.5, py - 1.88, pz - bz - 0.5, r, r * 0.91, r * 0.84)
        > 0.91 + variation * 0.14) return 0;
      return py > 2.52 && variation > 0.25 ? (variation < 0.7 ? 0x628858 : 0x8b9c5e) : 0x575d64;
    });
  }
  for (const [bx, bz, height] of ONSEN_BAMBOO) {
    const direction = (bx % 3 - 1) * 0.42;
    for (let y = 2; y <= height + 1; y++) clear(bx, y, bz, Block.BambooGreen);
    for (let i = 0; i < height; i++) {
      const cx = bx + 0.5 + (i / height) * direction;
      const width = 0.29 - 0.011 * i;
      octagonalPost(builder, cx, 2 + i, bz + 0.5, width, 1, i % 2 === 0 ? 0x598853 : 0x729c52);
      octagonalPost(builder, cx, 2.88 + i, bz + 0.5, width + 0.08, 0.12, 0x9ab566);
      if (i < height - 3 || i % 2 === 0) continue;
      for (const side of SIDES) {
        const tip: Point = [cx + side * 0.82, i + 3.44, bz + 0.77];
        beam(builder, [cx, i + 2.92, bz + 0.5], tip, 0.18, 0x4b7b50);
        builder.addBox(tip[0] - 0.28, tip[1], tip[2] - 0.10, 0.55, 0.14, 0.32, 0x679650);
      }
    }
  }
}

function castle(builder: MicroVoxelBuilder, clear: ClearMacro): void {
  const { x, z, tiers } = CASTLE;
  for (const tier of tiers) {
    folkRoof(builder, clear, x, z, tier.radius, tier.radius, tier.eave, tier.rise);
    const cy = tier.eave + tier.rise + 0.38;
    for (const side of SIDES) {
      const cx = x + 0.5 + side * (tier.radius + 0.18);
      for (let step = 0; step < 9; step++) {
        const t = step / 8;
        const px = cx + side * (1.01 * t - 0.38 * t ** 3);
        const py = cy + 1.33 * t;
        cube(builder, [px, py, z + 0.5], 0.40 - t * 0.16, GOLD);
        if (step > 5) for (const dz of SIDES) cube(builder, [px, py + 0.12, z + 0.5 + dz * (step - 5) * 0.11], 0.22, GOLD);
      }
      cube(builder, [cx - side * 0.18, cy + 0.22, z + 0.5], 0.46, 0xe9aa46);
      cube(builder, [cx - side * 0.30, cy + 0.28, z + 0.76], 0.13, 0x5a362c);
    }
  }
}

function taikobashi(builder: MicroVoxelBuilder, clear: ClearMacro): void {
  const { minX, maxX, minZ, maxZ } = RIVER.taikobashi;
  for (const z of [minZ, maxZ]) {
    const cz = z + 0.5;
    for (let x: number = minX; x <= maxX; x++) {
      const y = Math.round(taikobashiHeight(x));
      clear(x, y + 1, z, Block.ToriiVermilion);
      clear(x, y + 2, z, Block.ToriiVermilion);
      if ((x - minX) % 3 === 0 || x === maxX) {
        octagonalPost(builder, x + 0.5, y + 0.96, cz, 0.44, 1.30, VERMILION);
        cube(builder, [x + 0.5, y + 2.31, cz], 0.42, 0x523541);
      }
      for (let step = 0; step < 4; step++) {
        const bx = x + step * 0.25;
        const dy = taikobashiHeight(bx) - 0.14;
        builder.addBox(bx, dy - 0.27, cz - 0.29, 0.247, 0.70, 0.58, 0x843d39);
        builder.addBox(bx, dy + 1.52, cz - 0.13, 0.247, 0.19, 0.26, VERMILION);
        builder.addBox(bx, dy + 2.02, cz - 0.19, 0.247, 0.20, 0.38, 0xe26a50);
      }
    }
  }
  for (const [index, z] of RIVER.streamerPosts.entries()) {
    const x = RIVER.bankX - 0.5;
    for (let y = 2; y <= 11; y++) clear(RIVER.bankX - 1, y, z, Block.Wood);
    octagonalPost(builder, x, 2, z + 0.5, 0.33, 10, 0x765241);
    cube(builder, [x, 12.03, z + 0.5], 0.40, GOLD);
    const palette = [0xc54b59, 0x468bb6, 0x7765a7, 0x429c78];
    for (let fish = 0; fish < 3; fish++) {
      const y = 10.7 - fish * 1.42;
      const length = 5.4 - fish * 0.8;
      const from = x + 0.61;
      const color = palette[(index + fish) % palette.length];
      beam(builder, [x, y, z + 0.5], [from, y, z + 0.5], 0.18, 0xd7bc91);
      sculptVolume(builder, [from, y - 0.65, z - 0.12], [length, 1.3, 1.48], 0.21, (px, py, pz, variation) => {
        const t = (px - from) / length;
        const dy = py - y - 0.19 * Math.sin(t * 9);
        const dz = pz - z - 0.5 - 0.32 * Math.sin(t * 6);
        const width = 0.48 * (1 - t) + 0.07;
        const body = (dy / width) ** 2 + (dz / (width * 0.84)) ** 2 < 1;
        const tail = t > 0.75 && Math.abs(dz) < 0.12 && Math.abs(dy) > (t - 0.75) * 0.76 && Math.abs(dy) < 0.13 + t * 0.34;
        if (!body && !tail) return 0;
        if (t < 0.11 || (t < 0.3 && Math.abs(dy - 0.04) < 0.19 && Math.abs(dz) > 0.20)) {
          return t > 0.16 && t < 0.23 && Math.abs(dy) < 0.13 ? 0x32283a : WHITE;
        }
        return variation > 0.85 && Math.abs(dy) < 0.23 ? 0xf0cc83 : color;
      });
    }
  }
}

function landmarkMask(world: Uint8Array): Set<number> {
  const hidden = new Set<number>();
  const mark = (x: number, y: number, z: number, ...blocks: BlockId[]): void => {
    if (blocks.includes(readVoxel(world, x, y, z))) hidden.add(voxelIndex(x, y, z));
  };

  for (let y = 10; y <= TOWER.top; y++) for (let dz = -11; dz <= 11; dz++) for (let dx = -11; dx <= 11; dx++) {
    // At the roof line the shaft and FootTown's white parapet occupy neighboring cells.
    if (y === 10 && (Math.abs(dz) !== 11 || Math.abs(dx) < 10)) continue;
    mark(TOWER.x + dx, y, TOWER.z + dz, Block.TowerRed, Block.TowerWhite, Block.WarmWindow, Block.CoolWindow, Block.DarkSteel);
  }
  for (const gate of SHRINE.gates) {
    for (let x = SHRINE.x - 6; x <= SHRINE.x + 6; x++) for (let y = 2; y <= 11; y++) {
      mark(x, y, gate, Block.ToriiVermilion, Block.DarkSteel, Block.RoofTile, Block.NeonGold);
    }
  }
  for (let y = 11; y <= 18; y++) for (let z = SHRINE.frontZ - 2; z <= SHRINE.z + 7; z++) {
    for (let x = SHRINE.x - 9; x <= SHRINE.x + 9; x++) mark(x, y, z, Block.RoofTile, Block.Wood, Block.NeonGold);
  }
  for (let x = SHRINE.x - 3; x <= SHRINE.x + 3; x++) mark(x, 9, SHRINE.frontZ - 1, Block.TrackRail);
  for (const side of SIDES) for (const z of SHRINE.lanterns) {
    const x = SHRINE.x + side * 8;
    mark(x, 2, z, Block.Concrete);
    mark(x, 3, z, Block.DarkSteel);
    mark(x, 4, z, Block.WarmWindow);
    mark(x, 5, z, Block.RoofTile);
  }

  for (const [x, crown, z] of SCULPTED_SAKURA) {
    for (let y = crown - 2; y <= crown + 3; y++) for (let dz = -4; dz <= 4; dz++) {
      for (let dx = -4; dx <= 4; dx++) mark(x + dx, y, z + dz, Block.SakuraLeaves, Block.SakuraLight);
    }
    for (let y = 2; y <= crown; y++) mark(x, y, z, Block.Wood);
    for (const [dx, dy, dz] of [[-1, -2, 0], [-2, -1, 1], [1, -1, 0], [2, 0, 0], [0, -1, -1]]) {
      mark(x + dx, crown + dy, z + dz, Block.Wood);
    }
  }

  const h = SHIBUYA.hachiko;
  for (let x = h.x - 3; x <= h.x + 4; x++) for (let z = h.z - 2; z <= h.z + 2; z++) {
    for (let y = 3; y <= 9; y++) mark(x, y, z, Block.DarkSteel, Block.TrackRail, Block.Wood, Block.ToriiVermilion, Block.TowerWhite);
  }
  for (const { axis, stop, centers } of TRAFFIC_APPROACHES) {
    const signal = (across: number, y: number, block: BlockId): void => {
      if (axis === 'x') mark(stop, y, across, block);
      else mark(across, y, stop, block);
    };
    for (let a = AVENUE.min - 2; a <= AVENUE.max + 2; a++) signal(a, AVENUE.signalY + 1, Block.DarkSteel);
    for (const a of [AVENUE.min - 2, AVENUE.max + 2]) {
      signal(a, 2, Block.Concrete);
      for (let y = 3; y <= AVENUE.signalY; y++) signal(a, y, Block.DarkSteel);
    }
    for (const a of centers) signal(Math.floor(a), AVENUE.signalY, Block.DarkSteel);
  }

  for (let shop = 0; shop < 3; shop++) {
    const x = ALLEY.minX + 1 + shop * 8;
    for (const awning of [ALLEY.z - 1, ALLEY.z + 2]) {
      for (let dx = 0; dx < 6; dx++) mark(x + dx, 6, awning, Block.RoofTile);
    }
    for (let dz = -2; dz <= 3; dz++) for (let y = 7; y <= 10; y++) {
      mark(x + 3, y, ALLEY.z + dz, Block.DarkSteel, Block.LanternRed);
    }
  }
  for (const [x, z, facing] of ALLEY_VENDING) {
    for (let dx = 0; dx <= 1; dx++) {
      for (let y = 2; y <= 4; y++) mark(x + dx, y, z, Block.DarkSteel);
      mark(x + dx, 3, z + facing, dx === 0 ? Block.CoolWindow : Block.NeonGold);
      mark(x + dx, 4, z + facing, Block.NeonCyan);
    }
  }

  const spec = RIVER.bridge;
  for (let x = spec.secondRiseX; x < WORLD_WIDTH; x++) {
    for (const z of [spec.minZ, spec.maxZ]) mark(x, avenueSurfaceY(x, z) + 1, z, Block.DarkSteel, Block.NeonCyan);
    if (x < spec.archStartX) continue;
    for (const z of [spec.minZ + 1, spec.maxZ - 1]) {
      for (let y = avenueSurfaceY(x, z) + 1; y <= spec.deckY + 13; y++) {
        mark(x, y, z, Block.TowerWhite, Block.TrackRail, Block.NeonCyan, Block.NeonGold);
      }
    }
  }
  return hidden;
}

export interface MicroCityLayer {
  root: THREE.Group;
  glass: THREE.MeshStandardMaterial;
  emissive: THREE.MeshBasicMaterial;
  isHiddenByMicro(x: number, y: number, z: number, block: BlockId): boolean;
  syncEdits(world: Uint8Array): void;
  updateEdit(index: number, block: BlockId): boolean;
  dispose(): void;
}

export function createMicroCity(baseWorld: Uint8Array): MicroCityLayer {
  const builder = new MicroVoxelBuilder();
  const hidden = landmarkMask(baseWorld);
  tower(builder);
  shrine(builder);
  sakura(builder);
  hachiko(builder);
  crossing(builder);
  alley(builder);
  rooftopCraft(builder, baseWorld, hidden);
  bridge(builder);
  const clear: ClearMacro = (x, y, z, ...blocks) => {
    if (blocks.includes(readVoxel(baseWorld, x, y, z))) hidden.add(voxelIndex(x, y, z));
  };
  asakusa(builder, clear);
  matsuri(builder, clear);
  onsen(builder, clear);
  castle(builder, clear);
  taikobashi(builder, clear);

  const root = new THREE.Group();
  root.name = 'Micro City';
  const materials = {
    opaque: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0.06 }),
    glass: new THREE.MeshStandardMaterial({
      vertexColors: true, transparent: true, opacity: 0.47, roughness: 0.18, metalness: 0.36,
      depthWrite: false, side: THREE.DoubleSide, forceSinglePass: true,
    }),
    emissive: new THREE.MeshBasicMaterial({ vertexColors: true }),
  };
  const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  const maskHeight = Math.ceil(WORLD_VOLUME / EDIT_MASK_WIDTH);
  const edits: Uint8Array<ArrayBuffer> = new Uint8Array(EDIT_MASK_WIDTH * maskHeight);
  // Voxel indices form a linear array packed into 2048-texel rows.
  const texture = new THREE.DataTexture(edits, EDIT_MASK_WIDTH, maskHeight, THREE.RedFormat, THREE.UnsignedByteType);
  texture.needsUpdate = true;
  const editCount = { value: 0 };
  for (const material of [...Object.values(materials), depth]) {
    material.onBeforeCompile = (shader) => {
      shader.uniforms.microEdits = { value: texture };
      shader.uniforms.microEditCount = editCount;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vMicroPosition;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvMicroPosition = position - normal * 0.0001;');
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', [
          '#include <common>', 'varying vec3 vMicroPosition;', 'uniform highp sampler2D microEdits;', 'uniform int microEditCount;',
        ].join('\n'))
        .replace('#include <clipping_planes_fragment>', [
          '#include <clipping_planes_fragment>',
          '  if (microEditCount > 0) {',
          '    ivec3 cell = ivec3(floor(vMicroPosition));',
          `    if (all(greaterThanEqual(cell, ivec3(0))) && all(lessThan(cell, ivec3(${WORLD_WIDTH}, ${WORLD_HEIGHT}, ${WORLD_DEPTH})))) {`,
          `      int idx = cell.x + ${WORLD_WIDTH} * (cell.z + ${WORLD_DEPTH} * cell.y);`,
          '      ivec2 uv = ivec2(idx & 2047, idx >> 11);',
          '      if (texelFetch(microEdits, uv, 0).r > 0.5) discard;',
          '    }',
          '  }',
        ].join('\n'));
    };
  }
  const meshes = LAYERS.map((layer) => {
    const mesh = new THREE.Mesh(builder.geometry(layer), materials[layer]);
    mesh.name = layer;
    mesh.castShadow = layer === 'opaque';
    mesh.receiveShadow = layer !== 'emissive';
    if (mesh.castShadow) mesh.customDepthMaterial = depth;
    root.add(mesh);
    return mesh;
  });
  const { covered } = builder;
  const updateEdit = (index: number, block: BlockId): boolean => {
    if (!covered.has(index)) return false;
    const value = baseWorld[index] === block ? 0 : 255;
    if (edits[index] === value) return false;
    edits[index] = value;
    editCount.value += value === 0 ? -1 : 1;
    return true;
  };
  return {
    root,
    glass: materials.glass,
    emissive: materials.emissive,
    isHiddenByMicro(x, y, z, block) {
      const i = voxelIndex(x, y, z);
      return hidden.has(i) && baseWorld[i] === block && isInsideWorld(x, y, z);
    },
    syncEdits(world) {
      let changed = false;
      for (const index of covered) if (updateEdit(index, world[index] as BlockId)) changed = true;
      if (changed) texture.needsUpdate = true;
    },
    updateEdit(index, block) {
      if (!updateEdit(index, block)) return false;
      texture.needsUpdate = true;
      return true;
    },
    dispose() {
      root.removeFromParent();
      for (const mesh of meshes) mesh.geometry.dispose();
      root.clear();
      for (const material of Object.values(materials)) material.dispose();
      depth.dispose();
      texture.dispose();
    },
  };
}
