export const Block = {
  Air: 0,
  Asphalt: 1,
  CrosswalkWhite: 2,
  SidewalkTile: 3,
  Concrete: 4,
  DarkSteel: 5,
  GlassTower: 6,
  WarmWindow: 7,
  TowerRed: 8,
  TowerWhite: 9,
  NeonPink: 10,
  NeonCyan: 11,
  NeonGold: 12,
  LanternRed: 13,
  ToriiVermilion: 14,
  RoofTile: 15,
  Wood: 16,
  Grass: 17,
  SakuraLeaves: 18,
  Water: 19,
  TrackRail: 20,
  SignalGreen: 21,
  CoolWindow: 22,
  NeonEmerald: 23,
  TactileYellow: 24,
  SakuraLight: 25,
  ShojiWall: 26,
  PlasterWhite: 27,
  BambooGreen: 28,
  TatamiGold: 29,
  OnsenTeal: 30,
  ZenGravel: 31,
  BannerCrimson: 32,
} as const;

export type BlockId = (typeof Block)[keyof typeof Block];

export interface BlockDefinition {
  readonly name: string;
  readonly labelZh: string;
  readonly swatchColor: string;
  readonly solid: boolean;
  readonly transparent: boolean;
  readonly emissive: boolean;
}

export const BLOCKS: Readonly<Record<BlockId, BlockDefinition>> = {
  [Block.Air]: { name: 'Air', labelZh: '空气', swatchColor: '#11192b', solid: false, transparent: true, emissive: false },
  [Block.Asphalt]: { name: 'Asphalt', labelZh: '柏油', swatchColor: '#34394b', solid: true, transparent: false, emissive: false },
  [Block.CrosswalkWhite]: { name: 'Crosswalk White', labelZh: '斑马线', swatchColor: '#e3dfd4', solid: true, transparent: false, emissive: false },
  [Block.SidewalkTile]: { name: 'Sidewalk Tile', labelZh: '步道砖', swatchColor: '#777685', solid: true, transparent: false, emissive: false },
  [Block.Concrete]: { name: 'Concrete', labelZh: '混凝土', swatchColor: '#727d91', solid: true, transparent: false, emissive: false },
  [Block.DarkSteel]: { name: 'Dark Steel', labelZh: '深色钢', swatchColor: '#303b50', solid: true, transparent: false, emissive: false },
  [Block.GlassTower]: { name: 'Glass Tower', labelZh: '幕墙玻璃', swatchColor: '#529aba', solid: true, transparent: true, emissive: false },
  [Block.WarmWindow]: { name: 'Warm Window', labelZh: '暖光窗', swatchColor: '#ffca80', solid: true, transparent: false, emissive: true },
  [Block.TowerRed]: { name: 'Tower Red', labelZh: '东京塔红', swatchColor: '#ea5048', solid: true, transparent: false, emissive: false },
  [Block.TowerWhite]: { name: 'Tower White', labelZh: '东京塔白', swatchColor: '#e6e5e9', solid: true, transparent: false, emissive: false },
  [Block.NeonPink]: { name: 'Neon Pink', labelZh: '霓虹粉', swatchColor: '#ff53ac', solid: true, transparent: false, emissive: true },
  [Block.NeonCyan]: { name: 'Neon Cyan', labelZh: '霓虹青', swatchColor: '#50e9f4', solid: true, transparent: false, emissive: true },
  [Block.NeonGold]: { name: 'Neon Gold', labelZh: '霓虹金', swatchColor: '#ffc153', solid: true, transparent: false, emissive: true },
  [Block.LanternRed]: { name: 'Lantern Red', labelZh: '赤提灯', swatchColor: '#ff6340', solid: true, transparent: false, emissive: true },
  [Block.ToriiVermilion]: { name: 'Torii Vermilion', labelZh: '鸟居朱', swatchColor: '#cf3b2d', solid: true, transparent: false, emissive: false },
  [Block.RoofTile]: { name: 'Roof Tile', labelZh: '瓦片', swatchColor: '#41445d', solid: true, transparent: false, emissive: false },
  [Block.Wood]: { name: 'Wood', labelZh: '和木', swatchColor: '#9a654c', solid: true, transparent: false, emissive: false },
  [Block.Grass]: { name: 'Grass', labelZh: '青草', swatchColor: '#49866a', solid: true, transparent: false, emissive: false },
  [Block.SakuraLeaves]: { name: 'Sakura Leaves', labelZh: '樱花枝叶', swatchColor: '#ed86af', solid: true, transparent: false, emissive: false },
  [Block.Water]: { name: 'Water', labelZh: '运河水', swatchColor: '#326f9c', solid: false, transparent: true, emissive: false },
  [Block.TrackRail]: { name: 'Track Rail', labelZh: '钢轨', swatchColor: '#8a9dae', solid: true, transparent: false, emissive: false },
  [Block.SignalGreen]: { name: 'Signal Green', labelZh: '信号绿', swatchColor: '#5bfdad', solid: true, transparent: false, emissive: true },
  [Block.CoolWindow]: { name: 'Cool Window', labelZh: '冷光窗', swatchColor: '#9ce5f7', solid: true, transparent: false, emissive: true },
  [Block.NeonEmerald]: { name: 'Neon Emerald', labelZh: '翡翠霓虹', swatchColor: '#53ff97', solid: true, transparent: false, emissive: true },
  [Block.TactileYellow]: { name: 'Tactile Yellow', labelZh: '黄色盲道砖', swatchColor: '#e4b93a', solid: true, transparent: false, emissive: false },
  [Block.SakuraLight]: { name: 'Sakura Light', labelZh: '浅粉樱花', swatchColor: '#f5bed6', solid: true, transparent: false, emissive: false },
  [Block.ShojiWall]: { name: 'Shoji Wall', labelZh: '障子纸窗', swatchColor: '#f2bf7c', solid: true, transparent: false, emissive: true },
  [Block.PlasterWhite]: { name: 'Shikkui Plaster', labelZh: '白漆灰墙', swatchColor: '#eee5d3', solid: true, transparent: false, emissive: false },
  [Block.BambooGreen]: { name: 'Green Bamboo', labelZh: '翠竹', swatchColor: '#719c55', solid: true, transparent: false, emissive: false },
  [Block.TatamiGold]: { name: 'Tatami Gold', labelZh: '榻榻米', swatchColor: '#c9a769', solid: true, transparent: false, emissive: false },
  [Block.OnsenTeal]: { name: 'Onsen Water', labelZh: '温泉碧水', swatchColor: '#70bdad', solid: false, transparent: true, emissive: false },
  [Block.ZenGravel]: { name: 'Zen Gravel', labelZh: '枯山水白砂', swatchColor: '#d9d2c1', solid: true, transparent: false, emissive: false },
  [Block.BannerCrimson]: { name: 'Matsuri Noren', labelZh: '祭典赤布', swatchColor: '#a32e40', solid: true, transparent: false, emissive: false },
};

export const BLOCK_COUNT = Object.keys(BLOCKS).length;

export const HOTBAR = [
  Block.TowerRed, Block.TowerWhite, Block.NeonPink, Block.NeonCyan, Block.NeonEmerald,
  Block.LanternRed, Block.ToriiVermilion, Block.ShojiWall, Block.BannerCrimson,
] as const;

export function isBlockId(value: unknown): value is BlockId {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0 && value < BLOCK_COUNT;
}
