import { createHash, randomUUID } from 'node:crypto';
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { performance } from 'node:perf_hooks';
import { isBlockId } from '../shared/blocks.js';
import { DEFAULT_ATMOSPHERE, decodeRLE, encodeRLE, isRecord, isTimeOfDay, isWeather } from '../shared/protocol.js';
import type { Atmosphere, BlockRejection, WorldMetrics } from '../shared/protocol.js';
import { generateTokyoWorld, isInsideWorld, voxelIndex, WORLD_DIMENSIONS, WORLD_VOLUME } from '../shared/tokyoWorld.js';
import type { VoxelPosition } from '../shared/tokyoWorld.js';

const EDITS_PER_SECOND = 10;
const EDIT_BURST = 16;
const SAVE_DELAY_MS = 650;
const SAVE_VERSION = 6;

interface EditAllowance {
  tokens: number;
  updatedAt: number;
}

type EditResult = { ok: true; changed: boolean } | { ok: false; reason: BlockRejection };

export class WorldStore {
  private compressed: Uint8Array | null = null;
  private snapshot: string | null = null;
  private currentAtmosphere: Atmosphere = { ...DEFAULT_ATMOSPHERE };
  private totalBlockEdits = 0;
  private readonly editAllowances = new Map<string, EditAllowance>();
  private saveTimer: ReturnType<typeof setTimeout> | undefined;
  private saveQueue: Promise<void> = Promise.resolve();
  private revision = 0;
  private savedRevision = 0;
  private closing = false;

  private constructor(private readonly savePath: string | null, private voxels: Uint8Array) {}

  static async open(savePath: string | null = null): Promise<WorldStore> {
    if (savePath === null) return new WorldStore(null, generateTokyoWorld());
    const path = resolve(savePath);

    let data: string;
    try {
      data = await readFile(path, 'utf8');
    } catch (error) {
      if (isRecord(error) && error.code === 'ENOENT') return new WorldStore(path, generateTokyoWorld());
      throw error;
    }

    function regenerate(reason: string, atmosphere?: Atmosphere): WorldStore {
      console.warn(`Regenerating Tokyo world at ${path} (${reason})`);
      const store = new WorldStore(path, generateTokyoWorld());
      if (atmosphere) store.currentAtmosphere = atmosphere;
      store.markChanged();
      return store;
    }

    try {
      const saved: unknown = JSON.parse(data);
      if (!isRecord(saved)) throw new Error('Invalid save metadata');
      if (typeof saved.version === 'number' && Number.isInteger(saved.version) && saved.version >= 1 && saved.version < SAVE_VERSION) {
        // Archive legacy edits before regenerating the city with new terrain and buildings.
        const digest = createHash('sha256').update(data).digest('hex');
        const backup = `${path}.v${saved.version}.${digest.slice(0, 12)}.bak`;
        try {
          await writeFile(backup, data, { flag: 'wx', flush: true });
        } catch (error) {
          if (!isRecord(error) || error.code !== 'EEXIST' || await readFile(backup, 'utf8') !== data) throw error;
        }
        const previousAtmosphere = saved.atmosphere;
        const atmosphere = isRecord(previousAtmosphere) && isTimeOfDay(previousAtmosphere.timeOfDay)
          && isWeather(previousAtmosphere.weather)
          ? { timeOfDay: previousAtmosphere.timeOfDay, weather: previousAtmosphere.weather } : undefined;
        return regenerate(`save version ${saved.version}, expected ${SAVE_VERSION}; archived at ${backup}`, atmosphere);
      }
      if (saved.version !== SAVE_VERSION) throw new Error('Unsupported save version');
      const dimensions = saved.dimensions;
      if (!isRecord(dimensions) || dimensions.width !== WORLD_DIMENSIONS.width
        || dimensions.height !== WORLD_DIMENSIONS.height || dimensions.depth !== WORLD_DIMENSIONS.depth) {
        return regenerate(`save dimensions differ from V${SAVE_VERSION}`);
      }
      if (typeof saved.world !== 'string'
        || typeof saved.totalBlockEdits !== 'number' || !Number.isSafeInteger(saved.totalBlockEdits)
        || saved.totalBlockEdits < 0 || !isRecord(saved.atmosphere)
        || !isTimeOfDay(saved.atmosphere.timeOfDay) || !isWeather(saved.atmosphere.weather)) {
        throw new Error('Invalid save metadata');
      }
      let voxels: Uint8Array;
      try {
        voxels = decodeRLE(Buffer.from(saved.world, 'base64'), WORLD_VOLUME);
      } catch (error) {
        if (error instanceof RangeError) return regenerate(error.message);
        throw error;
      }
      if (voxels.some((id) => !isBlockId(id))) throw new Error('Unknown block ID in save');

      const store = new WorldStore(path, voxels);
      store.currentAtmosphere = { timeOfDay: saved.atmosphere.timeOfDay, weather: saved.atmosphere.weather };
      store.totalBlockEdits = saved.totalBlockEdits;
      return store;
    } catch (error) {
      throw new Error(`Unable to load Tokyo world from ${path}`, { cause: error });
    }
  }

  get atmosphere(): Atmosphere {
    return { ...this.currentAtmosphere };
  }

  get metrics(): WorldMetrics {
    const compressedBytes = this.getCompressed().byteLength;
    return {
      dimensions: WORLD_DIMENSIONS,
      rawBytes: WORLD_VOLUME,
      compressedBytes,
      compressionRatio: WORLD_VOLUME / compressedBytes,
      totalBlockEdits: this.totalBlockEdits,
    };
  }

  getWorldSnapshot(): string {
    this.snapshot ??= Buffer.from(this.getCompressed()).toString('base64');
    return this.snapshot;
  }

  trySetBlock(editor: string, { x, y, z }: VoxelPosition, blockId: number, now = performance.now()): EditResult {
    if (!isInsideWorld(x, y, z)) return { ok: false, reason: 'out_of_bounds' };
    if (!isBlockId(blockId)) return { ok: false, reason: 'invalid_block' };
    const index = voxelIndex(x, y, z);
    if (this.voxels[index] === blockId) return { ok: true, changed: false };
    if (!this.takeEditToken(editor, now)) return { ok: false, reason: 'rate_limited' };

    this.voxels[index] = blockId;
    this.totalBlockEdits++;
    this.worldChanged();
    return { ok: true, changed: true };
  }

  forgetEditor(editor: string): void {
    this.editAllowances.delete(editor);
  }

  setAtmosphere({ timeOfDay, weather }: Partial<Atmosphere>): boolean {
    const next = {
      timeOfDay: timeOfDay ?? this.currentAtmosphere.timeOfDay,
      weather: weather ?? this.currentAtmosphere.weather,
    };
    if (next.timeOfDay === this.currentAtmosphere.timeOfDay && next.weather === this.currentAtmosphere.weather) return false;
    this.currentAtmosphere = next;
    this.markChanged();
    return true;
  }

  reset(): void {
    this.voxels = generateTokyoWorld();
    this.totalBlockEdits = 0;
    this.currentAtmosphere = { ...DEFAULT_ATMOSPHERE };
    this.worldChanged();
  }

  async close(): Promise<void> {
    this.closing = true;
    if (this.saveTimer !== undefined) clearTimeout(this.saveTimer);
    this.saveTimer = undefined;
    await this.flush();
  }

  private getCompressed(): Uint8Array {
    this.compressed ??= encodeRLE(this.voxels);
    return this.compressed;
  }

  private takeEditToken(editor: string, now: number): boolean {
    const allowance = this.editAllowances.get(editor) ?? { tokens: EDIT_BURST, updatedAt: now };
    const elapsed = Math.max(0, now - allowance.updatedAt);
    allowance.tokens = Math.min(EDIT_BURST, allowance.tokens + elapsed * EDITS_PER_SECOND / 1000);
    allowance.updatedAt = now;
    this.editAllowances.set(editor, allowance);
    if (allowance.tokens < 1) return false;
    allowance.tokens--;
    return true;
  }

  private worldChanged(): void {
    this.compressed = null;
    this.snapshot = null;
    this.markChanged();
  }

  private markChanged(): void {
    this.revision++;
    this.scheduleSave();
  }

  private scheduleSave(): void {
    if (!this.savePath || this.closing || this.saveTimer !== undefined) return;
    this.saveTimer = setTimeout(() => {
      this.saveTimer = undefined;
      void this.flush().catch((error: unknown) => {
        console.error('Unable to save Tokyo world', error);
        this.scheduleSave();
      });
    }, SAVE_DELAY_MS);
    this.saveTimer.unref();
  }

  private flush(): Promise<void> {
    const path = this.savePath;
    if (path === null) return Promise.resolve();
    const write = this.saveQueue.then(async () => {
      if (this.savedRevision === this.revision) return;
      const revision = this.revision;
      const data = JSON.stringify({
        version: SAVE_VERSION,
        dimensions: WORLD_DIMENSIONS,
        world: this.getWorldSnapshot(),
        atmosphere: this.currentAtmosphere,
        totalBlockEdits: this.totalBlockEdits,
      });
      const temporaryPath = `${path}.${randomUUID()}.tmp`;
      await mkdir(dirname(path), { recursive: true });
      try {
        await writeFile(temporaryPath, data, { flag: 'wx', flush: true });
        await rename(temporaryPath, path);
      } catch (error) {
        await rm(temporaryPath, { force: true }).catch(() => undefined);
        throw error;
      }
      this.savedRevision = revision;
    });
    this.saveQueue = write.catch(() => undefined);
    return write;
  }
}
