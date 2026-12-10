import {
  BoxGeometry, Color, CylinderGeometry, Group, InstancedMesh, Matrix4, MeshBasicMaterial, MeshStandardMaterial,
  Quaternion, Vector3,
} from 'three';
import { Block } from '../shared/blocks.js';
import type { BlockId } from '../shared/blocks.js';
import type { TimeOfDay } from '../shared/protocol.js';
import {
  ALLEY, ASAKUSA, AVENUE, CASTLE, HANAMACHI, HERITAGE_HALL, MATSURI, OFFICE_LOTS, ONSEN, RIVER,
  SECONDARY_STREETS, SHIBUYA, SHRINE, TOWER, VIADUCT, voxelIndex, WORLD_DEPTH, WORLD_HEIGHT, WORLD_WIDTH,
} from '../shared/tokyoWorld.js';
import type { DistrictBounds } from '../shared/tokyoWorld.js';

type Point = readonly [x: number, y: number, z: number];
type Layer = 'metal' | 'accent' | 'glow' | 'wire';
type Axis = 'x' | 'z';
type Curb = { axis: Axis; along: number; across: number; toward: number; avenue: boolean };

interface Part {
  layer: Layer;
  matrix: Matrix4;
  color: number;
  beacon?: boolean;
  index?: number;
}

interface Placement {
  cells: Set<number>;
  supports: Map<number, BlockId>;
  parts: Part[];
  visible: boolean;
}

const LAYERS: readonly Layer[] = ['metal', 'accent', 'glow', 'wire'];
const METAL = 0x343e4e;
const TRIM = 0x657482;
const WARM_AMBER = 0xffbb62;
const COOL_WHITE = 0xc9eaff;
const BEACON_RED = 0xff2549;
const CEDAR = 0x8b5b3e;
const BLADE_COLORS = [0xff4fa3, 0x32e6ff, 0xffbf4a, 0x3bf0a2, 0xff5a42, 0xfff0d6] as const;
const GLOW = { night: 2.7, dusk: 1.65, day: 0.54 } as const;
const UP = new Vector3(0, 1, 0);
const HIDDEN = new Matrix4().makeTranslation(0, -WORLD_HEIGHT * 8, 0);
const LANDMARKS = [TOWER, SHRINE, ONSEN, CASTLE, MATSURI, HANAMACHI, HERITAGE_HALL, ALLEY];
const MEDIA_BOUNDS: DistrictBounds = {
  minX: SHIBUYA.media.x, maxX: SHIBUYA.media.x + SHIBUYA.media.width - 1,
  minZ: SHIBUYA.media.z, maxZ: SHIBUYA.media.z + SHIBUYA.media.depth - 1,
};
const HACHIKO_BOUNDS: DistrictBounds = {
  minX: SHIBUYA.hachiko.x - 4, maxX: SHIBUYA.hachiko.x + 5,
  minZ: SHIBUYA.hachiko.z - 3, maxZ: SHIBUYA.hachiko.z + 3,
};
const OFFICE_BOUNDS = OFFICE_LOTS.map(([x, z, width, depth]) =>
  ({ minX: x, minZ: z, maxX: x + width - 1, maxZ: z + depth - 1 }));

function inBounds(x: number, z: number, area: DistrictBounds, margin = 0): boolean {
  return x >= area.minX - margin && x <= area.maxX + margin && z >= area.minZ - margin && z <= area.maxZ + margin;
}

function protectedColumn(x: number, z: number, includeOffices = true): boolean {
  return x < 1 || z < 1 || x >= RIVER.bridge.firstRiseX || z >= WORLD_DEPTH - 1
    || (z >= VIADUCT.minZ - 2 && z <= VIADUCT.maxZ + 2)
    || (inBounds(x, z, ASAKUSA, 1) && Math.abs(x - ASAKUSA.axisX) <= 15)
    || inBounds(x, z, MEDIA_BOUNDS, 2) || inBounds(x, z, HACHIKO_BOUNDS, 1)
    || LANDMARKS.some((area) => inBounds(x, z, area, 1))
    || (includeOffices && OFFICE_BOUNDS.some((area) => inBounds(x, z, area, 2)));
}

function avenueColumn(x: number, z: number, margin = 0): boolean {
  return (x >= AVENUE.min - margin && x <= AVENUE.max + margin)
    || (z >= AVENUE.min - margin && z <= AVENUE.max + margin);
}

function curbPoint({ axis, along, across, toward }: Curb, offset: number, y: number, inward: number): Point {
  const a = along + 0.5 + offset;
  const b = across + 0.5 + toward * inward;
  return axis === 'x' ? [a, y, b] : [b, y, a];
}

function box(layer: Layer, [x, y, z]: Point, [w, h, d]: Point, color: number, beacon = false): Part {
  return { layer, matrix: new Matrix4().makeScale(w, h, d).setPosition(x, y, z), color, beacon };
}

function curbBox(curb: Curb, along: number, y: number, inward: number, width: number, height: number, depth: number, color: number, layer: Layer): Part {
  return box(layer, curbPoint(curb, along, y, inward), curb.axis === 'x' ? [width, height, depth] : [depth, height, width], color);
}

function segment(from: Point, to: Point, width: number, color: number): Part {
  const center = new Vector3(...from);
  const delta = new Vector3(...to).sub(center);
  const length = delta.length();
  center.addScaledVector(delta, 0.5);
  return {
    layer: 'wire', color,
    matrix: new Matrix4().compose(center, new Quaternion().setFromUnitVectors(UP, delta.divideScalar(length)),
      new Vector3(width, length + 0.008, width)),
  };
}

export class CityProps {
  readonly root = new Group();
  private readonly cube = new BoxGeometry(1, 1, 1);
  private readonly cylinder = new CylinderGeometry(0.43, 0.5, 1, 8);
  private readonly metal = new MeshStandardMaterial({ roughness: 0.58, metalness: 0.26 });
  private readonly accent = new MeshStandardMaterial({ roughness: 0.82 });
  private readonly glow = new MeshBasicMaterial();
  private readonly wire = new MeshStandardMaterial({ roughness: 0.69, metalness: 0.18 });
  private readonly materials = { metal: this.metal, accent: this.accent, glow: this.glow, wire: this.wire };
  private readonly batches = new Map<Layer, InstancedMesh>();
  private readonly placementsByCell = new Map<number, Placement[]>();
  private readonly beacons: number[] = [];
  private readonly color = new Color();
  private previousElapsed = 0;
  private previousTime: TimeOfDay = 'night';
  private glowLevel: number = GLOW.night;
  private beaconFrame = -1;

  constructor(world: Uint8Array) {
    this.root.name = 'city props';
    this.rebuild(world);
  }

  rebuild(world: Uint8Array): void {
    this.clearBatches();
    const tops = new Uint8Array(WORLD_WIDTH * WORLD_DEPTH);
    const at = (x: number, y: number, z: number): BlockId => x < 0 || y < 0 || z < 0
      || x >= WORLD_WIDTH || y >= WORLD_HEIGHT || z >= WORLD_DEPTH ? Block.Air : (world[voxelIndex(x, y, z)] ?? Block.Air) as BlockId;
    const topAt = (x: number, z: number): number => tops[x + z * WORLD_WIDTH];
    for (let z = 0; z < WORLD_DEPTH; z++) for (let x = 0; x < WORLD_WIDTH; x++) {
      for (let y = WORLD_HEIGHT - 1; y > 0; y--) {
        if (at(x, y, z) === Block.Air) continue;
        tops[x + z * WORLD_WIDTH] = y;
        break;
      }
    }

    const layers: Record<Layer, Part[]> = { metal: [], accent: [], glow: [], wire: [] };
    const occupied = new Set<number>();
    const supportsAt = (points: readonly Point[]): Map<number, BlockId> => new Map(points.map(([x, y, z]) =>
      [voxelIndex(Math.floor(x), y, Math.floor(z)), at(Math.floor(x), y, Math.floor(z))]));
    const keep = (
      parts: Part[], supports: Map<number, BlockId>, dependencies: readonly Placement[] = [], allowOfficeFacade = false,
    ): Placement | undefined => {
      const cells = new Set<number>();
      // The matrix's absolute axis extents bound the entire scaled and rotated part.
      for (const { matrix: { elements: e } } of parts) {
        const dx = 0.5 * (Math.abs(e[0]) + Math.abs(e[4]) + Math.abs(e[8]));
        const dy = 0.5 * (Math.abs(e[1]) + Math.abs(e[5]) + Math.abs(e[9]));
        const dz = 0.5 * (Math.abs(e[2]) + Math.abs(e[6]) + Math.abs(e[10]));
        for (let z = Math.floor(e[14] - dz + 1e-6); z <= Math.floor(e[14] + dz - 1e-6); z++) {
          for (let x = Math.floor(e[12] - dx + 1e-6); x <= Math.floor(e[12] + dx - 1e-6); x++) {
            if (protectedColumn(x, z, !allowOfficeFacade)) return;
            for (let h = Math.floor(e[13] - dy + 1e-6); h <= Math.floor(e[13] + dy - 1e-6); h++) {
              if (h < 2 || h >= WORLD_HEIGHT || at(x, h, z) !== Block.Air) return;
              const index = voxelIndex(x, h, z);
              if (occupied.has(index) && !dependencies.some((other) => other.cells.has(index))) return;
              cells.add(index);
            }
          }
        }
      }
      for (const cell of cells) occupied.add(cell);
      for (const other of dependencies) {
        for (const cell of other.cells) cells.add(cell);
        for (const [cell, block] of other.supports) supports.set(cell, block);
      }
      const placement = { cells, supports, parts, visible: true };
      for (const cell of [...cells, ...supports.keys()]) {
        const placements = this.placementsByCell.get(cell);
        if (placements) placements.push(placement);
        else this.placementsByCell.set(cell, [placement]);
      }
      for (const part of parts) {
        part.index = layers[part.layer].length;
        layers[part.layer].push(part);
      }
      return placement;
    };

    const ground = (curb: Curb, offset = 0, inward = 0): BlockId => {
      const [x, , z] = curbPoint(curb, offset, 1, inward);
      return at(Math.floor(x), 1, Math.floor(z));
    };
    const clearCurb = (curb: Curb, offsets: readonly number[]): boolean => offsets.every((offset) => {
      const [x, , z] = curbPoint(curb, offset, 1, 0);
      return !protectedColumn(Math.floor(x), Math.floor(z)) && ground(curb, offset) === Block.SidewalkTile
        && ground(curb, offset, 1) === Block.Asphalt
        && (curb.avenue ? ground(curb, offset, -1) === Block.TactileYellow : !avenueColumn(x, z, 4));
    });
    const nearCrossing = (along: number, distance: number): boolean =>
      Math.min(Math.abs(along - AVENUE.nearCrosswalk), Math.abs(along - AVENUE.farCrosswalk)) <= distance;
    const addLamp = (curb: Curb): void => {
      if (!clearCurb(curb, [-1, 0, 1])) return;
      const base = curbPoint(curb, 0, 2, 0.06);
      const arm = [[0.06, 5.69], [0.10, 5.99], [0.20, 6.24], [0.34, 6.43], [0.49, 6.55], [0.64, 6.57]];
      const parts = [curbBox(curb, 0, 2.095, 0.06, 0.28, 0.19, 0.28, METAL, 'metal'),
        segment([base[0], 2.10, base[2]], curbPoint(curb, 0, arm[0][1] + 0.025, arm[0][0]), 0.128, METAL)];
      for (let i = 1; i < arm.length; i++) {
        parts.push(segment(curbPoint(curb, 0, arm[i - 1][1], arm[i - 1][0]),
          curbPoint(curb, 0, arm[i][1], arm[i][0]), 0.093 - i * 0.004, METAL));
      }
      parts.push(curbBox(curb, 0, 6.55, 0.76, 0.25, 0.13, 0.43, METAL, 'metal'),
        curbBox(curb, 0, 6.598, 0.77, 0.20, 0.029, 0.34, TRIM, 'accent'),
        curbBox(curb, 0, 6.477, 0.78, 0.19, 0.022, 0.33, curb.avenue ? COOL_WHITE : WARM_AMBER, 'glow'));
      keep(parts, supportsAt([curbPoint(curb, 0, 1, 0)]));
    };

    for (const axis of ['x', 'z'] as const) for (const toward of [-1, 1]) {
      const across = toward === 1 ? AVENUE.min - 1 : AVENUE.max + 1;
      const length = axis === 'x' ? WORLD_WIDTH : WORLD_DEPTH;
      for (let along = 4; along < length - 4; along++) {
        const curb = { axis, along, across, toward, avenue: true };
        if (along % 19 === (toward > 0 ? 5 : 12) && !nearCrossing(along, 4)) addLamp(curb);
        if (nearCrossing(along, 2)) continue;
        if (nearCrossing(along, 5) && along % 3 === 1 && clearCurb(curb, [-1, 0, 1])) {
          keep([
            curbBox(curb, 0, 2.38, 0.29, 0.15, 0.76, 0.15, METAL, 'metal'),
            curbBox(curb, 0, 2.69, 0.29, 0.154, 0.075, 0.154, 0xc1a87c, 'accent'),
          ], supportsAt([curbPoint(curb, 0, 1, 0)]));
        } else if (along % 9 === 2 && !nearCrossing(along, 6) && clearCurb(curb, [-2, -1, 0, 1, 2])) {
          keep([
            ...[-1.05, 1.05].map((end) => curbBox(curb, end, 2.48, 0.29, 0.105, 0.96, 0.105, METAL, 'metal')),
            ...[2.39, 2.86].map((y) => curbBox(curb, 0, y, 0.29, 2.25, 0.081, 0.088, METAL, 'metal')),
          ], supportsAt([-1, 1].map((end) => curbPoint(curb, end, 1, 0))));
        }
      }
    }

    const frontage = new Set<BlockId>([Block.PlasterWhite, Block.Wood, Block.Concrete, Block.GlassTower, Block.WarmWindow, Block.CoolWindow, Block.ShojiWall]);
    const vendor = (curb: Curb): void => {
      if (ground(curb) !== Block.SidewalkTile || ground(curb, 0, 1) !== Block.SidewalkTile) return;
      const [x, , z] = curbPoint(curb, 0, 2, -1);
      const wx = Math.floor(x), wz = Math.floor(z);
      if (!frontage.has(at(wx, 2, wz)) || !frontage.has(at(wx, 3, wz))) return;
      const red = (curb.along + curb.across) % 3 !== 0;
      const supports = supportsAt([curbPoint(curb, 0, 1, 0), [x, 2, z], [x, 3, z]]);
      keep([
        curbBox(curb, 0, 2.85, -0.225, 0.77, 1.70, 0.55, red ? 0xb7243d : 0x275984, 'accent'),
        curbBox(curb, 0, 3.286, 0.057, 0.665, 0.63, 0.03, 0xe5f5ff, 'glow'),
        ...[-0.19, 0, 0.19].map((dx, i) => curbBox(curb, dx, 3.195, 0.082, 0.15, 0.12, 0.025,
          i === 1 ? 0x4999ff : 0xff4e55, 'glow')),
        curbBox(curb, 0.239, 2.80, 0.071, 0.14, 0.16, 0.045, TRIM, 'metal'),
        curbBox(curb, -0.07, 2.28, 0.070, 0.40, 0.13, 0.047, METAL, 'metal'),
      ], supports);
    };

    for (const { axis, minX, maxX, minZ, maxZ } of SECONDARY_STREETS) for (const toward of [-1, 1]) {
      const start = axis === 'x' ? minX : minZ, end = axis === 'x' ? maxX : maxZ;
      const across = axis === 'x' ? toward > 0 ? minZ - 1 : maxZ + 1 : toward > 0 ? minX - 1 : maxX + 1;
      let previous: { curb: Curb; placement: Placement } | undefined;
      for (let along = start + 3; along <= end - 3; along++) {
        const curb = { axis, along, across, toward, avenue: false };
        if ((along - start) % 17 === (toward > 0 ? 12 : 8)) addLamp(curb);
        if ((along - start) % 14 === 6) vendor({ ...curb, across: across - toward * 2 });
        if ((along - start) % 18 === (toward > 0 ? 3 : 11) && clearCurb(curb, [-1, 0, 1])) {
          // Low warm cedar Andon garden lantern beside quiet neighborhood walks.
          keep([
            curbBox(curb, 0, 2.09, -0.05, 0.38, 0.18, 0.38, TRIM, 'metal'),
            curbBox(curb, 0, 2.48, -0.05, 0.24, 0.58, 0.24, WARM_AMBER, 'glow'),
            ...[-0.125, 0.125].flatMap((a) => [-0.125, 0.125].map((b) =>
              curbBox(curb, a, 2.48, -0.05 + b, 0.045, 0.62, 0.045, CEDAR, 'accent'))),
            curbBox(curb, 0, 2.83, -0.05, 0.42, 0.09, 0.42, METAL, 'metal'),
            curbBox(curb, 0, 2.90, -0.05, 0.24, 0.07, 0.24, METAL, 'metal'),
          ], supportsAt([curbPoint(curb, 0, 1, 0)]));
        } else if ((along - start) % 24 === (toward > 0 ? 15 : 4) && clearCurb(curb, [-1, 0, 1])) {
          // Compact Tokyo cedar sidewalk bench facing the lane.
          keep([
            ...[-0.56, 0.56].map((dx) => curbBox(curb, dx, 2.19, -0.10, 0.09, 0.38, 0.36, METAL, 'metal')),
            curbBox(curb, 0, 2.40, -0.09, 1.46, 0.075, 0.40, CEDAR, 'accent'),
            curbBox(curb, 0, 2.68, -0.26, 1.46, 0.22, 0.065, CEDAR, 'accent'),
            ...[-0.56, 0.56].map((dx) => curbBox(curb, dx, 2.57, -0.26, 0.07, 0.36, 0.07, METAL, 'metal')),
          ], supportsAt([curbPoint(curb, 0, 1, 0)]));
        }
        if ((along - start) % 16 !== 7 || !clearCurb(curb, [-1, 0, 1])) continue;
        const [px, , pz] = curbPoint(curb, 0, 2, 0);
        if (pz < 175 && !inBounds(px, pz, ASAKUSA, 2)) continue;
        let lowRise = true;
        for (let dx = -3; dx <= 3 && lowRise; dx++) for (let dz = -3; dz <= 3; dz++) {
          if (topAt(Math.floor(px) + dx, Math.floor(pz) + dz) >= 15) lowRise = false;
        }
        if (!lowRise) continue;
        const parts = [
          curbBox(curb, 0, 2.10, -0.10, 0.28, 0.20, 0.28, TRIM, 'metal'),
          segment(curbPoint(curb, 0, 2.08, -0.10), curbPoint(curb, 0, 8.58, -0.10), 0.19, 0x695950),
          ...[8.00, 8.40].map((y) => curbBox(curb, 0, y, -0.10, 0.10, 0.10, 0.68, METAL, 'metal')),
          ...[-0.36, -0.10, 0.16].map((depth) => curbBox(curb, 0, 8.50, depth, 0.084, 0.13, 0.09, 0xb7bdba, 'accent')),
        ];
        const placement = keep(parts, supportsAt([curbPoint(curb, 0, 1, 0)]));
        if (!placement) continue;
        if (previous && along - previous.curb.along <= 32) {
          const span = along - previous.curb.along;
          let routeClear = true;
          for (let offset = 0; offset <= span && routeClear; offset++) {
            const [x, , z] = curbPoint(previous.curb, offset, 0, 0);
            routeClear = !avenueColumn(x, z, 3) && topAt(Math.floor(x), Math.floor(z)) < 9;
          }
          if (routeClear) {
            const startCurb = previous.curb;
            const lines: Part[] = [];
            const edge = Math.cosh(1.2);
            const sag = (0.45 + span * 0.021) / (edge - 1);
            for (const [height, depth] of [[8.56, -0.36], [8.56, 0.16], [8.02, -0.10]]) {
              const anchor = (t: number): Point => curbPoint(startCurb, span * t,
                height - sag * (edge - Math.cosh((t - 0.5) * 2.4)), depth);
              const steps = Math.ceil(span / 2);
              for (let i = 0; i < steps; i++) lines.push(segment(anchor(i / steps), anchor((i + 1) / steps), 0.023, 0x222733));
            }
            keep(lines, new Map(), [previous.placement, placement]);
          }
        }
        previous = { curb, placement };
      }
    }

    // Commercial vending alcoves and protruding Tokyo sode-kanban vertical neon sign blades beside the avenue.
    const bladeWall = new Set<BlockId>([Block.Concrete, Block.DarkSteel, Block.GlassTower, Block.WarmWindow, Block.CoolWindow, Block.PlasterWhite]);
    for (const axis of ['x', 'z'] as const) for (const toward of [-1, 1]) {
      for (let along = 25; along < 246; along += 3) {
        if (nearCrossing(along, 5) || (along + toward * 3) % 7 > 2) continue;
        for (let inset = 3; inset <= 5; inset++) {
          vendor({ axis, along, across: toward > 0 ? AVENUE.min - inset : AVENUE.max + inset, toward, avenue: true });
        }
      }
      for (let along = 30; along < 240; along += 4) {
        if (nearCrossing(along, 2) || Math.abs(along - AVENUE.nearStop) <= 1 || Math.abs(along - AVENUE.farStop) <= 1) continue;
        // Scan outward from the avenue sidewalk to find the first clean mid-rise/tower commercial facade.
        for (let inset = 3; inset <= 6; inset++) {
          const across = toward > 0 ? AVENUE.min - inset : AVENUE.max + inset;
          const curb: Curb = { axis, along, across, toward, avenue: true };
          const [wx, , wz] = curbPoint(curb, 0, 7, -1);
          const wallX = Math.floor(wx), wallZ = Math.floor(wz);
          if (protectedColumn(wallX, wallZ, false)) break;
          const roofY = topAt(wallX, wallZ);
          if (roofY < 13) continue;
          const tiers = roofY >= 24 && (along + inset) % 2 === 0 ? [6, 12] : [7 + ((along * 3 + (toward > 0 ? 1 : 4)) % 2) * 4];
          let placed = false;
          for (const [tierIndex, baseY] of tiers.entries()) {
            const tall = roofY >= 20 && (along + inset + tierIndex) % 3 !== 0 ? 4 : 3;
            if (baseY + tall > roofY - 2) continue;
            let solid = true;
            const supportPoints: Point[] = [];
            for (let dy = 0; dy < tall; dy++) {
              const wallBlock = at(wallX, baseY + dy, wallZ);
              if (!bladeWall.has(wallBlock)) { solid = false; break; }
              supportPoints.push([wallX, baseY + dy, wallZ]);
            }
            if (!solid) continue;
            // Ensure clear air both at the blade cell and one cell further toward the avenue.
            const [ax, , az] = curbPoint(curb, 0, baseY, 1);
            const clearX = Math.floor(ax), clearZ = Math.floor(az);
            let airClear = true;
            for (let dy = 0; dy < tall; dy++) {
              if (at(clearX, baseY + dy, clearZ) !== Block.Air) { airClear = false; break; }
            }
            if (!airClear) continue;
            const color = BLADE_COLORS[(along * 5 + inset * 3 + tierIndex * 2 + (toward > 0 ? 0 : 2) + (axis === 'x' ? 0 : 1)) % BLADE_COLORS.length];
            const midY = baseY + tall * 0.5;
            const height = tall - 0.16;
            const parts: Part[] = [
              // Top & bottom wall-mount steel brackets anchored flush against the facade wall.
              curbBox(curb, 0, baseY + 0.36, -0.36, 0.09, 0.11, 0.28, METAL, 'metal'),
              curbBox(curb, 0, baseY + tall - 0.36, -0.36, 0.09, 0.11, 0.28, METAL, 'metal'),
              // Slim dark-steel vertical sign frame protruding perpendicularly over the sidewalk.
              curbBox(curb, 0, midY, 0.08, 0.17, height, 0.78, METAL, 'metal'),
              curbBox(curb, 0, baseY + tall - 0.06, 0.08, 0.21, 0.09, 0.84, TRIM, 'accent'),
              curbBox(curb, 0, baseY + 0.06, 0.08, 0.21, 0.09, 0.84, TRIM, 'accent'),
              // Double-sided glowing vertical neon signage face.
              curbBox(curb, 0, midY, 0.08, 0.205, height - 0.22, 0.62, color, 'glow'),
            ];
            // Horizontal dark-steel glyph-cell dividers so blades read as vertical multi-character signage.
            for (let cell = 1; cell < tall; cell++) {
              parts.push(curbBox(curb, 0, baseY + cell, 0.08, 0.225, 0.085, 0.68, METAL, 'metal'));
            }
            if (keep(parts, supportsAt(supportPoints), [], true)) placed = true;
          }
          if (placed) break;
        }
      }
    }

    const roofBlock = (id: BlockId): boolean => id === Block.Concrete || id === Block.DarkSteel;
    const roofSites = new Set<number>();
    for (let z = 5; z < WORLD_DEPTH - 5; z++) for (let x = 5; x < RIVER.bridge.firstRiseX - 5; x++) {
      const y = topAt(x, z);
      if (y < 15 || y > WORLD_HEIGHT - 5 || !roofBlock(at(x, y, z)) || protectedColumn(x, z)
        || roofSites.has(x + z * WORLD_WIDTH)) continue;
      let flat = true;
      const slab = new Map<number, BlockId>();
      for (let dz = -2; dz <= 2 && flat; dz++) for (let dx = -2; dx <= 2; dx++) {
        const bx = x + dx, bz = z + dz;
        const height = topAt(bx, bz);
        // Verify two full cells of slab around the unit. A raised parapet can share that slab.
        const block = at(bx, y, bz);
        if (protectedColumn(bx, bz) || height > y + 2 || !roofBlock(block)) {
          flat = false;
          break;
        }
        slab.set(voxelIndex(bx, y, bz), block);
        for (let h = y + 1; h <= height; h++) {
          if (!roofBlock(at(bx, h, bz))) { flat = false; break; }
        }
      }
      if (!flat) continue;
      const h = y + 1, cx = x + 0.5, cz = z + 0.5;
      const parts = [
        box('metal', [cx, h + 0.26, cz + 0.13], [0.87, 0.52, 0.57], 0x919da7),
        box('metal', [cx, h + 0.545, cz + 0.13], [0.92, 0.08, 0.62], TRIM),
        ...[-0.22, 0.22].map((dx) => box('accent', [cx + dx, h + 0.60, cz + 0.13], [0.32, 0.026, 0.38], METAL)),
        ...[0.13, 0.23, 0.33, 0.43].map((dy) => box('accent', [cx, h + dy, cz + 0.424], [0.72, 0.048, 0.048], METAL)),
        box('metal', [cx + 0.23, h + 0.10, cz - 0.32], [0.26, 0.20, 0.27], TRIM),
        segment([cx + 0.23, h + 0.15, cz - 0.32], [cx + 0.23, h + 2.53, cz - 0.32], 0.083, METAL),
        ...[1.3, 1.75, 2.15].map((dy) => box('metal', [cx + 0.17, h + dy, cz - 0.32], [0.56, 0.045, 0.09], TRIM)),
        box('glow', [cx + 0.23, h + 2.57, cz - 0.32], [0.14, 0.14, 0.14], BEACON_RED, true),
      ];
      if (!keep(parts, slab)) continue;
      for (let dz = -6; dz <= 6; dz++) for (let dx = -6; dx <= 6; dx++) roofSites.add(x + dx + (z + dz) * WORLD_WIDTH);
    }

    for (const layer of LAYERS) {
      const parts = layers[layer];
      if (!parts.length) continue;
      const mesh = new InstancedMesh(layer === 'wire' ? this.cylinder : this.cube, this.materials[layer], parts.length);
      mesh.name = layer;
      mesh.receiveShadow = layer !== 'glow';
      mesh.castShadow = layer !== 'glow';
      parts.forEach(({ matrix, color, beacon }, index) => {
        mesh.setMatrixAt(index, matrix);
        mesh.setColorAt(index, this.color.setHex(color));
        if (beacon) this.beacons.push(index);
      });
      mesh.computeBoundingSphere();
      this.batches.set(layer, mesh);
      this.root.add(mesh);
    }
    this.beaconFrame = -1;
    this.update(this.previousElapsed, this.previousTime);
  }

  updateBlock(world: Uint8Array, cell: number): boolean {
    let changed = false;
    for (const placement of this.placementsByCell.get(cell) ?? []) {
      const visible = [...placement.cells].every((i) => world[i] === Block.Air)
        && [...placement.supports].every(([i, block]) => world[i] === block);
      if (visible === placement.visible) continue;
      placement.visible = visible;
      changed = true;
      for (const { layer, index, matrix } of placement.parts) {
        const mesh = this.batches.get(layer)!;
        mesh.setMatrixAt(index!, visible ? matrix : HIDDEN);
        mesh.instanceMatrix.needsUpdate = true;
      }
    }
    return changed;
  }

  update(elapsed: number, timeOfDay: TimeOfDay): void {
    const dt = Math.max(0, elapsed - this.previousElapsed);
    this.previousElapsed = elapsed;
    this.previousTime = timeOfDay;
    this.glowLevel += (GLOW[timeOfDay] - this.glowLevel) * (1 - Math.exp(-4 * dt));
    this.glow.color.setScalar(this.glowLevel);
    const mesh = this.batches.get('glow');
    const frame = Math.floor(elapsed * 30);
    if (!mesh?.instanceColor || !this.beacons.length || this.beaconFrame === frame) return;
    this.beaconFrame = frame;
    for (const index of this.beacons) {
      const pulse = (0.5 + 0.5 * Math.cos(elapsed * 3.4 + index * 0.63)) ** 9;
      mesh.setColorAt(index, this.color.setHex(BEACON_RED).multiplyScalar((0.15 + pulse * 3.2) / this.glowLevel));
    }
    mesh.instanceColor.needsUpdate = true;
  }

  private clearBatches(): void {
    for (const mesh of this.batches.values()) {
      mesh.removeFromParent();
      mesh.dispose();
    }
    this.batches.clear();
    this.placementsByCell.clear();
    this.beacons.length = 0;
  }

  dispose(): void {
    this.clearBatches();
    this.cube.dispose();
    this.cylinder.dispose();
    for (const material of Object.values(this.materials)) material.dispose();
    this.root.removeFromParent();
  }
}
