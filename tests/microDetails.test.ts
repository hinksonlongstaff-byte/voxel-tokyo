import { BufferGeometry, DataTexture, Mesh, MeshBasicMaterial, MeshStandardMaterial, RedFormat, UnsignedByteType } from 'three';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createMicroCity, EDIT_MASK_WIDTH } from '../client/microDetails.js';
import type { MicroCityLayer } from '../client/microDetails.js';
import { buildChunkMeshes, disposeChunk } from '../client/voxelMesher.js';
import { Block } from '../shared/blocks.js';
import type { BlockId } from '../shared/blocks.js';
import {
  ASAKUSA, AVENUE, CASTLE, generateTokyoWorld, MATSURI, ONSEN, ONSEN_BAMBOO, readVoxel,
  RIVER, SHRINE, taikobashiHeight, TOWER, voxelIndex, WORLD_VOLUME,
} from '../shared/tokyoWorld.js';

describe('V4 micro city', () => {
  const world: Uint8Array = generateTokyoWorld();
  let city: MicroCityLayer;

  beforeAll(() => { city = createMicroCity(world); });
  afterAll(() => { city?.dispose(); });

  it('builds one non-empty mesh per material layer with no DOM or renderer', () => {
    expect(city.root.children.map((mesh) => mesh.name)).toEqual(['opaque', 'glass', 'emissive']);
    let triangles = 0;
    for (const mesh of city.root.children) {
      expect(mesh).toBeInstanceOf(Mesh);
      if (!(mesh instanceof Mesh)) continue;
      expect(mesh.geometry).toBeInstanceOf(BufferGeometry);
      expect(mesh.geometry.getAttribute('position').count).toBeGreaterThan(0);
      const count = mesh.geometry.getIndex()?.count ?? 0;
      expect(count).toBeGreaterThan(0);
      triangles += count / 3;
      expect(mesh.castShadow).toBe(mesh.name === 'opaque');
    }
    expect(triangles).toBeLessThan(750_000);
  });

  it('masks coarse landmark parts and checks the original block ID', () => {
    const { x, z, mainDeckY, top } = TOWER;
    const { bridge } = RIVER;
    const replaced = [
      [x, top, z, Block.TowerRed],
      [x + 8, mainDeckY + 1, z, Block.WarmWindow],
      [SHRINE.x - 4, 5, SHRINE.gates[0], Block.ToriiVermilion],
      [SHRINE.x - 8, 4, SHRINE.lanterns[0], Block.WarmWindow],
      [ASAKUSA.axisX, 8, ASAKUSA.gateZ, Block.LanternRed],
      [ASAKUSA.axisX, ASAKUSA.tiers[0].eave, ASAKUSA.pagodaZ + ASAKUSA.tiers[0].radius + 2, Block.RoofTile],
      [MATSURI.x, 8, MATSURI.z, Block.Wood],
      [MATSURI.stallX[0], 6, MATSURI.stallZ[0], Block.PlasterWhite],
      [ONSEN.entrance.x, 6, ONSEN.entrance.z + 2, Block.BannerCrimson],
      [ONSEN_BAMBOO[0][0], 3, ONSEN_BAMBOO[0][1], Block.BambooGreen],
      [CASTLE.x, CASTLE.tiers[0].eave, CASTLE.z + CASTLE.tiers[0].radius + 2, Block.RoofTile],
      [RIVER.taikobashi.minX, Math.round(taikobashiHeight(RIVER.taikobashi.minX)) + 1, RIVER.taikobashi.minZ, Block.ToriiVermilion],
      [RIVER.bankX - 1, 8, RIVER.streamerPosts[0], Block.Wood],
      [bridge.archStartX, bridge.deckY + 1, bridge.minZ + 1, Block.TowerWhite],
    ] as const;
    for (const [bx, by, bz, block] of replaced) {
      expect(readVoxel(world, bx, by, bz)).toBe(block);
      expect(city.isHiddenByMicro(bx, by, bz, block)).toBe(true);
      expect(city.isHiddenByMicro(bx, by, bz, Block.NeonPink)).toBe(false);
    }
  });

  it('keeps streets, shrine park ground, and the koi bridge in the chunk meshes', () => {
    const preserved = [
      [AVENUE.min, 1, AVENUE.center, Block.Asphalt],
      [AVENUE.min, 1, AVENUE.nearCrosswalk, Block.CrosswalkWhite],
      [RIVER.minX, RIVER.bridge.deckY, AVENUE.center, Block.Asphalt],
      [SHRINE.minX, 1, SHRINE.minZ, Block.Grass],
      [SHRINE.pond.x, 4, SHRINE.pond.z, Block.Wood],
      [ONSEN.pool.x, ONSEN.pool.waterY, ONSEN.pool.z, Block.OnsenTeal],
      [CASTLE.x, 13, CASTLE.z + CASTLE.tiers[0].radius, Block.PlasterWhite],
    ] as const;
    for (const [x, y, z, block] of preserved) {
      expect(readVoxel(world, x, y, z)).toBe(block);
      expect(city.isHiddenByMicro(x, y, z, block)).toBe(false);
    }
  });

  it('packs edits into the same 2D texture in the color and depth passes', () => {
    type CompileParams = Parameters<MeshStandardMaterial['onBeforeCompile']>;
    const mesh = city.root.getObjectByName('opaque') as Mesh<BufferGeometry, MeshStandardMaterial>;
    function compile(material: MeshStandardMaterial | NonNullable<typeof mesh.customDepthMaterial>): CompileParams[0] {
      const source = '#include <common>\n#include <clipping_planes_fragment>';
      const shader = { uniforms: {}, vertexShader: '#include <common>\n#include <begin_vertex>', fragmentShader: source } as CompileParams[0];
      material.onBeforeCompile(shader, {} as CompileParams[1]);
      expect(shader.fragmentShader).toContain('sampler2D microEdits');
      expect(shader.fragmentShader).toContain('cell.x + 288 * (cell.z + 288 * cell.y)');
      expect(shader.fragmentShader).toContain('ivec2(idx & 2047, idx >> 11)');
      expect(shader.fragmentShader).toContain('texelFetch(microEdits, uv, 0).r > 0.5');
      return shader;
    }
    const colorPass = compile(mesh.material);
    const depth = mesh.customDepthMaterial;
    expect(depth).toBeDefined();
    if (!depth) return;
    const texture: unknown = colorPass.uniforms.microEdits.value;
    expect(compile(depth).uniforms.microEdits.value).toBe(texture);
    expect(texture).toBeInstanceOf(DataTexture);
    if (!(texture instanceof DataTexture)) return;
    expect(texture.format).toBe(RedFormat);
    expect(texture.type).toBe(UnsignedByteType);
    expect(texture.image.width).toBe(EDIT_MASK_WIDTH);
    expect(texture.image.height).toBe(Math.ceil(WORLD_VOLUME / EDIT_MASK_WIDTH));
    const bytes: Uint8Array = texture.image.data as Uint8Array;
    const index = voxelIndex(TOWER.x, TOWER.top, TOWER.z);
    expect(bytes[index]).toBe(0);
    expect(city.updateEdit(index, Block.NeonPink)).toBe(true);
    expect(bytes[index]).toBe(255);
    expect(city.updateEdit(index, Block.NeonPink)).toBe(false);
    expect(city.updateEdit(index, Block.TowerRed)).toBe(true);
    expect(bytes[index]).toBe(0);
    expect(world[index]).toBe(Block.TowerRed);
  });
});

it('meshes lowered surfaces, curb strips, and the two depths of window relief', () => {
  const world: Uint8Array = new Uint8Array(WORLD_VOLUME);
  const put = (x: number, y: number, z: number, block: BlockId): void => { world[voxelIndex(x, y, z)] = block; };
  put(2, 1, 2, Block.Asphalt);
  put(3, 1, 2, Block.SidewalkTile);
  put(5, 1, 2, Block.Water);
  put(10, 1, 2, Block.OnsenTeal);
  put(14, 79, 14, Block.PlasterWhite);
  put(7, 4, 7, Block.WarmWindow);
  const materials = { opaque: new MeshStandardMaterial(), transparent: new MeshStandardMaterial(), emissive: new MeshBasicMaterial() };
  const chunk = buildChunkMeshes(world, 0, 0, materials);
  try {
    const hasVertex = (meshIndex: number, x: number, y: number, z: number): boolean => {
      const mesh = chunk.children[meshIndex];
      if (!(mesh instanceof Mesh)) return false;
      const positions = mesh.geometry.getAttribute('position');
      for (let i = 0; i < positions.count; i++) {
        if (Math.abs(positions.getX(i) - x) < 1e-5 && Math.abs(positions.getY(i) - y) < 1e-5
          && Math.abs(positions.getZ(i) - z) < 1e-5) return true;
      }
      return false;
    };
    expect(hasVertex(0, 2, 1.86, 2)).toBe(true);
    expect(hasVertex(0, 3, 1.86, 2)).toBe(true);
    expect(hasVertex(0, 3, 2, 2)).toBe(true);
    expect(hasVertex(1, 5, 1.82, 2)).toBe(true);
    expect(hasVertex(1, 10, 1.82, 2)).toBe(true);
    expect(hasVertex(0, 14, 80, 14)).toBe(true);
    expect(hasVertex(0, 8.12, 4, 8)).toBe(true);
    expect(hasVertex(2, 7.89, 4.12, 7.1)).toBe(true);
    expect(hasVertex(2, 7.1, 4.12, 7.11)).toBe(true);
  } finally {
    disposeChunk(chunk);
    for (const material of Object.values(materials)) material.dispose();
  }
});
