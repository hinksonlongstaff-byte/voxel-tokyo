import { CanvasTexture, NearestFilter, SRGBColorSpace } from 'three';
import { Block, BLOCK_COUNT, BLOCKS } from '../shared/blocks.js';
import type { BlockId } from '../shared/blocks.js';

export type TextureFace = 'top' | 'side' | 'bottom';

export const TILE = 32;
const GUTTER = 2;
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
] as const;
const TILE_COUNT = BLOCK_COUNT * FACES.length + EXTRA_TILES.length;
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

let atlas: { canvas: HTMLCanvasElement; texture: CanvasTexture } | undefined;
const swatches = new Map<BlockId, string>();

function tileOffset(index: number): { x: number; y: number } {
  return { x: (index % COLUMNS) * STRIDE + GUTTER, y: Math.floor(index / COLUMNS) * STRIDE + GUTTER };
}

function tileIndex(block: BlockId, face: TextureFace, alternate: boolean): number {
  const extra = alternate ? EXTRA_TILES.findIndex((tile) => tile.block === block && tile.face === face) : -1;
  return extra >= 0 ? BLOCK_COUNT * FACES.length + extra : block * FACES.length + FACE_INDEX[face];
}

function canvas2d(width: number, height: number): { canvas: HTMLCanvasElement; context: CanvasRenderingContext2D } {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas 2D is unavailable');
  context.imageSmoothingEnabled = false;
  return { canvas, context };
}

function line(plot: (x: number, y: number) => void, x0: number, y0: number, x1: number, y1: number): void {
  const steps = Math.max(1, Math.abs(x1 - x0), Math.abs(y1 - y0));
  for (let i = 0; i <= steps; i++) plot(Math.round(x0 + (x1 - x0) * i / steps), Math.round(y0 + (y1 - y0) * i / steps));
}

function paintNeon(rect: Rect, block: keyof typeof SIGNS, face: TextureFace, alternate: boolean): void {
  const { panel, halo, glyphs, alternate: alternateGlyphs }: NeonSign = SIGNS[block];
  const color = BLOCKS[block].swatchColor;
  const core = '#fff8eb';
  rect('#151927', 0, 0, TILE, TILE);
  rect(panel, 1, 1, 30, 30);
  if (face !== 'side') {
    rect('#263040', 3, 4, 26, 24);
    for (const y of [6, 9, 22, 25]) rect('#131b2b', 5, y, 22, 1);
    rect(halo, 11, 11, 10, 10);
    rect(color, 12, 13, 8, 6);
    rect(core, 14, 15, 4, 2);
    for (const x of [3, 28]) {
      rect('#a692a2', x, 3);
      rect('#a692a2', x, 28);
    }
    return;
  }

  for (const y of [2, 29]) {
    rect(halo, 2, y - 1, 28, 3);
    rect(color, 3, y, 26, 1);
    rect(core, 6, y, 20, 1);
  }
  for (const x of [2, 29]) {
    rect(halo, x - 1, 3, 3, 25);
    rect(color, x, 4, 1, 24);
  }
  for (let y = 5; y <= 27; y += 3) rect('#212439', 4, y, 24, 1);

  const letters = alternate && alternateGlyphs ? alternateGlyphs : glyphs;
  const positions = letters.length === 4 ? [[5, 4], [17, 4], [5, 16], [17, 16]]
    : letters.length === 2 ? [[4, 10], [17, 10]] : [[10, 10]];
  for (const [ink, size, inset] of [[halo, 3, 1], [color, 2, 0], [core, 1, 0]] as const) {
    letters.forEach((glyph, index) => {
      const [dx, dy] = positions[index];
      for (const [x0, y0, x1, y1] of GLYPHS[glyph]) {
        line((x, y) => rect(ink, x + dx - inset, y + dy - inset, size, size), x0, y0, x1, y1);
      }
    });
  }
}

function paintWindow(rect: Rect, cool: boolean, face: TextureFace): void {
  const frame = cool ? '#233f54' : '#493246';
  const shade = cool ? '#386578' : '#804632';
  const wall = cool ? '#5ea5bd' : '#bd794c';
  const light = cool ? '#b1efff' : '#ffd991';
  const core = cool ? '#e5fbff' : '#ffedc7';
  rect('#1e2537', 0, 0, TILE, TILE);
  rect(frame, 2, 2, 28, 28);
  if (face !== 'side') {
    rect(shade, 4, 5, 24, 22);
    rect(wall, 6, 7, 20, 18);
    rect(light, 8, 9, 16, 3);
    rect(frame, 8, 20, 16, 2);
    rect('#202739', 2, 30, 28, 1);
    return;
  }
  for (const x of [3, 17]) {
    for (const y of [3, 17]) {
      rect(shade, x, y, 12, 12);
      rect(wall, x + 1, y + 1, 10, 10);
      rect(light, x + 2, y + 2, 8, 5);
      rect(core, x + 3, y + 2, 6, 1);
      rect(shade, x + 1, y + 4, 10, 1);
      rect(wall, x + 1, y + 6, 10, 1);
      rect(shade, x + 2, y + 9, 6, 2);
      rect(frame, x + 3, y + 10, 5, 1);
      rect(light, x + 9, y + 8, 1, 3);
    }
  }
  rect('#607080', 15, 3, 1, 26);
  rect('#637182', 3, 15, 26, 1);
  rect('#848794', 3, 29, 26, 1);
}

function paint(context: CanvasRenderingContext2D, block: BlockId, face: TextureFace, alternate: boolean): void {
  if (block === Block.Air) return;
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
    for (let i = 0; i < count; i++) rect(colors[random(colors.length)], random(TILE), random(TILE), 1 + random(2));
  };
  const base = BLOCKS[block].swatchColor;
  rect(base, 0, 0, TILE, TILE);

  switch (block) {
    case Block.Asphalt:
      grain(['#363a4b', '#3c4050', '#424655'], 49);
      if (face === 'side') rect('#303443', 0, 29, TILE, 3);
      break;
    case Block.CrosswalkWhite:
      grain(['#d7d2c9', '#e9e6dc', '#dedad1'], 39);
      if (face !== 'top') rect('#a6a3a5', 0, face === 'side' ? 29 : 0, TILE, 2);
      break;
    case Block.SidewalkTile:
      if (face !== 'top') {
        rect('#858596', 0, 0, TILE, 1);
        rect('#6b6d80', 0, 3, TILE, 2);
        rect('#656777', 0, 31, TILE, 1);
        grain(['#737485', '#7c7d8e'], 19);
        break;
      }
      grain(['#7b7c8d', '#717284', '#828294'], 25);
      for (const i of [0, 8, 16, 24]) {
        rect('#636475', i, 0, 1, TILE);
        rect('#636475', 0, i, TILE, 1);
        for (const j of [0, 8, 16, 24]) {
          rect('#8d8d9f', i + 1, j + 1, 1, 6);
          rect('#88889b', i + 1, j + 1, 6, 1);
        }
      }
      break;
    case Block.Concrete:
      grain(['#6d798c', '#768296', '#7b8799'], 29);
      rect('#8894a7', 0, 0, TILE, 1);
      rect('#8994a5', 0, 1, 1, TILE - 2);
      rect('#626d80', 0, 31, TILE, 1);
      rect('#646f80', 31, 1, 1, TILE - 2);
      if (face === 'side') {
        for (const x of [4, 27]) rect('#657184', x, 4, 1, 1);
      }
      break;
    case Block.DarkSteel:
    case Block.TowerRed:
    case Block.TowerWhite: {
      const dark = block === Block.TowerRed ? '#b23f3d' : block === Block.TowerWhite ? '#b5b5c2' : '#273247';
      const light = block === Block.TowerRed ? '#f57b69' : block === Block.TowerWhite ? '#fff7ef' : '#46556a';
      const inset = face === 'bottom' ? dark : base;
      rect(dark, 0, 0, TILE, TILE);
      rect(inset, 1, 1, 30, 29);
      rect(light, 1, 1, 30, 1);
      rect(light, 1, 2, 1, 28);
      if (!alternate && face === 'side') {
        if (block === Block.DarkSteel) {
          for (const [start, end] of [[4, 27], [27, 4]]) {
            line((x, y) => rect(dark, x, y, 2, 2), 4, start, 27, end);
          }
        }
        for (const x of [4, 26]) for (const y of [4, 26]) {
          rect(dark, x, y, 2, 2);
          rect(light, x + 1, y + 1);
        }
      }
      break;
    }
    case Block.GlassTower:
      if (alternate) {
        rect('#5a8fa9', 0, 0, TILE, TILE);
        rect('#78a9bd', 0, 0, TILE, 6);
        rect('#47748e', 0, 24, TILE, 8);
        line((x, y) => rect('#86b9ca', x, y, 2, 1), 2, 21, 29, 7);
        break;
      }
      rect('#273c57', 0, 0, TILE, TILE);
      for (const x of [2, 17]) {
        rect(face === 'side' ? '#45728e' : '#3c6987', x, 2, 13, 28);
        rect('#679fba', x + 1, 3, 4, 24);
        rect('#4e829f', x + 5, 3, 5, 23);
        line((px, py) => rect('#89bdd2', px, py, 2, 1), x + 1, 15, x + 11, 5);
        rect('#294b67', x + 1, 22, 11, 2);
        rect('#a4cfdb', x + 2, 3, 9, 1);
      }
      break;
    case Block.WarmWindow:
    case Block.CoolWindow: {
      const cool = block === Block.CoolWindow;
      if (alternate) {
        rect(cool ? '#86c6de' : '#f1b67c', 0, 0, TILE, TILE);
        rect(cool ? '#b3edf6' : '#ffd896', 0, 0, TILE, 9);
        rect(cool ? '#9cdae9' : '#f9c585', 0, 9, TILE, 8);
        rect(cool ? '#67a4c2' : '#c7855c', 0, 26, TILE, 6);
      } else paintWindow(rect, cool, face);
      break;
    }
    case Block.NeonPink:
    case Block.NeonCyan:
    case Block.NeonGold:
    case Block.NeonEmerald:
      paintNeon(rect, block, face, alternate);
      break;
    case Block.LanternRed:
      if (alternate) {
        rect(face === 'side' ? '#f66c4a' : '#d7533d', 0, 0, TILE, TILE);
        rect('#ff945d', 5, 0, 22, TILE);
        rect('#ffaf70', 10, 0, 12, TILE);
        if (face === 'side') {
          for (let y = 2; y < TILE; y += 5) rect('#e07551', 0, y, TILE);
        }
        break;
      }
      rect('#261c2b', 0, 0, TILE, TILE);
      if (face !== 'side') {
        rect('#784040', 5, 5, 22, 22);
        rect('#dd6435', 8, 8, 16, 16);
        rect('#552c35', 11, 11, 10, 10);
        rect('#ffdd83', 14, 14, 4, 4);
        break;
      }
      for (let y = 4; y < 28; y++) {
        const edge = 4 + Math.floor(Math.abs(y - 15.5) ** 2 / 33);
        const width = TILE - edge * 2;
        rect(y % 3 === 0 ? '#ba382e' : '#f35331', edge, y, width);
        rect(y % 3 === 0 ? '#e66237' : '#ff9250', edge + 3, y, width - 6);
        rect(y % 3 === 0 ? '#f9a755' : '#ffe3a0', 13, y, 6);
      }
      rect('#b5834b', 10, 1, 12, 3);
      rect('#593644', 9, 28, 14, 2);
      rect('#c29658', 12, 30, 8, 2);
      break;
    case Block.ToriiVermilion:
      grain(['#ac342d', '#dc4d39', '#cb432f', '#d7573a'], 120);
      rect('#f27750', 2, 0, 2, TILE);
      rect('#942f2e', 27, 0, 4, TILE);
      rect('#743134', 0, 29, TILE, 3);
      if (face === 'top') rect('#a0352c', 5, 4, 22, 23);
      break;
    case Block.RoofTile:
      for (let y = 0; y < TILE; y += 8) {
        const offset = y % 16 === 0 ? -4 : 0;
        rect('#363a51', 0, y, TILE, 1);
        for (let x = offset; x < TILE; x += 8) {
          rect('#363c53', x, y + 1, 2, 6);
          rect('#51566e', x + 2, y + 1, 4, 6);
          rect('#5e647a', x + 3, y + 2, 1, 4);
          rect('#393e54', x + 6, y + 1, 1, 6);
          rect('#5b6076', x + 2, y + 7, 4, 1);
        }
      }
      if (face === 'bottom') rect('#292c46', 0, 0, TILE, 3);
      break;
    case Block.Wood:
      grain(['#94604b', '#a16b50', '#a77355'], 23);
      if (face === 'side') {
        for (const x of [0, 8, 16, 24]) {
          rect('#775042', x, 0, 1, TILE);
          rect('#ac7959', x + 1, 0, 1, TILE);
          rect('#895b48', x + 4, 3 + random(8), 1, 14);
        }
        rect('#815747', 0, 31, TILE, 1);
      } else {
        for (const offset of [3, 8, 13]) {
          rect('#88604c', offset, offset, TILE - offset * 2, TILE - offset * 2);
          rect('#a57357', offset + 1, offset + 1, TILE - (offset + 1) * 2, TILE - (offset + 1) * 2);
        }
      }
      break;
    case Block.Grass:
      if (face !== 'top') rect('#655443', 0, face === 'bottom' ? 0 : 8, TILE, TILE);
      grain(face === 'bottom' ? ['#685443', '#75604b', '#564a41']
        : ['#3a715b', '#559674', '#6fa076', '#427662'], 244);
      break;
    case Block.SakuraLeaves:
    case Block.SakuraLight: {
      const pale = block === Block.SakuraLight;
      rect(pale ? '#db9dbb' : '#bb5a89', 0, 0, TILE, TILE);
      const petals = pale ? ['#f8d8e5', '#ffdcea', '#ecb0ca', '#e5a1c0', '#e9b9ce']
        : ['#eb8db2', '#f1a6c4', '#d877a5', '#c26594', '#a65081'];
      for (let i = 0; i < 124; i++) {
        const x = random(TILE);
        const y = random(TILE);
        const color = petals[random(petals.length)];
        rect(color, x, y - 1, 2, 4);
        rect(color, x - 1, y, 4, 2);
        if (i % 3 === 0) rect(pale ? '#ef9ca8' : '#fbbed2', x, y);
      }
      if (face === 'bottom') grain(pale ? ['#bf83a4', '#d492b0'] : ['#a65382', '#b65a8b'], 45);
      break;
    }
    case Block.Water: {
      rect(face === 'top' ? '#275475' : '#21405f', 0, 0, TILE, TILE);
      const ripples = ['#396f94', '#307697', '#4e9eae', '#2b6188', '#72acb6'];
      for (let i = 0; i < (face === 'top' ? 70 : 38); i++) {
        const x = random(TILE);
        const y = random(TILE);
        const length = 2 + random(10);
        rect(ripples[random(ripples.length)], x, y, length, 1);
        if (i % 7 === 0) rect('#8dc2c9', x + 1, y, Math.max(1, length - 5), 1);
      }
      break;
    }
    case Block.TrackRail:
      if (alternate) {
        rect(face === 'top' ? '#adbdcc' : '#758999', 0, 0, TILE, TILE);
        rect('#c6d2dc', 0, 0, TILE, 3);
        rect('#62778a', 0, 29, TILE, 3);
        break;
      }
      rect('#46566b', 0, 0, TILE, TILE);
      rect('#8e9dad', 0, 9, TILE, 13);
      rect('#bccbd4', 0, 11, TILE, face === 'top' ? 3 : 2);
      rect('#dbe0e3', 0, 11, TILE, 1);
      rect('#323f52', 0, 21, TILE, 3);
      for (const x of [3, 26]) {
        rect('#a8aeb6', x, 5, 3, 2);
        rect('#253041', x, 25, 3, 2);
      }
      break;
    case Block.SignalGreen:
      rect('#203638', 0, 0, TILE, TILE);
      rect('#315a4f', 3, 4, 26, 24);
      for (let y = 6; y < 26; y++) {
        const inset = 6 + Math.floor((y - 15.5) ** 2 / 19);
        rect('#69e89e', inset, y, TILE - inset * 2);
        if (y % 3 === 0) rect('#bcffc3', inset + 2, y, TILE - inset * 2 - 4);
      }
      break;
    case Block.TactileYellow:
      grain(['#d7a32c', '#ebbf42', '#e9b636', '#f1c24d'], 96);
      if (face === 'top') {
        for (const y of [4, 10, 16, 22]) {
          for (const x of alternate ? [4] : [4, 10, 16, 22]) {
            const width = alternate ? 24 : 4;
            rect('#ab7923', x, y + 1, width, 4);
            rect('#f0bd30', x, y, width, 3);
            rect('#ffdf74', x + 1, y, width - 2, 1);
          }
        }
      } else {
        rect('#b6852a', 0, 25, TILE, 7);
        rect('#ffcf56', 0, 2, TILE, 2);
        for (const x of [4, 10, 16, 22, 28]) rect('#ad7728', x, 5, 1, 16);
      }
      break;
    case Block.PlasterWhite:
      grain(['#e8dfcc', '#f6efdf', '#dcd1bf', '#f0e8d9'], 65);
      rect('#fffaec', 0, 0, TILE, 2);
      rect('#f9f0e0', 0, 2, 2, 28);
      rect('#c4b6a1', 0, 30, TILE, 2);
      rect('#d9cebb', 30, 2, 2, 28);
      break;
    case Block.BambooGreen:
      if (face !== 'side') {
        for (const [color, inset] of [['#41633d', 2], ['#9db46a', 5], ['#c9cd8f', 8], ['#556e44', 12]] as const) {
          rect(color, inset, inset, TILE - inset * 2, TILE - inset * 2);
        }
        break;
      }
      for (const x of [0, 11, 23]) {
        rect('#38543b', x, 0, 1, TILE);
        rect('#6e9b52', x + 1, 0, 9, TILE);
        rect('#97b567', x + 3, 0, 2, TILE);
        rect('#b7c982', x + 3, 0, 1, TILE);
        rect('#536e43', x + 8, 0, 2, TILE);
        for (const y of [5 + x % 4, 21 + x % 3]) {
          rect('#405e40', x + 1, y + 2, 9, 2);
          rect('#b6c177', x + 1, y, 9, 2);
        }
      }
      grain(['#a1b56a', '#678951'], 23);
      break;
    case Block.TatamiGold:
      for (let y = 0; y < TILE; y++) {
        rect(y % 3 === 0 ? '#b29057' : '#d4b77d', 0, y, TILE);
        for (let x = y % 2; x < TILE; x += 4) rect('#e0c791', x, y, 2);
      }
      for (const x of [0, 29]) {
        rect('#435149', x, 0, 3, TILE);
        for (let y = 1; y < TILE; y += 4) rect('#a6a274', x + 1, y, 1, 2);
      }
      break;
    case Block.OnsenTeal:
      grain(['#81c6b7', '#92d0bf', '#72beaf', '#76b9ae'], 105);
      for (const [cx, cy, width] of [[1, 7, 13], [17, 13, 14], [5, 24, 18], [24, 29, 8]]) {
        for (let x = 0; x < width; x++) {
          const y = cy + Math.round(Math.sin(x * Math.PI * 2 / width) * 2.3);
          rect('#a7dbcd', cx + x, y, 1, 2);
          if (x < width - 4) rect('#c2e6d9', cx + x, y);
        }
      }
      if (face === 'side') rect('#b9dbcd', 0, 1, TILE);
      break;
    case Block.ZenGravel:
      grain(['#e6decd', '#cfc7b6', '#bcb6aa', '#f5ecdb'], 105);
      if (face === 'top') for (let y = 1; y < TILE - 1; y += 4) {
        for (let x = 0; x < TILE; x++) {
          const wave = Math.round(2 * Math.sin((x + y) * Math.PI / 16));
          rect('#bdb6a7', x, y + wave);
          rect('#f0e9d8', x, y + wave + 1);
        }
      }
      break;
    case Block.BannerCrimson:
      for (const [x, color] of [[0, '#702839'], [4, '#b73c4d'], [11, '#a33347'], [22, '#be4353'], [29, '#76243a']] as const) {
        rect(color, x, 0, 3, TILE);
      }
      rect('#f4d088', 0, 2, TILE, 2);
      rect('#c29157', 0, 27, TILE);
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
    case Block.ShojiWall:
      if (alternate) {
        rect('#f2cc95', 0, 0, TILE, TILE);
        for (const y of [7, 15, 23]) {
          rect('#a5765a', 0, y, TILE);
          rect('#ffe5b6', 0, y + 1, TILE);
        }
        break;
      }
      rect('#553247', 0, 0, TILE, TILE);
      for (const y of [3, 10, 17, 24]) {
        for (const x of [3, 12, 21]) {
          rect('#b77d54', x, y, 8, 6);
          rect(face === 'side' ? '#f7d69c' : '#daab72', x + 1, y + 1, 6, 4);
          rect('#ffe5b1', x + 1, y + 1, 5, 1);
          rect('#986449', x + 1, y + 5, 7, 1);
        }
      }
      rect('#99664b', 1, 2, 1, 28);
      rect('#a57754', 2, 1, 28, 1);
      rect('#68463c', 2, 30, 28, 1);
      break;
  }
}

function getAtlas(): NonNullable<typeof atlas> {
  if (atlas) return atlas;
  const { canvas, context } = canvas2d(ATLAS_WIDTH, ATLAS_HEIGHT);
  const tile = canvas2d(TILE, TILE);
  const drawTile = (block: BlockId, face: TextureFace, alternate: boolean): void => {
    tile.context.clearRect(0, 0, TILE, TILE);
    paint(tile.context, block, face, alternate);
    const { x, y } = tileOffset(tileIndex(block, face, alternate));
    context.drawImage(tile.canvas, x, y);
    // Copy the edge texels into the gutters so sampling never reaches another face.
    for (const [source, delta] of [[0, -GUTTER], [TILE - 1, TILE]]) {
      context.drawImage(tile.canvas, source, 0, 1, TILE, x + delta, y, GUTTER, TILE);
      context.drawImage(tile.canvas, 0, source, TILE, 1, x, y + delta, TILE, GUTTER);
      for (const [otherSource, otherDelta] of [[0, -GUTTER], [TILE - 1, TILE]]) {
        context.drawImage(tile.canvas, source, otherSource, 1, 1, x + delta, y + otherDelta, GUTTER, GUTTER);
      }
    }
  };
  for (let block = 0; block < BLOCK_COUNT; block++) {
    for (const face of FACES) drawTile(block as BlockId, face, false);
  }
  for (const { block, face } of EXTRA_TILES) drawTile(block, face, true);

  const texture = new CanvasTexture(canvas);
  texture.magFilter = NearestFilter;
  texture.minFilter = NearestFilter;
  texture.colorSpace = SRGBColorSpace;
  texture.generateMipmaps = false;
  atlas = { canvas, texture };
  return atlas;
}

export function getBlockTexture(): CanvasTexture {
  return getAtlas().texture;
}

export function getTileUv(block: BlockId, face: TextureFace, alternate = false): { u0: number; v0: number; u1: number; v1: number } {
  return TILE_UVS[tileIndex(block, face, alternate)];
}

export function getSwatchDataUrl(blockId: BlockId): string {
  const cached = swatches.get(blockId);
  if (cached) return cached;
  const { canvas, context } = canvas2d(TILE, TILE);
  const { x, y } = tileOffset(tileIndex(blockId, 'side', false));
  context.drawImage(getAtlas().canvas, x, y, TILE, TILE, 0, 0, TILE, TILE);
  const url = canvas.toDataURL('image/png');
  swatches.set(blockId, url);
  return url;
}
