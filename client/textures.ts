import { CanvasTexture, LinearFilter, LinearMipmapLinearFilter, NoColorSpace, SRGBColorSpace } from 'three';
import { Block, BLOCK_COUNT, BLOCKS } from '../shared/blocks.js';
import type { BlockId } from '../shared/blocks.js';

export type TextureFace = 'top' | 'side' | 'bottom';

export const TILE = 128;
const GUTTER = 16;
const STRIDE = TILE + 2 * GUTTER;
const COLUMNS = 10;
const FACE_INDEX = { top: 0, side: 1, bottom: 2 } as const;
const FACES: readonly TextureFace[] = ['top', 'side', 'bottom'];
const EXTRA_TILES = [
  { block: Block.NeonPink, face: 'side' },
  { block: Block.NeonGold, face: 'side' },
  { block: Block.TactileYellow, face: 'top' },
  { block: Block.DarkSteel, face: 'side' },
  { block: Block.DarkSteel, face: 'top' },
  { block: Block.GlassTower, face: 'side' },
  { block: Block.WarmWindow, face: 'side' },
  { block: Block.CoolWindow, face: 'side' },
  { block: Block.ShojiWall, face: 'side' },
  { block: Block.LanternRed, face: 'side' },
  { block: Block.LanternRed, face: 'top' },
  { block: Block.LanternRed, face: 'bottom' },
  { block: Block.TrackRail, face: 'side' },
  { block: Block.TrackRail, face: 'top' },
  { block: Block.TowerRed, face: 'side' },
  { block: Block.ToriiVermilion, face: 'side' },
] as const;
const METAL_ROOF_TILE = BLOCK_COUNT * FACES.length + EXTRA_TILES.length;
const TILE_COUNT = METAL_ROOF_TILE + 1;
const ALTERNATE_TILE_INDEX = new Map(EXTRA_TILES.map(({ block, face }, index) => [
  block * FACES.length + FACE_INDEX[face], BLOCK_COUNT * FACES.length + index,
]));
const ATLAS_WIDTH = COLUMNS * STRIDE;
const ATLAS_HEIGHT = Math.ceil(TILE_COUNT / COLUMNS) * STRIDE;
const TILE_UVS = Array.from({ length: TILE_COUNT }, (_, index) => {
  const { x, y } = tileOffset(index);
  return {
    u0: (x + 0.5) / ATLAS_WIDTH, u1: (x + TILE - 0.5) / ATLAS_WIDTH,
    v0: 1 - (y + TILE - 0.5) / ATLAS_HEIGHT, v1: 1 - (y + 0.5) / ATLAS_HEIGHT,
  };
});

type Rect = (color: string, x: number, y: number, width?: number, height?: number) => void;
type Stroke = readonly [x0: number, y0: number, x1: number, y1: number];

const GLYPHS = {
  東: [[0, 2, 10, 2], [5, 0, 5, 11], [2, 4, 8, 4], [2, 4, 2, 8], [8, 4, 8, 8],
    [2, 6, 8, 6], [2, 8, 8, 8], [4, 8, 0, 11], [6, 8, 10, 11]],
  京: [[4, 0, 5, 1], [0, 2, 10, 2], [2, 4, 8, 4], [2, 4, 2, 7], [8, 4, 8, 7], [2, 7, 8, 7],
    [5, 7, 5, 11], [5, 11, 4, 11], [3, 9, 0, 11], [7, 9, 10, 11]],
  渋: [[0, 1, 2, 2], [0, 4, 2, 5], [2, 8, 0, 11], [7, 0, 7, 6], [7, 3, 10, 3],
    [4, 3, 4, 6], [3, 6, 10, 6], [4, 8, 5, 9], [9, 8, 8, 9], [6, 9, 4, 11], [8, 10, 10, 11]],
  谷: [[4, 0, 1, 3], [6, 0, 9, 3], [5, 3, 0, 7], [5, 3, 10, 7],
    [2, 7, 8, 7], [2, 7, 2, 11], [8, 7, 8, 11], [2, 11, 8, 11]],
  桜: [[2, 0, 2, 11], [0, 4, 4, 4], [2, 5, 0, 8], [2, 5, 4, 7], [5, 0, 6, 2],
    [7, 0, 7, 2], [10, 0, 9, 2], [7, 3, 5, 8], [5, 6, 10, 6], [9, 6, 8, 9],
    [8, 9, 5, 11], [5, 8, 10, 11]],
  酒: [[0, 0, 2, 1], [0, 4, 2, 5], [2, 8, 0, 11], [4, 1, 10, 1], [4, 4, 10, 4],
    [4, 4, 4, 11], [10, 4, 10, 11], [6, 1, 6, 6], [6, 6, 5, 7], [8, 1, 8, 7],
    [8, 7, 9, 7], [4, 9, 10, 9], [4, 11, 10, 11]],
  電: [[1, 0, 9, 0], [5, 0, 5, 5], [0, 2, 10, 2], [0, 2, 0, 4], [10, 2, 10, 4],
    [2, 3, 3, 3], [7, 3, 8, 3], [2, 5, 3, 5], [7, 5, 8, 5], [2, 6, 8, 6],
    [2, 6, 2, 9], [8, 6, 8, 9], [2, 8, 8, 8], [2, 9, 8, 9], [5, 6, 5, 11], [5, 11, 10, 11]],
  ラ: [[2, 2, 8, 2], [1, 5, 9, 5], [9, 5, 7, 9], [7, 9, 4, 11]],
  ー: [[1, 6, 9, 6]],
  メ: [[8, 2, 6, 7], [6, 7, 2, 11], [2, 4, 8, 9]],
  ン: [[1, 3, 4, 5], [9, 4, 7, 8], [7, 8, 2, 11]],
} as const satisfies Record<string, readonly Stroke[]>;

type Glyph = keyof typeof GLYPHS;

interface NeonSign {
  panel: string;
  halo: string;
  glyphs: readonly Glyph[];
  alternate?: readonly Glyph[];
}

const SIGNS = {
  [Block.NeonPink]: { panel: '#29132d', halo: '#7f265a', glyphs: ['渋', '谷'], alternate: ['桜'] },
  [Block.NeonCyan]: { panel: '#0d2639', halo: '#155c70', glyphs: ['東', '京'] },
  [Block.NeonGold]: { panel: '#332319', halo: '#925823', glyphs: ['ラ', 'ー', 'メ', 'ン'], alternate: ['酒'] },
  [Block.NeonEmerald]: { panel: '#102c29', halo: '#1d7755', glyphs: ['電'] },
} as const satisfies Partial<Record<BlockId, NeonSign>>;

interface BlockPbrMaps {
  map: CanvasTexture;
  normalMap: CanvasTexture;
  roughnessMap: CanvasTexture;
}

let atlas: BlockPbrMaps | undefined;
const swatches = new Map<BlockId, string>();

const ROUGHNESS: Partial<Record<BlockId, number>> = {
  [Block.GlassTower]: 0.10, [Block.Water]: 0.12, [Block.OnsenTeal]: 0.12,
  [Block.TrackRail]: 0.28, [Block.DarkSteel]: 0.34, [Block.RoofTile]: 0.36,
  [Block.TowerRed]: 0.40, [Block.TowerWhite]: 0.40, [Block.Wood]: 0.68,
  [Block.SidewalkTile]: 0.73, [Block.Concrete]: 0.76, [Block.Asphalt]: 0.80,
  [Block.CrosswalkWhite]: 0.79, [Block.TactileYellow]: 0.71, [Block.PlasterWhite]: 0.88,
  [Block.Grass]: 0.88, [Block.SakuraLeaves]: 0.84, [Block.SakuraLight]: 0.82,
  [Block.ZenGravel]: 0.90, [Block.TatamiGold]: 0.82, [Block.BannerCrimson]: 0.85,
};

function tileOffset(index: number): { x: number; y: number } {
  return { x: (index % COLUMNS) * STRIDE + GUTTER, y: Math.floor(index / COLUMNS) * STRIDE + GUTTER };
}

function tileIndex(block: BlockId, face: TextureFace, alternate: boolean): number {
  const index = block * FACES.length + FACE_INDEX[face];
  return alternate ? ALTERNATE_TILE_INDEX.get(index) ?? index : index;
}

function canvas2d(width: number, height: number): { canvas: HTMLCanvasElement; context: CanvasRenderingContext2D } {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas 2D is unavailable');
  context.imageSmoothingEnabled = true;
  return { canvas, context };
}

function paintNeon(context: CanvasRenderingContext2D, block: keyof typeof SIGNS, face: TextureFace, alternate: boolean): void {
  const { panel, halo, glyphs, alternate: alternateGlyphs }: NeonSign = SIGNS[block];
  const color = BLOCKS[block].swatchColor;
  const metal = context.createLinearGradient(0, 0, 0, TILE);
  metal.addColorStop(0, '#465065');
  metal.addColorStop(0.2, '#242c3a');
  metal.addColorStop(1, '#111620');
  context.fillStyle = metal;
  context.fillRect(0, 0, TILE, TILE);

  context.save();
  context.scale(TILE / 32, TILE / 32);
  context.beginPath();
  context.roundRect(1.5, 1.5, 29, 29, 1.4);
  context.fillStyle = panel;
  context.fill();
  context.lineWidth = 0.55;
  context.strokeStyle = '#526077';
  context.stroke();
  context.lineCap = 'round';
  context.lineJoin = 'round';

  context.beginPath();
  if (face === 'side') {
    context.moveTo(5, 3.5);
    context.lineTo(27, 3.5);
    context.moveTo(5, 28.5);
    context.lineTo(27, 28.5);
    const letters = alternate && alternateGlyphs ? alternateGlyphs : glyphs;
    const positions = letters.length === 4 ? [[4.8, 4.5], [17, 4.5], [4.8, 16.5], [17, 16.5]]
      : letters.length === 2 ? [[4.5, 10], [17, 10]] : [[7, 6]];
    const size = letters.length === 1 ? 1.75 : 1;
    letters.forEach((glyph, index) => {
      const [dx, dy] = positions[index];
      for (const [x0, y0, x1, y1] of GLYPHS[glyph]) {
        context.moveTo(dx + x0 * size, dy + y0 * size);
        context.lineTo(dx + x1 * size, dy + y1 * size);
      }
    });
  } else {
    context.moveTo(11, 16);
    context.lineTo(21, 16);
  }
  context.shadowColor = color;
  context.shadowBlur = 10;
  context.strokeStyle = halo;
  context.lineWidth = 2.4;
  context.stroke();
  context.strokeStyle = color;
  context.lineWidth = 1.35;
  context.stroke();
  context.shadowBlur = 0;
  context.strokeStyle = '#fff6e9';
  context.lineWidth = 0.42;
  context.stroke();
  context.restore();
}

function smoothstep(value: number): number {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

function paint(
  context: CanvasRenderingContext2D, height: Float32Array, block: BlockId, face: TextureFace, alternate: boolean,
): void {
  if (block === Block.Air) return;
  const rect = (color: string, x: number, y: number, width: number, depth: number): void => {
    context.fillStyle = color;
    context.fillRect(x, y, width, depth);
  };
  const ramp = (x: number, y: number, w: number, h: number, colors: readonly string[], horizontal = false): void => {
    const gradient = context.createLinearGradient(x, y, x + (horizontal ? w : 0), y + (horizontal ? 0 : h));
    colors.forEach((color, index) => gradient.addColorStop(index / (colors.length - 1), color));
    context.fillStyle = gradient;
    context.fillRect(x, y, w, h);
  };
  const level = (x: number, y: number, w: number, h: number, value: number): void => {
    for (let row = y; row < Math.min(TILE, y + h); row++) {
      height.fill(value, row * TILE + x, row * TILE + Math.min(TILE, x + w));
    }
  };
  const seam = (x: number, y: number, w: number, h: number, shadow: string, light: string): void => {
    rect(shadow, x, y, w, h);
    if (w > h) rect(light, x, y + h, w, 1);
    else rect(light, x + w, y, 1, h);
    level(x, y, w, h, 0.47);
  };
  const fastener = (x: number, y: number, radius: number, shadow: string, light: string, raised = false): void => {
    const gradient = context.createLinearGradient(x, y - radius, x, y + radius);
    gradient.addColorStop(0, raised ? light : shadow);
    gradient.addColorStop(1, raised ? shadow : light);
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.fillStyle = gradient;
    context.fill();
    for (let dy = -radius; dy <= radius; dy++) {
      for (let dx = -radius; dx <= radius; dx++) {
        const relief = smoothstep(1 - Math.hypot(dx, dy) / radius);
        height[(y + dy) * TILE + x + dx] += (raised ? 0.15 : -0.18) * relief;
      }
    }
  };
  let seed = (block + 1) * 75283 + FACE_INDEX[face] * 893;
  const random = (): number => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 0x100000000;
  };
  const grain = (count: number, elongated = false): void => {
    for (let i = 0; i < count; i++) {
      const x = random() * TILE;
      const y = random() * TILE;
      const light = i % 2 === 0;
      rect(light ? 'rgba(255,255,245,0.075)' : 'rgba(15,17,25,0.085)', x, y,
        elongated ? 4 + random() * 33 : 0.6 + random() * 1.5, elongated ? 0.55 : 0.7 + random());
    }
  };
  const base = BLOCKS[block].swatchColor;
  rect(base, 0, 0, TILE, TILE);

  switch (block) {
    case Block.Asphalt:
    case Block.CrosswalkWhite:
      ramp(0, 0, TILE, TILE, block === Block.Asphalt
        ? ['#383c49', '#3b3e4b', '#373b47'] : ['#eeeae0', '#e5e1d9', '#ddd9d0']);
      grain(block === Block.Asphalt ? 2200 : 550);
      if (face === 'side') seam(0, 125, TILE, 2, '#30333f', '#545762');
      return;
    case Block.SidewalkTile:
      if (face !== 'top') {
        ramp(0, 0, TILE, TILE, ['#9394a0', '#777985', '#626574']);
        seam(0, 11, TILE, 2, '#666977', '#8e909b');
        return;
      }
      for (let y = 0; y < TILE; y += 32) {
        for (let x = 0; x < TILE; x += 32) {
          const light = Math.round(125 + random() * 9);
          rect('rgb(' + light + ',' + (light + 1) + ',' + (light + 11) + ')', x, y, 32, 32);
        }
      }
      for (let i = 0; i < TILE; i += 32) {
        seam(i, 0, 2, TILE, '#656775', '#9698a5');
        seam(0, i, TILE, 2, '#656775', '#9698a5');
      }
      grain(450);
      return;
    case Block.Concrete:
      ramp(0, 0, TILE, 63, ['#858f9e', '#7c8696', '#7d8794']);
      ramp(0, 63, TILE, 65, ['#828c9c', '#7a8594', '#7b8492']);
      ramp(0, 0, TILE, TILE, ['rgba(42,54,72,0.06)', 'rgba(236,229,218,0.12)', 'rgba(42,54,72,0.09)'], true);
      seam(0, 0, TILE, 3, '#4c5766', '#a8b0ba');
      seam(0, 63, TILE, 2, '#576475', '#a1aab5');
      seam(62, 2, 2, 61, '#5a6677', '#9ea7b2');
      seam(0, 65, 2, 63, '#576475', '#9ea7b2');
      grain(520);
      if (face === 'side') {
        for (const y of [14, 76]) for (const x of [14, 49, 80, 115]) fastener(x, y, 3, '#4f5966', '#acb4be');
      }
      return;
    case Block.PlasterWhite:
      ramp(0, 0, TILE, TILE, ['#f4ecdc', '#ebe2d0', '#e3d9c6']);
      ramp(0, 0, TILE, TILE, ['rgba(255,252,244,0.12)', 'rgba(255,255,255,0)', 'rgba(92,72,48,0.08)'], true);
      grain(420);
      for (let i = 0; i < 42; i++) {
        const tx = random() * TILE;
        const ty = random() * TILE;
        const tw = 12 + random() * 26;
        const th = 4 + random() * 8;
        rect(i % 2 === 0 ? 'rgba(255,252,246,0.06)' : 'rgba(128,110,88,0.055)', tx, ty, tw, th);
        const delta = i % 2 === 0 ? 0.035 : -0.03;
        const x0 = Math.max(0, Math.floor(tx)), x1 = Math.min(TILE, Math.ceil(tx + tw));
        const y0 = Math.max(0, Math.floor(ty)), y1 = Math.min(TILE, Math.ceil(ty + th));
        for (let py = y0; py < y1; py++) for (let px = x0; px < x1; px++) height[py * TILE + px] += delta;
      }
      if (face === 'side') {
        // Subtle traditional timber lintel cap & warm koshita dado rail on Shikkui walls.
        seam(0, 0, TILE, 3, '#7b634e', '#f8f2e4');
        ramp(0, 110, TILE, 18, ['#835e45', '#6e4e3a', '#4d372b']);
        for (let px = 0; px < TILE; px += 16) seam(px, 110, 2, 18, '#3f2c22', '#9b7456');
        seam(0, 108, TILE, 3, '#523b2e', '#b99371');
        level(0, 110, TILE, 18, 0.72);
      }
      return;
    case Block.DarkSteel:
    case Block.TrackRail:
    case Block.TowerRed:
    case Block.TowerWhite:
    case Block.ToriiVermilion: {
      if (alternate && (block === Block.TowerRed || block === Block.ToriiVermilion)) {
        rect('#ae8d7e', 0, 0, TILE, TILE);
        height.fill(0.45);
        for (let y = 0; y < TILE; y += 16) {
          for (let dx = y % 32 ? -16 : 0; dx < TILE; dx += 32) {
            const x = Math.max(0, dx + 1);
            const w = Math.min(TILE, dx + 31) - x;
            ramp(x, y + 2, w, 13, ['#b8725a', random() < 0.5 ? '#a65444' : '#ad614b', '#854b3d']);
            level(x, y + 2, w, 13, 0.66);
          }
        }
        return;
      }
      const rail = block === Block.TrackRail;
      const light = block === Block.TowerRed ? '#f27e71' : block === Block.TowerWhite ? '#f9f3eb'
        : block === Block.ToriiVermilion ? '#eb764e' : rail ? '#ced7df' : '#4e5d70';
      const shadow = block === Block.TowerRed ? '#983835' : block === Block.TowerWhite ? '#a4a8b3'
        : block === Block.ToriiVermilion ? '#7e302c' : rail ? '#526579' : '#1d2633';
      ramp(0, 0, TILE, TILE, [shadow, light, base, shadow]);
      grain(370, true);
      if (rail && !alternate) {
        ramp(0, 34, TILE, 61, [shadow, light, '#a6b6c4', shadow]);
        level(0, 34, TILE, 61, 0.70);
      }
      if (!rail || !alternate) {
        seam(0, 5, TILE, 2, shadow, light);
        seam(0, 121, TILE, 2, shadow, light);
      }
      if (!alternate && !rail) {
        seam(5, 7, 2, 114, shadow, light);
        seam(121, 7, 2, 114, shadow, light);
      }
      if (face !== 'bottom' && !alternate) {
        for (const x of [13, 115]) for (const y of [14, 113]) fastener(x, y, 3, shadow, light, true);
      }
      return;
    }
    case Block.RoofTile: {
      if (face === 'side') {
        // Eave fascia maps full [0..1] height onto a thin ~0.18m rim, so bold medallions read crisply.
        ramp(0, 0, TILE, TILE, ['#262c3d', '#191d2a', '#11141e']);
        rect('#0c0e16', 0, 102, TILE, 26);
        height.fill(0.42);
        for (let x = 16; x < TILE; x += 32) {
          const cy = 58, rx = 12, ry = 40;
          const rim = context.createLinearGradient(x, cy - ry, x, cy + ry);
          rim.addColorStop(0, '#6a7490');
          rim.addColorStop(0.45, '#3b435a');
          rim.addColorStop(1, '#1a1f2d');
          context.fillStyle = rim;
          context.beginPath();
          context.ellipse(x, cy, rx, ry, 0, 0, Math.PI * 2);
          context.fill();
          // Inner Nokimarugawara ceramic medallion face.
          context.fillStyle = '#252b3c';
          context.beginPath();
          context.ellipse(x, cy + 2, rx - 3, ry - 9, 0, 0, Math.PI * 2);
          context.fill();
          context.fillStyle = 'rgba(182,196,226,0.34)';
          context.beginPath();
          context.ellipse(x, cy - 2, rx - 7, ry - 20, 0, 0, Math.PI * 2);
          context.fill();
          for (let dy = -ry; dy <= ry; dy++) for (let dx = -rx; dx <= rx; dx++) {
            const radius = Math.hypot(dx / rx, dy / ry);
            if (radius < 1) height[(cy + dy) * TILE + x + dx] += 0.34 * smoothstep(1 - radius);
          }
        }
        return;
      }
      const width = 32;
      for (let row = 0; row < TILE; row += 32) {
        for (let x = 0; x < TILE; x += width) {
          // Deep Ibushi-gin glazed clay Kawara wave with rich slate troughs and ceramic highlights.
          ramp(x, row, width, 32, ['#111520', '#23293a', '#4a546e', '#2d3448', '#111520'], true);
          rect('rgba(196,210,238,0.16)', x + 13, row + 3, 5, 25);
        }
        // Overlapping tile course cast shadow and bright ceramic lip highlight.
        rect('rgba(5,7,14,0.74)', 0, row, TILE, 4);
        rect('rgba(176,192,224,0.30)', 0, row + 28, TILE, 2);
        rect('rgba(12,15,24,0.42)', 0, row + 30, TILE, 2);
        for (let y = row; y < row + 32; y++) {
          const localY = y - row;
          const overlap = localY < 4 ? -0.18 * (1 - localY / 4) : localY > 27 ? 0.14 * ((localY - 27) / 4) : 0;
          const slopeRamp = (localY / 31) * 0.08;
          for (let x = 0; x < TILE; x++) {
            const wave = Math.sin(Math.PI * (x % width) / (width - 1));
            height[y * TILE + x] = 0.32 + 0.42 * wave * wave + overlap + slopeRamp;
          }
        }
      }
      grain(220);
      if (face === 'bottom') rect('rgba(10,12,19,0.35)', 0, 0, TILE, TILE);
      return;
    }
    case Block.Wood:
      for (let y = 0; y < TILE; y += 32) {
        const warm = y % 64 === 0;
        ramp(0, y, TILE, 32, warm ? ['#985f41', '#b47852', '#7e4c36'] : ['#a26949', '#be845b', '#87533b']);
        if (face === 'side') {
          seam(0, y, TILE, 3, '#4c3024', '#d4a377');
          level(0, y + 3, TILE, 29, warm ? 0.63 : 0.60);
        }
      }
      if (face === 'side') {
        for (let row = 0; row < 4; row++) {
          const joinX = (row * 53 + 22) % (TILE - 16) + 8;
          seam(joinX, row * 32 + 3, 2, 29, '#573829', '#c6936a');
        }
      }
      grain(420, true);
      context.strokeStyle = 'rgba(62,33,19,0.24)';
      context.lineWidth = 0.85;
      for (let i = 0; i < 42; i++) {
        const y = random() * TILE;
        context.beginPath();
        context.moveTo(0, y);
        context.bezierCurveTo(33, y - 2.5, 72, y + 3.2, TILE, y + random() * 4 - 2);
        context.stroke();
      }
      return;
    case Block.GlassTower:
    case Block.WarmWindow:
    case Block.CoolWindow:
    case Block.ShojiWall: {
      const glass = block === Block.GlassTower;
      const shoji = block === Block.ShojiWall;
      const cool = block === Block.CoolWindow;
      const frame = glass ? '#344e66' : shoji ? '#80543e' : '#3b2c35';
      const colors = glass ? ['#b1d5e1', '#669bb4', '#345575']
        : cool ? ['#c7f6ff', '#8ad1e9', '#4c789a']
          : ['#fff0c1', '#eabd82', '#a3694c'];
      rect(frame, 0, 0, TILE, TILE);
      height.fill(alternate ? 0.54 : 0.68);
      const inset = alternate ? 0 : 6;
      ramp(inset, inset, TILE - 2 * inset, TILE - 2 * inset, colors);
      level(inset, inset, TILE - 2 * inset, TILE - 2 * inset, 0.50);
      if (shoji) {
        for (const y of [30, 63, 96]) seam(inset, y, TILE - 2 * inset, 3, frame, '#d9a676');
        for (const x of alternate ? [63] : [43, 84]) seam(x, inset, 3, TILE - 2 * inset, frame, '#d9a676');
      } else {
        for (let y = 16; y < 56; y += 4) rect('rgba(28,30,45,0.12)', inset, y, TILE - 2 * inset, 1);
        ramp(inset, 87, TILE - 2 * inset, 30, ['rgba(22,25,43,0)', 'rgba(22,25,43,0.25)']);
        if (!alternate) {
          seam(62, inset, 3, TILE - 2 * inset, frame, '#77868d');
          seam(inset, 64, TILE - 2 * inset, 3, frame, '#77868d');
        }
        if (glass) {
          context.beginPath();
          context.moveTo(inset, 67);
          context.lineTo(TILE - inset, 21);
          context.strokeStyle = 'rgba(226,245,250,0.26)';
          context.lineWidth = 1.5;
          context.stroke();
        }
      }
      return;
    }
    case Block.NeonPink:
    case Block.NeonCyan:
    case Block.NeonGold:
    case Block.NeonEmerald:
      paintNeon(context, block, face, alternate);
      return;
    case Block.TactileYellow:
      ramp(0, 0, TILE, TILE, ['#f3c44e', '#e3ae36', '#dfac36']);
      if (face === 'top') {
        for (const y of [16, 40, 64, 88, 112]) {
          if (alternate) {
            ramp(8, y - 4, 112, 9, ['#fff0a5', '#f6cb4c', '#b6842d']);
            level(8, y - 4, 112, 9, 0.77);
          } else {
            for (const x of [16, 40, 64, 88, 112]) fastener(x, y, 6, '#b98024', '#fff0a5', true);
          }
        }
      } else seam(0, 103, TILE, 4, '#aa792c', '#f3c353');
      return;
    case Block.Water:
    case Block.OnsenTeal: {
      const onsen = block === Block.OnsenTeal;
      ramp(0, 0, TILE, TILE, onsen ? ['#9dd7ca', '#76bfb3', '#5ea89e'] : ['#3d7697', '#32688a', '#295677']);
      for (let y = 0; y < TILE; y++) {
        for (let x = 0; x < TILE; x++) {
          const swell = Math.sin(x * 0.11 + y * 0.27) + Math.sin(x * 0.17 - y * 0.15);
          height[y * TILE + x] = 0.55 + swell * 0.022;
        }
      }
      context.lineCap = 'round';
      context.strokeStyle = onsen ? 'rgba(214,249,228,0.27)' : 'rgba(181,226,240,0.22)';
      for (let i = 0; i < 19; i++) {
        const x = random() * TILE;
        const y = random() * TILE;
        const length = 8 + random() * 24;
        context.lineWidth = 0.7 + random() * 0.8;
        context.beginPath();
        context.moveTo(x, y);
        context.bezierCurveTo(x + length * 0.33, y - 3, x + length * 0.67, y + 3, x + length, y);
        context.stroke();
      }
      return;
    }
    case Block.Grass: {
      const foliageColors = ['#295742', '#356d4f', '#46845d', '#5d9a6c', '#74ad77'];
      const leafDab = (cx: number, cy: number, rx: number, ry: number, angle: number, color: string, bump: number): void => {
        context.save();
        context.translate(cx, cy);
        context.rotate(angle);
        context.fillStyle = color;
        context.beginPath();
        context.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        context.fill();
        context.restore();
        const r = Math.ceil(Math.max(rx, ry));
        const x0 = Math.max(0, Math.floor(cx - r)), x1 = Math.min(TILE - 1, Math.ceil(cx + r));
        const y0 = Math.max(0, Math.floor(cy - r)), y1 = Math.min(TILE - 1, Math.ceil(cy + r));
        for (let py = y0; py <= y1; py++) for (let px = x0; px <= x1; px++) {
          const d = Math.hypot((px - cx) / Math.max(1, rx), (py - cy) / Math.max(1, ry));
          if (d < 1) height[py * TILE + px] += bump * smoothstep(1 - d);
        }
      };
      if (face === 'bottom') {
        ramp(0, 0, TILE, TILE, ['#534337', '#46382e', '#3a2e26']);
        grain(900);
        return;
      }
      if (face === 'side') {
        ramp(0, 0, TILE, TILE, ['#4c3d32', '#3f332a', '#352a23']);
        height.fill(0.46);
        grain(850);
        // Lush cascading moss & turf overhang at the top edge of planters and banks.
        for (let i = 0; i < 190; i++) {
          const x = random() * TILE;
          const depth = 24 + 18 * Math.sin(x * 0.14) + random() * 24;
          const y = random() * depth;
          const color = foliageColors[Math.floor(random() * foliageColors.length)];
          leafDab(x, y, 4 + random() * 6, 3 + random() * 5, random() * Math.PI, color, 0.14);
        }
        return;
      }
      ramp(0, 0, TILE, TILE, ['#2f6248', '#3c7755', '#346a4c']);
      height.fill(0.46);
      for (let i = 0; i < 360; i++) {
        const x = random() * TILE;
        const y = random() * TILE;
        const idx = Math.floor(random() * foliageColors.length);
        leafDab(x, y, 3.2 + random() * 6.5, 2.4 + random() * 4.2, random() * Math.PI, foliageColors[idx], idx >= 3 ? 0.16 : 0.08);
      }
      return;
    }
    case Block.SakuraLeaves:
    case Block.SakuraLight: {
      const pale = block === Block.SakuraLight;
      ramp(0, 0, TILE, TILE, pale ? ['#c684a7', '#d89ab9', '#be7c9e'] : ['#933d6b', '#ad4f7f', '#893662']);
      height.fill(0.38);
      // Deep foliage crevices and subtle dark cherry twigs.
      context.strokeStyle = pale ? 'rgba(112,60,86,0.34)' : 'rgba(72,26,52,0.42)';
      context.lineWidth = 1.6;
      for (let i = 0; i < 14; i++) {
        const x = random() * TILE, y = random() * TILE;
        context.beginPath();
        context.moveTo(x, y);
        context.lineTo(x + (random() - 0.5) * 28, y + (random() - 0.5) * 28);
        context.stroke();
      }
      const clusters = pale
        ? ['#dca0be', '#ebb4cf', '#f7cde0', '#ffddeb', '#fff1f7']
        : ['#b85889', '#d270a1', '#e88eb8', '#f5b0ce', '#ffd5e6'];
      for (let i = 0; i < 210; i++) {
        const cx = random() * TILE;
        const cy = random() * TILE;
        const tier = Math.floor(random() * clusters.length);
        const radius = 3.5 + random() * 7.2;
        context.fillStyle = clusters[tier];
        for (let p = 0; p < 5; p++) {
          const a = p * (Math.PI * 2 / 5) + i * 0.7;
          context.beginPath();
          context.arc(cx + Math.cos(a) * radius * 0.45, cy + Math.sin(a) * radius * 0.45, radius * 0.56, 0, Math.PI * 2);
          context.fill();
        }
        if (tier >= 3) {
          context.fillStyle = pale ? '#fff9fb' : '#ffe8f1';
          context.beginPath();
          context.arc(cx, cy, radius * 0.24, 0, Math.PI * 2);
          context.fill();
        }
        const r = Math.ceil(radius);
        const x0 = Math.max(0, Math.floor(cx - r)), x1 = Math.min(TILE - 1, Math.ceil(cx + r));
        const y0 = Math.max(0, Math.floor(cy - r)), y1 = Math.min(TILE - 1, Math.ceil(cy + r));
        const bump = 0.08 + tier * 0.055;
        for (let py = y0; py <= y1; py++) for (let px = x0; px <= x1; px++) {
          const d = Math.hypot(px - cx, py - cy) / radius;
          if (d < 1) height[py * TILE + px] = Math.min(0.95, height[py * TILE + px] + bump * smoothstep(1 - d));
        }
      }
      if (face === 'bottom') rect(pale ? 'rgba(104,52,82,0.22)' : 'rgba(68,20,46,0.28)', 0, 0, TILE, TILE);
      return;
    }
    case Block.ZenGravel:
      ramp(0, 0, TILE, TILE, ['#dfd7c6', '#d6cebd', '#cec5b4']);
      height.fill(0.5);
      if (face === 'top') {
        for (let y = 0; y < TILE; y++) {
          for (let x = 0; x < TILE; x++) {
            const groove = Math.sin((y + 6 * Math.sin(x * Math.PI / 64)) * Math.PI / 8);
            height[y * TILE + x] = 0.5 + 0.24 * groove;
            const shade = groove > 0 ? `rgba(255,250,238,${(groove * 0.22).toFixed(3)})`
              : `rgba(88,80,68,${(-groove * 0.24).toFixed(3)})`;
            if ((x & 1) === 0) rect(shade, x, y, 2, 1);
          }
        }
      }
      grain(1400);
      return;
    case Block.TatamiGold:
      ramp(0, 0, TILE, TILE, ['#cfb278', '#c5a569', '#bc9b5f']);
      height.fill(0.52);
      for (let y = 0; y < TILE; y += 3) {
        rect(y % 6 === 0 ? 'rgba(130,98,52,0.28)' : 'rgba(245,228,180,0.22)', 0, y, TILE, 1);
        for (let x = 0; x < TILE; x++) height[y * TILE + x] += y % 6 === 0 ? -0.06 : 0.06;
      }
      for (const x of [0, TILE - 11]) {
        ramp(x, 0, 11, TILE, ['#2b3b34', '#3d5148', '#25332d'], true);
        level(x, 0, 11, TILE, 0.58);
        for (let y = 4; y < TILE; y += 10) rect('#9f9968', x + 4, y, 3, 4);
      }
      return;
    case Block.BannerCrimson: {
      ramp(0, 0, TILE, TILE, ['#9e2d3f', '#b4374a', '#8c2437'], true);
      height.fill(0.5);
      // Woven noren drape folds and vertical split panels.
      for (let y = 0; y < TILE; y++) {
        for (let x = 0; x < TILE; x++) {
          const fold = Math.sin(x * Math.PI / 21) * 0.14;
          height[y * TILE + x] = 0.5 + fold;
        }
      }
      for (const sx of [42, 85]) seam(sx, 22, 3, TILE - 22, '#3b1019', '#c95062');
      ramp(0, 0, TILE, 10, ['#f3cf84', '#d8a656', '#9d6d33']);
      rect('#c69254', 0, 108, TILE, 4);
      // Crisp centered golden-ivory Kamon crest.
      context.strokeStyle = '#f8d98e';
      context.lineWidth = 4.5;
      context.beginPath();
      context.arc(64, 60, 22, 0, Math.PI * 2);
      context.stroke();
      context.fillStyle = '#f8d98e';
      for (let k = 0; k < 3; k++) {
        const a = k * (Math.PI * 2 / 3) - Math.PI / 2;
        context.beginPath();
        context.arc(64 + Math.cos(a) * 9, 60 + Math.sin(a) * 9, 6.5, 0, Math.PI * 2);
        context.fill();
      }
      for (let x = 12; x < TILE; x += 20) rect('#d5a45f', x, 114, 4, 14);
      grain(360);
      return;
    }
    default:
      paintDecorativeTile(context, block, face, alternate);
  }
}

function paintDecorativeTile(context: CanvasRenderingContext2D, block: BlockId, face: TextureFace, alternate: boolean): void {
  context.save();
  context.scale(TILE / 32, TILE / 32);
  const size = 32;
  const rect: Rect = (color, x, y, width = 1, height = 1) => {
    context.fillStyle = color;
    context.fillRect(x, y, width, height);
  };
  let seed = (block + 1) * 75283 + FACE_INDEX[face] * 893;
  const random = (max: number): number => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return (seed >>> 12) % max;
  };
  const grain = (colors: readonly string[], count: number): void => {
    for (let i = 0; i < count; i++) rect(colors[random(colors.length)], random(size), random(size), 1 + random(2));
  };
  switch (block) {

    case Block.LanternRed:
      if (alternate) {
        rect(face === 'side' ? '#f66c4a' : '#d7533d', 0, 0, size, size);
        rect('#ff945d', 5, 0, 22, size);
        rect('#ffaf70', 10, 0, 12, size);
        if (face === 'side') {
          for (let y = 2; y < size; y += 5) rect('#e07551', 0, y, size);
        }
        break;
      }
      rect('#261c2b', 0, 0, size, size);
      if (face !== 'side') {
        rect('#784040', 5, 5, 22, 22);
        rect('#dd6435', 8, 8, 16, 16);
        rect('#552c35', 11, 11, 10, 10);
        rect('#ffdd83', 14, 14, 4, 4);
        break;
      }
      for (let y = 4; y < 28; y++) {
        const edge = 4 + Math.floor(Math.abs(y - 15.5) ** 2 / 33);
        const width = size - edge * 2;
        rect(y % 3 === 0 ? '#ba382e' : '#f35331', edge, y, width);
        rect(y % 3 === 0 ? '#e66237' : '#ff9250', edge + 3, y, width - 6);
        rect(y % 3 === 0 ? '#f9a755' : '#ffe3a0', 13, y, 6);
      }
      rect('#b5834b', 10, 1, 12, 3);
      rect('#593644', 9, 28, 14, 2);
      rect('#c29658', 12, 30, 8, 2);
      break;
    case Block.Grass:
      if (face !== 'top') rect('#655443', 0, face === 'bottom' ? 0 : 8, size, size);
      grain(face === 'bottom' ? ['#685443', '#75604b', '#564a41']
        : ['#3a715b', '#559674', '#6fa076', '#427662'], 244);
      break;
    case Block.SakuraLeaves:
    case Block.SakuraLight: {
      const pale = block === Block.SakuraLight;
      rect(pale ? '#db9dbb' : '#bb5a89', 0, 0, size, size);
      const petals = pale ? ['#f8d8e5', '#ffdcea', '#ecb0ca', '#e5a1c0', '#e9b9ce']
        : ['#eb8db2', '#f1a6c4', '#d877a5', '#c26594', '#a65081'];
      for (let i = 0; i < 124; i++) {
        const x = random(size);
        const y = random(size);
        const color = petals[random(petals.length)];
        rect(color, x, y - 1, 2, 4);
        rect(color, x - 1, y, 4, 2);
        if (i % 3 === 0) rect(pale ? '#ef9ca8' : '#fbbed2', x, y);
      }
      if (face === 'bottom') grain(pale ? ['#bf83a4', '#d492b0'] : ['#a65382', '#b65a8b'], 45);
      break;
    }
    case Block.SignalGreen:
      rect('#203638', 0, 0, size, size);
      rect('#315a4f', 3, 4, 26, 24);
      for (let y = 6; y < 26; y++) {
        const inset = 6 + Math.floor((y - 15.5) ** 2 / 19);
        rect('#69e89e', inset, y, size - inset * 2);
        if (y % 3 === 0) rect('#bcffc3', inset + 2, y, size - inset * 2 - 4);
      }
      break;
    case Block.BambooGreen:
      if (face !== 'side') {
        for (const [color, inset] of [['#41633d', 2], ['#9db46a', 5], ['#c9cd8f', 8], ['#556e44', 12]] as const) {
          rect(color, inset, inset, size - inset * 2, size - inset * 2);
        }
        break;
      }
      for (const x of [0, 11, 23]) {
        rect('#38543b', x, 0, 1, size);
        rect('#6e9b52', x + 1, 0, 9, size);
        rect('#97b567', x + 3, 0, 2, size);
        rect('#b7c982', x + 3, 0, 1, size);
        rect('#536e43', x + 8, 0, 2, size);
        for (const y of [5 + x % 4, 21 + x % 3]) {
          rect('#405e40', x + 1, y + 2, 9, 2);
          rect('#b6c177', x + 1, y, 9, 2);
        }
      }
      grain(['#a1b56a', '#678951'], 23);
      break;
    case Block.TatamiGold:
      for (let y = 0; y < size; y++) {
        rect(y % 3 === 0 ? '#b29057' : '#d4b77d', 0, y, size);
        for (let x = y % 2; x < size; x += 4) rect('#e0c791', x, y, 2);
      }
      for (const x of [0, 29]) {
        rect('#435149', x, 0, 3, size);
        for (let y = 1; y < size; y += 4) rect('#a6a274', x + 1, y, 1, 2);
      }
      break;
    case Block.ZenGravel:
      grain(['#e6decd', '#cfc7b6', '#bcb6aa', '#f5ecdb'], 105);
      if (face === 'top') for (let y = 1; y < size - 1; y += 4) {
        for (let x = 0; x < size; x++) {
          const wave = Math.round(2 * Math.sin((x + y) * Math.PI / 16));
          rect('#bdb6a7', x, y + wave);
          rect('#f0e9d8', x, y + wave + 1);
        }
      }
      break;
    case Block.BannerCrimson:
      for (const [x, color] of [[0, '#702839'], [4, '#b73c4d'], [11, '#a33347'], [22, '#be4353'], [29, '#76243a']] as const) {
        rect(color, x, 0, 3, size);
      }
      rect('#f4d088', 0, 2, size, 2);
      rect('#c29157', 0, 27, size);
      for (let y = 9; y <= 22; y++) for (let x = 9; x <= 22; x++) {
        const dx = x - 15.5;
        const dy = y - 15.5;
        const radius = Math.hypot(dx, dy);
        if ((radius > 5.4 && radius < 7.1) || (radius < 4.5 && Math.cos(Math.atan2(dy, dx) * 3 + radius) > 0.2)) {
          rect('#f5cf79', x, y);
        }
      }
      for (const x of [3, 8, 13, 18, 23, 28]) rect('#d3a25d', x, 29, 1, 3);
      break;
  }
  context.restore();
}

function paintMetalRoof(context: CanvasRenderingContext2D, height: Float32Array): void {
  context.fillStyle = '#303b48';
  context.fillRect(0, 0, TILE, TILE);
  for (const x of [16, 48, 80, 112]) {
    context.fillStyle = '#222a35';
    context.fillRect(x - 2, 0, 5, TILE);
    context.fillStyle = '#4e5a68';
    context.fillRect(x - 1, 0, 2, TILE);
    for (let y = 0; y < TILE; y++) {
      const seam = y * TILE + x;
      height[seam - 2] = 0.48;
      height[seam - 1] = 0.74;
      height[seam] = 0.85;
      height[seam + 1] = 0.65;
    }
  }
}

function chamferTile(height: Float32Array): void {
  const edgeWidth = 4;
  for (let y = 0; y < TILE; y++) {
    for (let x = 0; x < TILE; x++) {
      const distance = Math.min(x, y, TILE - 1 - x, TILE - 1 - y);
      if (distance < edgeWidth) height[y * TILE + x] -= 0.19 * (1 - smoothstep(distance / edgeWidth));
    }
  }
}

function writeNormals(height: Float32Array, pixels: Uint8ClampedArray): void {
  for (let y = 0; y < TILE; y++) {
    const above = Math.max(0, y - 1) * TILE;
    const row = y * TILE;
    const below = Math.min(TILE - 1, y + 1) * TILE;
    for (let x = 0; x < TILE; x++) {
      const left = Math.max(0, x - 1);
      const right = Math.min(TILE - 1, x + 1);
      const tl = height[above + left], tr = height[above + right];
      const bl = height[below + left], br = height[below + right];
      const dx = (tr + 2 * height[row + right] + br - tl - 2 * height[row + left] - bl) * 0.48;
      // Canvas rows face down, so their height gradient contributes positively to tangent-space Y.
      const dy = (bl + 2 * height[below + x] + br - tl - 2 * height[above + x] - tr) * 0.48;
      const scale = 127.5 / Math.hypot(dx, dy, 1);
      const index = 4 * (row + x);
      pixels[index] = 127.5 - dx * scale;
      pixels[index + 1] = 127.5 + dy * scale;
      pixels[index + 2] = 127.5 + scale;
      pixels[index + 3] = 255;
    }
  }
}

function blitTile(context: CanvasRenderingContext2D, tile: HTMLCanvasElement, x: number, y: number): void {
  context.drawImage(tile, x, y);
  // Extend the four edge texels and corners without blending them with the neighboring tile.
  context.imageSmoothingEnabled = false;
  for (const [source, delta] of [[0, -GUTTER], [TILE - 1, TILE]]) {
    context.drawImage(tile, source, 0, 1, TILE, x + delta, y, GUTTER, TILE);
    context.drawImage(tile, 0, source, TILE, 1, x, y + delta, TILE, GUTTER);
    for (const [otherSource, otherDelta] of [[0, -GUTTER], [TILE - 1, TILE]]) {
      context.drawImage(tile, source, otherSource, 1, 1, x + delta, y + otherDelta, GUTTER, GUTTER);
    }
  }
  context.imageSmoothingEnabled = true;
}

function atlasTexture(canvas: HTMLCanvasElement, colorSpace: string): CanvasTexture {
  const texture = new CanvasTexture(canvas);
  texture.magFilter = LinearFilter;
  texture.minFilter = LinearMipmapLinearFilter;
  texture.colorSpace = colorSpace;
  texture.generateMipmaps = true;
  return texture;
}

export function getBlockPbrMaps(): BlockPbrMaps {
  if (atlas) return atlas;
  const albedo = canvas2d(ATLAS_WIDTH, ATLAS_HEIGHT);
  const normals = canvas2d(ATLAS_WIDTH, ATLAS_HEIGHT);
  const roughness = canvas2d(ATLAS_WIDTH, ATLAS_HEIGHT);
  const tile = canvas2d(TILE, TILE);
  const normalTile = canvas2d(TILE, TILE);
  const normalPixels = normalTile.context.createImageData(TILE, TILE);
  const height = new Float32Array(TILE * TILE);
  const drawTile = (block: BlockId, face: TextureFace, alternate: boolean, index = tileIndex(block, face, alternate)): void => {
    tile.context.clearRect(0, 0, TILE, TILE);
    height.fill(0.6);
    if (index === METAL_ROOF_TILE) paintMetalRoof(tile.context, height);
    else paint(tile.context, height, block, face, alternate);
    if (index !== METAL_ROOF_TILE && (block === Block.Concrete || block === Block.PlasterWhite || block === Block.Wood
      || block === Block.DarkSteel || (block === Block.RoofTile && face === 'side')
      || (alternate && (block === Block.TowerRed || block === Block.ToriiVermilion)))) chamferTile(height);
    writeNormals(height, normalPixels.data);
    normalTile.context.putImageData(normalPixels, 0, 0);
    const { x, y } = tileOffset(index);
    blitTile(albedo.context, tile.canvas, x, y);
    blitTile(normals.context, normalTile.canvas, x, y);
    const value = Math.round(255 * (alternate && (block === Block.TowerRed || block === Block.ToriiVermilion)
      ? 0.81 : ROUGHNESS[block] ?? 0.75));
    roughness.context.fillStyle = 'rgb(' + value + ',' + value + ',' + value + ')';
    roughness.context.fillRect(x - GUTTER, y - GUTTER, STRIDE, STRIDE);
  };
  for (let block = 0; block < BLOCK_COUNT; block++) {
    for (const face of FACES) drawTile(block as BlockId, face, false);
  }
  for (const { block, face } of EXTRA_TILES) drawTile(block, face, true);
  drawTile(Block.DarkSteel, 'top', false, METAL_ROOF_TILE);

  atlas = {
    map: atlasTexture(albedo.canvas, SRGBColorSpace),
    normalMap: atlasTexture(normals.canvas, NoColorSpace),
    roughnessMap: atlasTexture(roughness.canvas, NoColorSpace),
  };
  return atlas;
}

export function getBlockTexture(): CanvasTexture {
  return getBlockPbrMaps().map;
}

export function applyTextureAnisotropy(maxAnisotropy: number): void {
  const value = Math.max(1, Math.min(Math.floor(maxAnisotropy), 8));
  for (const texture of Object.values(getBlockPbrMaps())) {
    if (texture.anisotropy === value) continue;
    texture.anisotropy = value;
    texture.needsUpdate = true;
  }
}

export function limitAtlasMipLevels(gl: WebGLRenderingContext | WebGL2RenderingContext): void {
  if (!('TEXTURE_MAX_LEVEL' in gl)) return;
  // Level 5 footprints still align with the tile stride. Level 6 crosses tile boundaries.
  const maxLevel = Math.log2(2 * GUTTER);
  for (const texture of Object.values(getBlockPbrMaps())) {
    // Three.js calls onUpdate with the atlas still bound to TEXTURE_2D.
    texture.onUpdate = () => gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAX_LEVEL, maxLevel);
  }
}

export function getTileUv(block: BlockId, face: TextureFace, alternate = false): { u0: number; v0: number; u1: number; v1: number } {
  return TILE_UVS[tileIndex(block, face, alternate)];
}

export function getMetalRoofUv(): (typeof TILE_UVS)[number] {
  return TILE_UVS[METAL_ROOF_TILE];
}

export function getSwatchDataUrl(blockId: BlockId): string {
  const cached = swatches.get(blockId);
  if (cached) return cached;
  const { canvas, context } = canvas2d(TILE, TILE);
  const { x, y } = tileOffset(tileIndex(blockId, 'side', false));
  context.drawImage(getBlockTexture().image, x, y, TILE, TILE, 0, 0, TILE, TILE);
  const url = canvas.toDataURL('image/png');
  swatches.set(blockId, url);
  return url;
}
