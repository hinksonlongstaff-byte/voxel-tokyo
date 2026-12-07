import { once } from 'node:events';
import { mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { WebSocket } from 'ws';
import type { RawData } from 'ws';
import { createTokyoServer } from '../server/index.js';
import type { TokyoServer } from '../server/index.js';
import { WorldStore } from '../server/worldStore.js';
import { Block } from '../shared/blocks.js';
import { DEFAULT_ATMOSPHERE, decodeRLE, encodeRLE } from '../shared/protocol.js';
import type { Atmosphere, ClientMessage, ServerMessage, ServerStats } from '../shared/protocol.js';
import { generateTokyoWorld, voxelIndex, WORLD_DIMENSIONS, WORLD_VOLUME } from '../shared/tokyoWorld.js';

type MessageOf<T extends ServerMessage['type']> = Extract<ServerMessage, { type: T }>;

function waitFor<T extends ServerMessage['type']>(socket: WebSocket, type: T, match: (message: MessageOf<T>) => boolean = () => true): Promise<MessageOf<T>> {
  return new Promise((resolve, reject) => {
    const closed = (): void => {
      cleanup();
      reject(new Error(`Socket closed before ${type}`));
    };
    const listener = (raw: RawData): void => {
      const message = JSON.parse(raw.toString()) as ServerMessage;
      if (message.type !== type || !match(message as MessageOf<T>)) return;
      cleanup();
      resolve(message as MessageOf<T>);
    };
    const timeout = setTimeout(() => {
      cleanup();
      reject(new Error(`Timed out waiting for ${type}`));
    }, 3_000);
    function cleanup(): void {
      clearTimeout(timeout);
      socket.off('message', listener);
      socket.off('close', closed);
    }
    socket.on('message', listener);
    socket.on('close', closed);
  });
}

function send(socket: WebSocket, message: ClientMessage): void {
  socket.send(JSON.stringify(message));
}

describe('Tokyo multiplayer server', () => {
  let server: TokyoServer | undefined;
  let origin: string;

  beforeEach(async () => {
    server = await createTokyoServer({ host: '127.0.0.1', port: 0, savePath: null });
    origin = `http://127.0.0.1:${server.port}`;
  });

  afterEach(async () => {
    await server?.close();
    server = undefined;
  });

  async function visit(name: string): Promise<{ socket: WebSocket; welcome: MessageOf<'welcome'> }> {
    const socket = new WebSocket(`${origin.replace('http:', 'ws:')}/ws`);
    await once(socket, 'open');
    const snapshot = waitFor(socket, 'welcome');
    send(socket, { type: 'join', name });
    return { socket, welcome: await snapshot };
  }

  async function stats(): Promise<ServerStats> {
    const response = await fetch(`${origin}/api/stats`);
    expect(response.status).toBe(200);
    return await response.json() as ServerStats;
  }

  it('serves health and world statistics', async () => {
    const health = await fetch(`${origin}/api/health`);
    expect(health.status).toBe(200);
    expect(await health.json()).toEqual({ status: 'ok', service: 'voxel-tokyo' });

    const metrics = await stats();
    expect(metrics).toMatchObject({ online: 0, dimensions: WORLD_DIMENSIONS, rawBytes: WORLD_VOLUME, totalBlockEdits: 0, ...DEFAULT_ATMOSPHERE });
    expect(metrics.compressionRatio).toBeGreaterThan(8);
    expect(metrics.compressedBytes).toBeLessThan(metrics.rawBytes);
  });

  it('synchronizes two real visitors, edits, atmosphere, chat, and RTT', async () => {
    const first = await visit('葵');
    const second = await visit('静');
    expect(first.welcome.id).not.toBe(second.welcome.id);
    expect(second.welcome.players.map((player) => player.name)).toEqual(['葵', '静']);
    expect(second.welcome.atmosphere).toEqual(DEFAULT_ATMOSPHERE);
    expect(second.welcome.metrics).toMatchObject({ dimensions: WORLD_DIMENSIONS, rawBytes: WORLD_VOLUME, totalBlockEdits: 0 });
    expect(first.welcome.world).toBe(second.welcome.world);
    const compressed: Uint8Array = Buffer.from(second.welcome.world, 'base64');
    expect(compressed.length).toBe(second.welcome.metrics.compressedBytes);
    const restored: Uint8Array = decodeRLE(compressed, WORLD_VOLUME);
    const original: Uint8Array = generateTokyoWorld();
    expect(restored.every((block, index) => block === original[index])).toBe(true);

    const pose = { x: 90.25, y: 2, z: 65.75, yaw: 0, mode: 'explore' } as const;
    const movement = waitFor(second.socket, 'players_delta', (message) => message.players.some((player) => player.id === first.welcome.id && player.x === pose.x));
    send(first.socket, { type: 'move', pose });
    expect((await movement).players).toContainEqual(expect.objectContaining({ id: first.welcome.id, ...pose }));

    const position = { x: WORLD_DIMENSIONS.width - 1, y: WORLD_DIMENSIONS.height - 1, z: WORLD_DIMENSIONS.depth - 1 };
    const blockId = Block.BannerCrimson;
    const updates = Promise.all([waitFor(first.socket, 'block_update'), waitFor(second.socket, 'block_update')]);
    send(first.socket, { type: 'block_set', ...position, blockId });
    const update = { type: 'block_update', ...position, blockId };
    expect(await updates).toEqual([update, update]);

    for (const outside of [
      { ...position, x: -1 }, { ...position, x: WORLD_DIMENSIONS.width },
      { ...position, y: WORLD_DIMENSIONS.height }, { ...position, z: WORLD_DIMENSIONS.depth },
    ]) {
      const outOfBounds = waitFor(first.socket, 'block_rejected');
      send(first.socket, { type: 'block_set', ...outside, blockId });
      expect(await outOfBounds).toMatchObject({ ...outside, reason: 'out_of_bounds' });
    }
    const unknownBlock = waitFor(first.socket, 'block_rejected');
    send(first.socket, { type: 'block_set', ...position, blockId: 255 });
    expect(await unknownBlock).toMatchObject({ reason: 'invalid_block' });

    const changes = Promise.all([waitFor(first.socket, 'atmosphere_update'), waitFor(second.socket, 'atmosphere_update')]);
    send(second.socket, { type: 'atmosphere_set', timeOfDay: 'dusk', weather: 'rain' });
    for (const change of await changes) expect(change).toEqual({ type: 'atmosphere_update', timeOfDay: 'dusk', weather: 'rain' });
    expect(await stats()).toMatchObject({ online: 2, totalBlockEdits: 1, timeOfDay: 'dusk', weather: 'rain' });

    const messages = Promise.all([waitFor(first.socket, 'chat'), waitFor(second.socket, 'chat')]);
    send(first.socket, { type: 'chat', text: '涩谷见！' });
    for (const message of await messages) expect(message).toMatchObject({ from: '葵', text: '涩谷见！' });

    const pong = waitFor(second.socket, 'pong');
    send(second.socket, { type: 'ping', sentAt: 1234.5 });
    expect(await pong).toEqual({ type: 'pong', sentAt: 1234.5 });
    const controlPong = once(first.socket, 'pong');
    first.socket.ping('voxel-v2');
    const [payload]: unknown[] = await controlPong;
    expect(payload).toEqual(Buffer.from('voxel-v2'));

    const departure = waitFor(first.socket, 'players_delta', (message) => message.removed.includes(second.welcome.id));
    second.socket.close();
    expect((await departure).removed).toContain(second.welcome.id);
    expect((await stats()).online).toBe(1);
  }, 12_000);

  it('applies slash commands and resends the original city on reset', async () => {
    const first = await visit('葵');
    const second = await visit('静');
    const position = { x: 64, y: 74, z: 64 };
    const edited = waitFor(second.socket, 'block_update');
    send(first.socket, { type: 'block_set', ...position, blockId: Block.NeonPink });
    await edited;

    const day = waitFor(second.socket, 'atmosphere_update');
    send(first.socket, { type: 'chat', text: '/time day' });
    expect(await day).toMatchObject({ timeOfDay: 'day', weather: 'sakura' });

    const reset = Promise.all([waitFor(first.socket, 'welcome'), waitFor(second.socket, 'welcome')]);
    send(second.socket, { type: 'chat', text: '/reset' });
    for (const snapshot of await reset) {
      const world: Uint8Array = decodeRLE(Buffer.from(snapshot.world, 'base64'), WORLD_VOLUME);
      expect(world[voxelIndex(position.x, position.y, position.z)]).toBe(Block.Air);
      expect(snapshot.metrics.totalBlockEdits).toBe(0);
      expect(snapshot.atmosphere).toEqual(DEFAULT_ATMOSPHERE);
    }
  });
});

describe('WorldStore', () => {
  it('rate-limits bursts per editor and accepts an edit after tokens refill', async () => {
    const world = await WorldStore.open();
    const position = { x: 126, y: 79, z: 126 };
    for (let i = 0; i < 16; i++) {
      const blockId = i % 2 ? Block.Air : Block.NeonPink;
      expect(world.trySetBlock('first', position, blockId, 0)).toEqual({ ok: true, changed: true });
    }
    expect(world.trySetBlock('first', position, Block.NeonPink, 0)).toEqual({ ok: false, reason: 'rate_limited' });
    expect(world.trySetBlock('second', position, Block.NeonCyan, 0)).toEqual({ ok: true, changed: true });
    expect(world.trySetBlock('first', position, Block.NeonPink, 100)).toEqual({ ok: true, changed: true });
    await world.close();
  });

  it('persists accepted edits and atmosphere and restores them from disk', async () => {
    const directory = await mkdtemp(join(tmpdir(), 'voxel-tokyo-'));
    try {
      const savePath = join(directory, 'world.json');
      const world = await WorldStore.open(savePath);
      const before = world.getWorldSnapshot();
      const position = { x: 121, y: 63, z: 90 };
      expect(world.trySetBlock('visitor', position, Block.ShojiWall)).toEqual({ ok: true, changed: true });
      expect(world.getWorldSnapshot()).not.toBe(before);
      world.setAtmosphere({ timeOfDay: 'day', weather: 'clear' });
      await world.close();
      const saved: unknown = JSON.parse(await readFile(savePath, 'utf8'));
      expect(saved).toMatchObject({ version: 6, dimensions: WORLD_DIMENSIONS });

      const restored = await WorldStore.open(savePath);
      const grid: Uint8Array = decodeRLE(Buffer.from(restored.getWorldSnapshot(), 'base64'), WORLD_VOLUME);
      expect(grid[voxelIndex(position.x, position.y, position.z)]).toBe(Block.ShojiWall);
      expect(restored.atmosphere).toEqual({ timeOfDay: 'day', weather: 'clear' });
      expect(restored.metrics.totalBlockEdits).toBe(1);
      await restored.close();
    } finally {
      await rm(directory, { recursive: true, force: true });
    }
  });

  const v2Dimensions = { width: 128, height: 80, depth: 128 };
  const v1Volume = 64 * 48 * 64;
  const v2Volume = v2Dimensions.width * v2Dimensions.height * v2Dimensions.depth;

  it.each([
    { name: 'legacy v1', version: 1, dimensions: undefined, length: v1Volume, legacy: true, reason: 'save version 1' },
    { name: 'legacy v2', version: 2, dimensions: v2Dimensions, length: v2Volume, legacy: true, reason: 'save version 2' },
    { name: 'legacy v3', version: 3, dimensions: WORLD_DIMENSIONS, length: WORLD_VOLUME, legacy: true, reason: 'save version 3' },
    { name: 'legacy v4', version: 4, dimensions: WORLD_DIMENSIONS, length: WORLD_VOLUME, legacy: true, reason: 'save version 4' },
    { name: 'legacy v5', version: 5, dimensions: WORLD_DIMENSIONS, length: WORLD_VOLUME, legacy: true, reason: 'save version 5' },
    { name: 'wrong dimensions', version: 6, dimensions: v2Dimensions, length: WORLD_VOLUME, legacy: false, reason: 'save dimensions differ' },
    { name: 'short grid', version: 6, dimensions: WORLD_DIMENSIONS, length: v1Volume, legacy: false, reason: 'RLE output length mismatch' },
    { name: 'oversized grid', version: 6, dimensions: WORLD_DIMENSIONS, length: WORLD_VOLUME + 1, legacy: false, reason: 'RLE output exceeds' },
  ])('regenerates and schedules an overwrite for a $name save', async ({ version, dimensions, length, legacy, reason }) => {
    const directory = await mkdtemp(join(tmpdir(), 'voxel-tokyo-v4-'));
    const warning = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    try {
      const savePath = join(directory, 'world.json');
      const fixture: Uint8Array = new Uint8Array(length).fill(Block.Asphalt);
      const originalAtmosphere: Atmosphere = { timeOfDay: 'day', weather: 'clear' };
      const originalSave = JSON.stringify({
        version, dimensions, world: Buffer.from(encodeRLE(fixture)).toString('base64'),
        totalBlockEdits: 9, atmosphere: originalAtmosphere,
      });
      await writeFile(savePath, originalSave);

      const store = await WorldStore.open(savePath);
      try {
        const snapshot = store.getWorldSnapshot();
        const voxels: Uint8Array = decodeRLE(Buffer.from(snapshot, 'base64'), WORLD_VOLUME);
        const initial: Uint8Array = generateTokyoWorld();
        expect(voxels.every((block, index) => block === initial[index])).toBe(true);
        expect(store.metrics).toMatchObject({ dimensions: WORLD_DIMENSIONS, totalBlockEdits: 0 });
        const atmosphere = legacy ? originalAtmosphere : DEFAULT_ATMOSPHERE;
        expect(store.atmosphere).toEqual(atmosphere);
        expect(warning).toHaveBeenCalledWith(expect.stringContaining(reason));
        const backups = (await readdir(directory)).filter((name) => name.endsWith('.bak'));
        expect(backups).toHaveLength(legacy ? 1 : 0);
        if (legacy) {
          expect(backups[0]).toContain(`world.json.v${version}.`);
          expect(await readFile(join(directory, backups[0]), 'utf8')).toBe(originalSave);
        }
        await vi.waitFor(async () => {
          const replaced: unknown = JSON.parse(await readFile(savePath, 'utf8'));
          expect(replaced).toMatchObject({ version: 6, dimensions: WORLD_DIMENSIONS, world: snapshot, totalBlockEdits: 0, atmosphere });
        }, { timeout: 3_000 });
      } finally {
        await store.close();
      }
    } finally {
      warning.mockRestore();
      await rm(directory, { recursive: true, force: true });
    }
  });
});
