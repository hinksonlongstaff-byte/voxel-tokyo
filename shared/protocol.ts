import type { VoxelPosition } from './tokyoWorld.js';

export const TIMES_OF_DAY = ['night', 'dusk', 'day'] as const;
export const WEATHERS = ['sakura', 'rain', 'clear'] as const;
export type TimeOfDay = (typeof TIMES_OF_DAY)[number];
export type Weather = (typeof WEATHERS)[number];

export interface Atmosphere {
  timeOfDay: TimeOfDay;
  weather: Weather;
}

export const DEFAULT_ATMOSPHERE: Readonly<Atmosphere> = { timeOfDay: 'night', weather: 'sakura' };
export type CameraMode = 'orbit' | 'explore';

export interface PlayerPose extends VoxelPosition {
  yaw: number;
  mode: CameraMode;
}

export interface PlayerState extends PlayerPose {
  id: string;
  name: string;
  color: number;
}

export interface WorldMetrics {
  dimensions: { width: number; height: number; depth: number };
  rawBytes: number;
  compressedBytes: number;
  compressionRatio: number;
  totalBlockEdits: number;
}

export interface ServerStats extends WorldMetrics, Atmosphere {
  online: number;
}

export type BlockRejection = 'out_of_bounds' | 'invalid_block' | 'rate_limited';

export type ClientMessage =
  | { type: 'join'; name: string }
  | { type: 'move'; pose: PlayerPose }
  | ({ type: 'block_set'; blockId: number } & VoxelPosition)
  | ({ type: 'atmosphere_set' } & Partial<Atmosphere>)
  | { type: 'chat'; text: string }
  | { type: 'ping'; sentAt: number };

export type ServerMessage =
  | { type: 'welcome'; id: string; world: string; atmosphere: Atmosphere; players: PlayerState[]; metrics: WorldMetrics }
  | { type: 'players_delta'; players: PlayerState[]; removed: string[] }
  | ({ type: 'block_update'; blockId: number } & VoxelPosition)
  | ({ type: 'block_rejected'; reason: BlockRejection } & VoxelPosition)
  | ({ type: 'atmosphere_update' } & Atmosphere)
  | { type: 'chat'; from: string; color: number | null; text: string; sentAt: number }
  | { type: 'pong'; sentAt: number };

export function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

export function isTimeOfDay(value: unknown): value is TimeOfDay {
  return value === 'night' || value === 'dusk' || value === 'day';
}

export function isWeather(value: unknown): value is Weather {
  return value === 'sakura' || value === 'rain' || value === 'clear';
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

function isPose(value: unknown): value is PlayerPose {
  return isRecord(value) && isFiniteNumber(value.x) && isFiniteNumber(value.y)
    && isFiniteNumber(value.z) && isFiniteNumber(value.yaw)
    && (value.mode === 'orbit' || value.mode === 'explore');
}

export function parseClientMessage(raw: string): ClientMessage | null {
  let value: unknown;
  try {
    value = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!isRecord(value)) return null;

  switch (value.type) {
    case 'join':
      return typeof value.name === 'string' ? { type: 'join', name: value.name } : null;
    case 'move':
      return isPose(value.pose) ? { type: 'move', pose: value.pose } : null;
    case 'block_set': {
      const { x, y, z, blockId } = value;
      return isFiniteNumber(x) && isFiniteNumber(y) && isFiniteNumber(z) && isFiniteNumber(blockId)
        ? { type: 'block_set', x, y, z, blockId }
        : null;
    }
    case 'atmosphere_set': {
      const { timeOfDay, weather } = value;
      if (timeOfDay !== undefined && !isTimeOfDay(timeOfDay)) return null;
      if (weather !== undefined && !isWeather(weather)) return null;
      if (timeOfDay === undefined && weather === undefined) return null;
      return { type: 'atmosphere_set', timeOfDay, weather };
    }
    case 'chat':
      return typeof value.text === 'string' ? { type: 'chat', text: value.text } : null;
    case 'ping':
      return isFiniteNumber(value.sentAt) ? { type: 'ping', sentAt: value.sentAt } : null;
    default:
      return null;
  }
}

const RLE_RECORD_BYTES = 3;
const MAX_RUN = 0xffff;

/** Each record stores a little-endian 16-bit run length followed by one byte. */
export function encodeRLE(bytes: Uint8Array): Uint8Array {
  const encoded: number[] = [];
  for (let start = 0; start < bytes.length;) {
    const byte = bytes[start];
    let count = 1;
    while (count < MAX_RUN && start + count < bytes.length && bytes[start + count] === byte) count++;
    encoded.push(count & 0xff, count >>> 8, byte);
    start += count;
  }
  return Uint8Array.from(encoded);
}

export function decodeRLE(encoded: Uint8Array, expectedLength?: number): Uint8Array {
  if (encoded.length % RLE_RECORD_BYTES !== 0) throw new Error('Incomplete RLE record');
  if (expectedLength !== undefined && (!Number.isSafeInteger(expectedLength) || expectedLength < 0)) {
    throw new RangeError('Invalid RLE output length');
  }

  let length = 0;
  for (let i = 0; i < encoded.length; i += RLE_RECORD_BYTES) {
    const count = encoded[i] | (encoded[i + 1] << 8);
    if (count === 0) throw new Error('Zero-length RLE run');
    length += count;
    if (length > (expectedLength ?? 0xffffffff)) throw new RangeError('RLE output exceeds the expected size');
  }
  if (expectedLength !== undefined && length !== expectedLength) throw new RangeError('RLE output length mismatch');

  const decoded: Uint8Array = new Uint8Array(length);
  let cursor = 0;
  for (let i = 0; i < encoded.length; i += RLE_RECORD_BYTES) {
    const count = encoded[i] | (encoded[i + 1] << 8);
    decoded.fill(encoded[i + 2], cursor, cursor + count);
    cursor += count;
  }
  return decoded;
}
