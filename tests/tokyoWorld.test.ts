import { describe, expect, it } from 'vitest';
import { Block, BLOCK_COUNT, BLOCKS, HOTBAR, isBlockId } from '../shared/blocks.js';
import { decodeRLE, encodeRLE } from '../shared/protocol.js';
import {
  ALLEY, ALLEY_VENDING, ASAKUSA, AVENUE, BILLBOARD_COUNT, CASTLE, CHUNK_COUNT, CHUNK_SIZE, CHUNKS_X, CHUNKS_Z,
  DISTRICTS, FERRIS_WHEEL, generateTokyoWorld, HANAMACHI, HERITAGE_HALL, MATSURI, OFFICE_LOTS, ONSEN, ONSEN_BAMBOO, readVoxel,
  RIVER, SECONDARY_STREETS, SHIBUYA, SHRINE, SPAWN, taikobashiHeight, TOWER, URBAN_INFILL_COUNT,
  URBAN_STYLE_COUNTS, VIADUCT, voxelIndex, WORLD_DIMENSIONS, WORLD_VOLUME,
} from '../shared/tokyoWorld.js';
import type { DistrictBounds } from '../shared/tokyoWorld.js';

function contains({ minX, maxX, minZ, maxZ }: DistrictBounds, x: number, z: number): boolean {
  return x >= minX && x <= maxX && z >= minZ && z <= maxZ;
}

function overlaps(a: DistrictBounds, b: DistrictBounds): boolean {
  return a.minX <= b.maxX && a.maxX >= b.minX && a.minZ <= b.maxZ && a.maxZ >= b.minZ;
}

describe('Tokyo V6 diorama', () => {
  const world: Uint8Array = generateTokyoWorld();
  const at = (x: number, y: number, z: number) => readVoxel(world, x, y, z);

  it('builds a deterministic 288 × 80 × 288 world in 324 chunks', () => {
    expect(WORLD_DIMENSIONS).toEqual({ width: 288, height: 80, depth: 288 });
    expect(CHUNK_SIZE).toBe(16);
    expect([CHUNKS_X, CHUNKS_Z, CHUNK_COUNT]).toEqual([18, 18, 324]);
    expect(CHUNK_COUNT * CHUNK_SIZE * WORLD_DIMENSIONS.height * CHUNK_SIZE).toBe(WORLD_VOLUME);
    expect(WORLD_VOLUME).toBe(6_635_520);
    expect(world.byteLength).toBe(WORLD_VOLUME);
    expect(voxelIndex(287, 79, 287)).toBe(world.length - 1);
    expect(world.every(isBlockId)).toBe(true);
    expect(generateTokyoWorld().every((block, position) => block === world[position])).toBe(true);
    expect([Block.CoolWindow, Block.NeonEmerald, Block.TactileYellow, Block.SakuraLight, Block.ShojiWall]).toEqual([22, 23, 24, 25, 26]);
    expect([Block.PlasterWhite, Block.BambooGreen, Block.TatamiGold, Block.OnsenTeal, Block.ZenGravel, Block.BannerCrimson])
      .toEqual([27, 28, 29, 30, 31, 32]);
    expect(BLOCK_COUNT).toBe(33);
    expect(BLOCKS[Block.OnsenTeal]).toMatchObject({ solid: false, transparent: true, emissive: false });
    expect(new Set(HOTBAR).size).toBe(9);
    expect(at(Math.floor(SPAWN.x), SPAWN.y, Math.floor(SPAWN.z))).toBe(Block.Air);
  });

  it('builds all four banded Tokyo Tower legs, two main floors, and a top deck', () => {
    const { x, z, mainDeckY, topDeckY, top } = TOWER;
    expect(top).toBeGreaterThanOrEqual(72);
    expect(at(x, top, z)).toBe(Block.TowerRed);
    expect(at(x, top - 4, z)).toBe(Block.TowerWhite);
    expect(at(x, top + 1, z)).toBe(Block.Air);
    for (const dx of [-1, 1]) {
      for (const dz of [-1, 1]) {
        expect(at(x + dx * 13, 3, z + dz * 13)).toBe(Block.TowerRed);
        expect(at(x + dx * 11, 10, z + dz * 11)).toBe(Block.TowerWhite);
      }
    }
    expect(at(x + 4, 4, z + 10)).toBe(Block.ShojiWall);
    expect(at(x + 8, mainDeckY + 1, z)).toBe(Block.WarmWindow);
    expect(at(x + 8, mainDeckY + 3, z)).toBe(Block.DarkSteel);
    expect(at(x + 8, mainDeckY + 4, z)).toBe(Block.CoolWindow);
    expect(at(x + 8, mainDeckY + 4, z + 2)).toBe(Block.DarkSteel);
    expect(at(x + 4, topDeckY + 1, z)).toBe(Block.WarmWindow);
  });

  it('marks the Shibuya scramble, four zebra crossings, tactile curb, and traffic stops', () => {
    const { min, max, center, nearCrosswalk, farCrosswalk, nearStop } = AVENUE;
    for (const [x, z] of [
      [min, min], [min, max], [center - 1, center - 1],
      [min, nearCrosswalk], [min, farCrosswalk], [nearCrosswalk, min], [farCrosswalk, min],
    ]) {
      expect(at(x, 1, z)).toBe(Block.CrosswalkWhite);
    }
    expect(at(min, 1, center)).toBe(Block.Asphalt);
    expect(at(min - 1, 1, nearCrosswalk)).toBe(Block.TactileYellow);
    expect(at(nearStop, 1, min + 3)).toBe(Block.CrosswalkWhite);
    expect(at(nearStop, AVENUE.signalY + 1, center)).toBe(Block.DarkSteel);
    expect(at(SHIBUYA.hachiko.x, 2, SHIBUYA.hachiko.z)).toBe(Block.Concrete);
    expect(at(SHIBUYA.hachiko.x + 4, 7, SHIBUYA.hachiko.z)).toBe(Block.DarkSteel);
  });

  it('places a four-color curved media facade and detailed setback towers around Shibuya', () => {
    const { x, z, depth } = SHIBUYA.media;
    expect(at(x + 7, 19, z + depth)).toBe(Block.NeonPink);
    expect(at(x + 4, 14, z + depth)).toBe(Block.NeonGold);
    expect(at(x + 6, 14, z + depth)).toBe(Block.NeonCyan);
    expect(at(x + 10, 14, z + depth)).toBe(Block.NeonEmerald);
    expect(OFFICE_LOTS.length).toBeGreaterThanOrEqual(24);
    expect(OFFICE_LOTS.length).toBeLessThanOrEqual(28);
    expect(Math.min(...OFFICE_LOTS.map((lot) => lot[4]))).toBe(20);
    expect(Math.max(...OFFICE_LOTS.map((lot) => lot[4]))).toBe(58);
    for (const [left, north, width, depth, height] of OFFICE_LOTS) {
      const inset = Number(width >= 7 && depth >= 7);
      expect(at(left, 6, north)).toBe(Block.Concrete);
      expect(at(left + inset, height + 2, north + inset)).toBe(Block.Concrete);
      expect(at(left + 1, 4, north)).toBe(Block.ShojiWall);
    }
  });

  it('keeps every office footprint in the business districts and off transport and landmark parcels', () => {
    const { min, max } = AVENUE;
    const { hachiko, media } = SHIBUYA;
    const restricted = [
      { minX: min - 3, maxX: max + 3, minZ: 0, maxZ: WORLD_DIMENSIONS.depth - 1 },
      { minX: 0, maxX: WORLD_DIMENSIONS.width - 1, minZ: min - 3, maxZ: max + 3 },
      { minX: 0, maxX: WORLD_DIMENSIONS.width - 1, minZ: VIADUCT.minZ, maxZ: VIADUCT.maxZ },
      ...SECONDARY_STREETS.map(({ axis, minX, maxX, minZ, maxZ }) => ({
        minX: minX - Number(axis === 'z'), maxX: maxX + Number(axis === 'z'),
        minZ: minZ - Number(axis === 'x'), maxZ: maxZ + Number(axis === 'x'),
      })),
      TOWER, FERRIS_WHEEL, HERITAGE_HALL,
      { minX: hachiko.x - 8, maxX: hachiko.x + 8, minZ: hachiko.z - 4, maxZ: hachiko.z + 8 },
      { minX: media.x - 1, maxX: media.x + media.width - 1, minZ: media.z, maxZ: media.z + media.depth },
    ];
    const businessDistricts = [
      { minX: 2, maxX: 21, minZ: 27, maxZ: 86 },
      { minX: 92, maxX: 175, minZ: 27, maxZ: 130 },
      { minX: 156, maxX: 248, minZ: 156, maxZ: 169 },
    ];
    const parcels = OFFICE_LOTS.map(([minX, minZ, width, depth]) => ({ minX, minZ, maxX: minX + width - 1, maxZ: minZ + depth - 1 }));
    for (const [i, lot] of parcels.entries()) {
      expect(businessDistricts.some((area) => contains(area, lot.minX, lot.minZ) && contains(area, lot.maxX, lot.maxZ))).toBe(true);
      expect([...restricted, ...parcels.slice(i + 1)].some((area) => overlaps(area, lot))).toBe(false);
    }
  });

  it('builds timber izakayas and a torii walk through a two-tone sakura garden', () => {
    expect(at(ALLEY.minX + 2, 3, ALLEY.z - 2)).toBe(Block.ShojiWall);
    expect(at(ALLEY.minX + 4, 7, ALLEY.z)).toBe(Block.LanternRed);
    const [vendX, vendZ, face] = ALLEY_VENDING[0];
    expect(at(vendX, 3, vendZ + face)).toBe(Block.CoolWindow);
    expect(SHRINE.gates.length).toBeGreaterThanOrEqual(6);
    for (const z of SHRINE.gates) {
      expect(at(SHRINE.x - 4, 5, z)).toBe(Block.ToriiVermilion);
      expect(at(SHRINE.x + 4, 5, z)).toBe(Block.ToriiVermilion);
      expect(at(SHRINE.x, 5, z)).toBe(Block.Air);
    }
    expect(at(SHRINE.x - 6, 6, SHRINE.frontZ)).toBe(Block.ShojiWall);
    expect(at(SHRINE.x, 17, SHRINE.z)).toBe(Block.NeonGold);
    expect(at(SHRINE.pond.x, 1, SHRINE.pond.z - 2)).toBe(Block.Water);
    expect(at(SHRINE.pond.x, 4, SHRINE.pond.z)).toBe(Block.Wood);
    expect(at(SHRINE.x - 8, 4, SHRINE.lanterns[0])).toBe(Block.WarmWindow);

    let trunks = 0;
    let deepBlossoms = 0;
    let lightBlossoms = 0;
    for (let z = SHRINE.minZ; z <= SHRINE.maxZ; z++) {
      for (let x = SHRINE.minX; x <= SHRINE.maxX; x++) {
        if (at(x, 1, z) === Block.Grass && at(x, 2, z) === Block.Wood) trunks++;
        for (let y = 4; y <= 11; y++) {
          const block = at(x, y, z);
          if (block === Block.SakuraLeaves) deepBlossoms++;
          if (block === Block.SakuraLight) lightBlossoms++;
        }
      }
    }
    expect(trunks).toBeGreaterThanOrEqual(8);
    expect(deepBlossoms).toBeGreaterThan(100);
    expect(lightBlossoms).toBeGreaterThan(100);
  });

  it('keeps two elevated tracks continuous past JR and the Sumida bridge deck above the water', () => {
    const { railY, station, tracks } = VIADUCT;
    expect(new Set(tracks.flatMap(({ rails }) => [...rails])).size).toBe(4);
    for (const { rails } of tracks) {
      for (const z of rails) {
        for (let x = 0; x < WORLD_DIMENSIONS.width; x++) expect(at(x, railY, z)).toBe(Block.TrackRail);
      }
    }
    expect(at(station.minX + 2, railY, station.minZ)).toBe(Block.TactileYellow);
    expect(at(station.minX + 2, station.canopyY, station.minZ)).toBe(Block.GlassTower);
    expect(at(AVENUE.center, VIADUCT.deckY - 4, station.minZ + 1)).toBe(Block.Air);

    for (let x = RIVER.minX; x <= RIVER.maxX; x++) {
      expect(at(x, RIVER.waterY, AVENUE.min - 8)).toBe(Block.Water);
      expect(at(x, RIVER.waterY, AVENUE.center)).toBe(Block.Water);
      expect(at(x, RIVER.bridge.deckY, AVENUE.center)).toBe(Block.Asphalt);
    }
    expect(at(RIVER.bankX, 3, 28)).toBe(Block.NeonCyan);
    const archX = 270;
    expect(at(archX, RIVER.bridge.deckY + 12, RIVER.bridge.minZ + 1)).toBe(Block.TowerWhite);
    expect(at(archX, RIVER.bridge.deckY + 13, RIVER.bridge.minZ + 1)).toBe(Block.NeonCyan);
    const traditional = RIVER.taikobashi;
    for (let x = traditional.minX; x <= traditional.maxX; x++) {
      const deck = Math.round(taikobashiHeight(x));
      expect(at(x, deck, traditional.centerZ)).toBe(Block.Wood);
      expect(at(x, deck + 1, traditional.minZ)).toBe(Block.ToriiVermilion);
    }
    expect(taikobashiHeight(archX)).toBeGreaterThan(5);
    for (let z = 0; z < WORLD_DIMENSIONS.depth; z++) {
      expect(at(RIVER.minX, RIVER.waterY, z)).toBe(Block.Water);
      expect(at(RIVER.maxX, RIVER.waterY, z)).toBe(Block.Water);
    }
  });

  it('leaves space between all nine districts, the avenues, viaduct piers, and Sumida waterfront', () => {
    const districts = Object.entries(DISTRICTS);
    expect(districts).toHaveLength(9);
    const boxes = districts.flatMap(([name, areas]) => areas.map((area) => ({ name, ...area })));
    for (const [i, a] of boxes.entries()) {
      expect(a.minZ, a.name).toBeGreaterThan(VIADUCT.maxZ);
      expect(a.maxX, a.name).toBeLessThan(RIVER.bridge.firstRiseX);
      expect(a.maxX < AVENUE.min || a.minX > AVENUE.max, a.name).toBe(true);
      expect(a.maxZ < AVENUE.min || a.minZ > AVENUE.max, a.name).toBe(true);
      for (const b of boxes.slice(i + 1)) {
        const separated = a.maxX < b.minX || b.maxX < a.minX || a.maxZ < b.minZ || b.maxZ < a.minZ;
        expect(separated, a.name + ' / ' + b.name).toBe(true);
      }
    }
    for (const x of VIADUCT.piers) {
      expect(x + 1 < AVENUE.min || x - 1 > AVENUE.max).toBe(true);
      expect(x + 1 < RIVER.minX || x - 1 > RIVER.maxX).toBe(true);
    }
    for (let lane = AVENUE.min; lane <= AVENUE.max; lane++) {
      for (let z = 0; z < WORLD_DIMENSIONS.depth; z++) expect(at(lane, 2, z)).toBe(Block.Air);
      for (let x = 0; x < RIVER.bridge.firstRiseX; x++) expect(at(x, 2, lane)).toBe(Block.Air);
    }
    expect(RIVER.taikobashi.minZ).toBeGreaterThan(RIVER.bridge.maxZ);
  });

  it('builds Kaminarimon, Nakamise storefronts and five diminishing pagoda tiers', () => {
    const { axisX, gateZ, gateEaveY, pagodaZ, tiers, finialTop } = ASAKUSA;
    expect(at(axisX + 8, 9, gateZ)).toBe(Block.ToriiVermilion);
    expect(at(axisX, 8, gateZ)).toBe(Block.LanternRed);
    expect(at(axisX, gateEaveY, gateZ + 5)).toBe(Block.RoofTile);
    expect(at(axisX - 7, 5, 77)).toBe(Block.BannerCrimson);
    expect(at(axisX, 1, 93)).toBe(Block.Concrete);
    expect(tiers).toHaveLength(5);
    for (const tier of tiers) {
      expect(at(axisX, tier.y + 2, pagodaZ + tier.radius)).toBe(Block.ToriiVermilion);
      expect(at(axisX + 1, tier.y + 2, pagodaZ + tier.radius)).toBe(Block.ShojiWall);
      expect(at(axisX, tier.eave, pagodaZ + tier.radius + 2)).toBe(Block.RoofTile);
    }
    expect(at(axisX, finialTop, pagodaZ)).toBe(Block.NeonGold);
  });

  it('builds the Yagura stage, lantern strings and eight Yatai stalls', () => {
    const { x, z, stageY, stallX, stallZ } = MATSURI;
    expect(at(x, stageY, z)).toBe(Block.TatamiGold);
    expect(at(x - 4, 4, z - 4)).toBe(Block.TowerWhite);
    expect(at(x - 4, 6, z - 4)).toBe(Block.ToriiVermilion);
    expect(at(x, 8, z)).toBe(Block.Wood);
    expect(at(x + 10, 10, z + 6)).toBe(Block.LanternRed);
    for (const [side, sx] of stallX.entries()) for (const sz of stallZ) {
      const front = sx + (side === 0 ? 5 : 0);
      expect(at(front, 3, sz + 2)).toBe(Block.WarmWindow);
      expect(at(front, 5, sz + 2)).toBe(Block.BannerCrimson);
      expect(at(sx, 6, sz)).toBe(Block.PlasterWhite);
    }
  });

  it('builds the timber ryokan, rotenburo, raked garden, and bamboo grove', () => {
    const { entrance, pool, garden } = ONSEN;
    expect(at(21, 9, 228)).toBe(Block.PlasterWhite);
    expect(at(entrance.x, 2, entrance.z)).toBe(Block.TatamiGold);
    expect(at(entrance.x, 6, entrance.z + 2)).toBe(Block.BannerCrimson);
    expect(at(pool.x, pool.waterY, pool.z)).toBe(Block.OnsenTeal);
    expect(at(garden.minX, 1, garden.minZ)).toBe(Block.ZenGravel);
    for (const [x, z, height] of ONSEN_BAMBOO) expect(at(x, height + 1, z)).toBe(Block.BambooGreen);
  });

  it('lines the Hanamachi brook with tea houses and the Edo keep with water and plaster', () => {
    expect(at(HANAMACHI.minX + 5, 1, HANAMACHI.brookZ)).toBe(Block.Water);
    expect(at(18, 8, 161)).toBe(Block.PlasterWhite);
    expect(at(21, 5, 168)).toBe(Block.BannerCrimson);
    expect(at(CASTLE.minX + 4, 1, CASTLE.z)).toBe(Block.Water);
    expect([Block.DarkSteel, Block.Concrete]).toContain(at(CASTLE.x + 15, 2, CASTLE.z));
    for (const tier of CASTLE.tiers) {
      expect(at(CASTLE.x, tier.y + 2, CASTLE.z + tier.radius)).toBe(Block.PlasterWhite);
      expect(at(CASTLE.x, tier.eave, CASTLE.z + tier.radius + 2)).toBe(Block.RoofTile);
      expect(at(CASTLE.x, tier.eave + tier.rise + 1, CASTLE.z)).toBe(Block.NeonGold);
    }
  });

  function hasAboveGroundBlock(x: number, z: number, fromY: number): boolean {
    for (let y = fromY; y < WORLD_DIMENSIONS.height; y++) {
      if (at(x, y, z) !== Block.Air) return true;
    }
    return false;
  }

  it('keeps the five- and six-voxel secondary streets paved, marked and clear overhead', () => {
    expect(SECONDARY_STREETS.length).toBeGreaterThan(4);
    for (const street of SECONDARY_STREETS) {
      const { axis, minX, maxX, minZ, maxZ } = street;
      const width = axis === 'x' ? maxZ - minZ + 1 : maxX - minX + 1;
      expect([5, 6]).toContain(width);
      const start = axis === 'x' ? minZ : minX;
      const center = start + Math.floor((width - 1) / 2);
      let dashes = 0;
      for (let z = minZ; z <= maxZ; z++) for (let x = minX; x <= maxX; x++) {
        const paving = at(x, 1, z);
        expect([Block.Asphalt, Block.CrosswalkWhite], `paving at ${x}, ${z}`).toContain(paving);
        expect(hasAboveGroundBlock(x, z, 2), `clear lane at ${x}, ${z}`).toBe(false);
        if ((axis === 'x' ? z : x) === center && paving === Block.CrosswalkWhite) dashes++;
      }
      expect(dashes).toBeGreaterThan(1);
    }
  });

  it('builds or landscapes at least 45% of non-road, non-water columns', () => {
    expect(URBAN_INFILL_COUNT).toBeGreaterThanOrEqual(140);
    let available = 0;
    let covered = 0;
    for (let z = 0; z < WORLD_DIMENSIONS.depth; z++) for (let x = 0; x < WORLD_DIMENSIONS.width; x++) {
      const ground = at(x, 1, z);
      if (ground === Block.Asphalt || ground === Block.CrosswalkWhite || ground === Block.Water || ground === Block.OnsenTeal) continue;
      available++;
      if (hasAboveGroundBlock(x, z, 2)) covered++;
    }
    expect(covered / available).toBeGreaterThanOrEqual(0.45);
  });

  it('distributes infill across ten architectural styles and lights commercial streets', () => {
    const counts = Object.values(URBAN_STYLE_COUNTS);
    const { kodate, hiraya, villa, machiya, shop, cbd_twin, cbd_slant, cbd_terrace, zakkyo, mansion } = URBAN_STYLE_COUNTS;
    expect(counts).toHaveLength(10);
    expect(counts.reduce((total, count) => total + count, 0)).toBe(URBAN_INFILL_COUNT);
    for (const count of counts) {
      expect(count).toBeGreaterThan(0);
      expect(count / URBAN_INFILL_COUNT).toBeLessThanOrEqual(0.35);
    }
    expect(kodate).toBeGreaterThanOrEqual(15);
    expect(hiraya).toBeGreaterThanOrEqual(10);
    expect(villa).toBeGreaterThanOrEqual(6);
    expect(machiya).toBeGreaterThanOrEqual(15);
    expect(shop).toBeGreaterThanOrEqual(18);
    expect(BILLBOARD_COUNT).toBeGreaterThanOrEqual(25);
    expect(cbd_twin + cbd_slant + cbd_terrace).toBeGreaterThanOrEqual(15);
    expect(mansion / (mansion + zakkyo + cbd_terrace)).toBeLessThanOrEqual(0.20);
  });

  it('mounts neon panels on office roofs and on the outer sidewalk near the station', () => {
    const neon = new Set<number>([Block.NeonCyan, Block.NeonPink, Block.NeonGold]);
    const [left, north, width, depth, height] = OFFICE_LOTS[0];
    let litPixels = 0;
    for (let y = height + 4; y <= height + 6; y++) {
      for (let z = north; z < north + depth; z++) for (let x = left; x < left + width; x++) {
        if (neon.has(at(x, y, z))) litPixels++;
      }
    }
    expect(litPixels).toBeGreaterThanOrEqual(5);

    const sidewalk = AVENUE.min - 3;
    expect(at(sidewalk, 1, 29)).toBe(Block.SidewalkTile);
    expect(at(sidewalk, 3, 29)).toBe(Block.GlassTower);
    expect([4, 5].some((y) => neon.has(at(sidewalk, y, 29)))).toBe(true);
    for (let x = AVENUE.min; x <= AVENUE.max; x++) {
      expect([2, 3, 4, 5, 6].every((y) => at(x, y, 29) === Block.Air)).toBe(true);
    }
  });

  it('builds an east-bank Ferris wheel with a white rim, lit gondolas, spokes and grounded supports', () => {
    const { x, z, hubY, radius, minX, maxX } = FERRIS_WHEEL;
    expect(minX).toBeGreaterThan(RIVER.maxX + 1);
    expect(maxX).toBeLessThan(WORLD_DIMENSIONS.width - 1);
    expect(at(x, hubY + radius, z)).toBe(Block.TowerWhite);
    expect([Block.NeonPink, Block.NeonCyan, Block.NeonGold]).toContain(at(x - 1, hubY + radius, z));
    expect(at(x, hubY + 6, z)).toBe(Block.DarkSteel);
    expect(at(x, hubY, z)).toBe(Block.NeonGold);
    expect(at(x, hubY - 2, z + radius)).toBe(Block.GlassTower);
    expect(at(x, hubY - 3, z + radius)).toBe(Block.NeonPink);
    for (const dx of [-2, 2]) for (const direction of [-1, 1]) {
      expect(at(x + dx, 2, z + direction * (radius - 1))).toBe(Block.DarkSteel);
    }
  });

  it('builds a Meiji hall with brickwork, white bands, arched windows and two slate domes', () => {
    const { minX, maxZ, domeX, domeZ, top } = HERITAGE_HALL;
    const front = maxZ - 3;
    expect([Block.TowerRed, Block.ToriiVermilion]).toContain(at(minX + 6, 8, front));
    expect(at(minX + 6, 7, front)).toBe(Block.PlasterWhite);
    expect(at(minX + 6, 5, front)).toBe(Block.WarmWindow);
    expect(at(minX + 7, 6, front)).toBe(Block.WarmWindow);
    expect(at(minX + 6, 6, front)).not.toBe(Block.WarmWindow);
    for (const x of domeX) {
      expect(at(x, top - 3, domeZ)).toBe(Block.RoofTile);
      expect(at(x + 2, top - 3, domeZ)).toBe(Block.DarkSteel);
      expect(at(x, top, domeZ)).toBe(Block.NeonGold);
    }
  });

  it('reserves both new sights away from the avenues, secondary streets, viaduct and landmark districts', () => {
    const restricted = [...SECONDARY_STREETS, ...Object.values(DISTRICTS).flat(), RIVER.taikobashi];
    for (const sight of [FERRIS_WHEEL, HERITAGE_HALL]) {
      expect(sight.minZ).toBeGreaterThan(VIADUCT.maxZ);
      expect(sight.maxX < AVENUE.min || sight.minX > AVENUE.max).toBe(true);
      expect(sight.maxZ < AVENUE.min || sight.minZ > AVENUE.max).toBe(true);
      for (const area of restricted) {
        const separated = sight.maxX < area.minX || sight.minX > area.maxX
          || sight.maxZ < area.minZ || sight.minZ > area.maxZ;
        expect(separated).toBe(true);
      }
    }
  });

  it.each([
    { name: 'Far West', minX: 2, maxX: 20, minZ: 40, maxZ: 90 },
    { name: 'Northwest', minX: 35, maxX: 85, minZ: 115, maxZ: 129 },
    { name: 'Asakusa north', minX: 177, maxX: 249, minZ: 25, maxZ: 37 },
    { name: 'Asakusa south', minX: 177, maxX: 249, minZ: 122, maxZ: 132 },
    { name: 'South-Central Shitamachi', minX: 160, maxX: 192, minZ: 244, maxZ: 282 },
  ])('covers at least 20% of $name with buildings or vegetation reaching y = 6', ({ minX, maxX, minZ, maxZ }) => {
    let tall = 0;
    for (let z = minZ; z <= maxZ; z++) for (let x = minX; x <= maxX; x++) {
      if (hasAboveGroundBlock(x, z, 6)) tall++;
    }
    expect(tall / ((maxX - minX + 1) * (maxZ - minZ + 1))).toBeGreaterThanOrEqual(0.2);
  });

  it('keeps buildings and planting at y = 13 or below around the sacred and heritage landmarks', () => {
    const landmarks = [SHRINE, ONSEN, HANAMACHI, ALLEY, MATSURI, ASAKUSA, CASTLE, HERITAGE_HALL];
    const buffers = [
      { minX: 0, maxX: 132, minZ: 156, maxZ: 287 },
      { minX: 133, maxX: 195, minZ: 175, maxZ: 287 },
      { minX: 178, maxX: RIVER.bankX, minZ: VIADUCT.maxZ + 1, maxZ: 132 },
      { minX: 196, maxX: RIVER.bankX, minZ: 175, maxZ: 287 },
    ];
    for (const { minX, maxX, minZ, maxZ } of buffers) {
      const encroachments: [number, number][] = [];
      for (let z = minZ; z <= maxZ; z++) for (let x = minX; x <= maxX; x++) {
        if (!landmarks.some((area) => contains(area, x, z)) && hasAboveGroundBlock(x, z, 14)) encroachments.push([x, z]);
      }
      expect(encroachments).toEqual([]);
    }
    const groveTrees = [SHRINE.minX + 3, SHRINE.maxX - 3].flatMap((x) =>
      Array.from({ length: 8 }, (_, i) => at(x, 10, SHRINE.minZ + 4 + i * 5)));
    expect(groveTrees.filter((block) => block === Block.BambooGreen || block === Block.Grass).length).toBeGreaterThanOrEqual(12);
  });

  it.each([
    { name: 'north promenade', minZ: 25, maxZ: 130, minRoof: 6, maxRoof: 10, minMidriseShare: 0 },
    { name: 'central riverwalk', minZ: 157, maxZ: 193, minRoof: 18, maxRoof: 28, minMidriseShare: 0.5 },
    { name: 'south boatman quarter', minZ: 209, maxZ: 286, minRoof: 6, maxRoof: 12, minMidriseShare: 0 },
  ])('keeps the intended skyline at the Sumida $name', ({ minZ, maxZ, minRoof, maxRoof, minMidriseShare }) => {
    let columns = 0;
    let roofs = 0;
    let midrise = 0;
    let peak = 0;
    for (let z = minZ; z <= maxZ; z++) for (let x = 280; x <= 285; x++) {
      if (contains(FERRIS_WHEEL, x, z)) continue;
      columns++;
      for (let y = WORLD_DIMENSIONS.height - 1; y >= 2; y--) {
        if (at(x, y, z) === Block.Air) continue;
        peak = Math.max(peak, y);
        if (y >= 6) roofs++;
        if (y >= 16) midrise++;
        break;
      }
    }
    expect(peak).toBeGreaterThanOrEqual(minRoof);
    expect(peak).toBeLessThanOrEqual(maxRoof);
    expect(roofs / columns).toBeGreaterThanOrEqual(0.2);
    expect(midrise / columns).toBeGreaterThanOrEqual(minMidriseShare);
  });

  it('round-trips the whole world at more than 8× RLE compression', () => {
    const encoded: Uint8Array = encodeRLE(world);
    const decoded: Uint8Array = decodeRLE(encoded, WORLD_VOLUME);
    expect(decoded.length).toBe(world.length);
    expect(decoded.every((block, position) => block === world[position])).toBe(true);
    expect(world.byteLength / encoded.byteLength).toBeGreaterThan(8);
  });
});

describe('RLE', () => {
  it('handles empty input and splits runs that exceed 16 bits', () => {
    expect(decodeRLE(encodeRLE(new Uint8Array()), 0)).toHaveLength(0);
    const run: Uint8Array = new Uint8Array(65_540).fill(Block.ShojiWall);
    const encoded: Uint8Array = encodeRLE(run);
    expect([...encoded]).toEqual([255, 255, Block.ShojiWall, 5, 0, Block.ShojiWall]);
    expect(decodeRLE(encoded, run.length).every((block) => block === Block.ShojiWall)).toBe(true);
  });

  it('rejects incomplete records, zero runs, and size mismatches', () => {
    expect(() => decodeRLE(Uint8Array.of(1, 0))).toThrow();
    expect(() => decodeRLE(Uint8Array.of(0, 0, 1))).toThrow();
    expect(() => decodeRLE(Uint8Array.of(1, 0, 1), 2)).toThrow();
    expect(() => decodeRLE(Uint8Array.of(2, 0, 1), 1)).toThrow();
  });
});
