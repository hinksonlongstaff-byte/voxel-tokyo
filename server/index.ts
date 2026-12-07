import { randomUUID } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import type { IncomingMessage, Server, ServerResponse } from 'node:http';
import { extname, isAbsolute, relative, resolve, sep } from 'node:path';
import { performance } from 'node:perf_hooks';
import { pipeline } from 'node:stream/promises';
import { pathToFileURL } from 'node:url';
import { WebSocket, WebSocketServer } from 'ws';
import { isRecord, isTimeOfDay, isWeather, parseClientMessage } from '../shared/protocol.js';
import type { Atmosphere, ClientMessage, PlayerPose, PlayerState, ServerMessage, ServerStats } from '../shared/protocol.js';
import { SPAWN, WORLD_DEPTH, WORLD_HEIGHT, WORLD_WIDTH } from '../shared/tokyoWorld.js';
import { WorldStore } from './worldStore.js';

export interface TokyoServerOptions {
  port?: number;
  host?: string;
  savePath?: string | null;
  staticDir?: string;
}

export interface TokyoServer {
  port: number;
  host: string;
  httpServer: Server;
  close(): Promise<void>;
}

interface Session {
  player: PlayerState | null;
  alive: boolean;
  nextChatAt: number;
}

const VISITOR_COLORS = [0x77f5e4, 0xff87c8, 0xffc66b, 0xa297ff, 0x79c0ff, 0x9aeb82];
const CONTENT_TYPES: Readonly<Record<string, string>> = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.map': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.png': 'image/png', '.webp': 'image/webp',
};

function sendJson(response: ServerResponse, headOnly: boolean, status: number, body: object): void {
  const json = JSON.stringify(body);
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(json),
    'Cache-Control': 'no-store',
  });
  response.end(headOnly ? undefined : json);
}

async function handleHttp(request: IncomingMessage, response: ServerResponse, staticDir: string, stats: () => ServerStats): Promise<void> {
  const headOnly = request.method === 'HEAD';
  if (request.method !== 'GET' && !headOnly) {
    response.setHeader('Allow', 'GET, HEAD');
    sendJson(response, false, 405, { error: 'method_not_allowed' });
    return;
  }

  let pathname: string;
  try {
    pathname = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname);
  } catch {
    sendJson(response, headOnly, 400, { error: 'invalid_path' });
    return;
  }
  if (pathname === '/api/health') {
    sendJson(response, headOnly, 200, { status: 'ok', service: 'voxel-tokyo' });
    return;
  }
  if (pathname === '/api/stats') {
    sendJson(response, headOnly, 200, stats());
    return;
  }
  if (pathname.includes('\\') || pathname.includes('\0')) {
    sendJson(response, headOnly, 400, { error: 'invalid_path' });
    return;
  }

  const file = resolve(staticDir, pathname === '/' ? 'index.html' : `.${pathname}`);
  const relativePath = relative(staticDir, file);
  if (isAbsolute(relativePath) || relativePath === '..' || relativePath.startsWith(`..${sep}`)) {
    sendJson(response, headOnly, 404, { error: 'not_found' });
    return;
  }
  try {
    const entry = await stat(file);
    if (!entry.isFile()) {
      sendJson(response, headOnly, 404, { error: 'not_found' });
      return;
    }
    response.writeHead(200, {
      'Content-Type': CONTENT_TYPES[extname(file)] ?? 'application/octet-stream',
      'Content-Length': entry.size,
      'Cache-Control': relativePath.startsWith(`assets${sep}`) ? 'public, max-age=31536000, immutable' : 'no-cache',
      'X-Content-Type-Options': 'nosniff',
    });
    if (headOnly) response.end();
    else await pipeline(createReadStream(file), response);
  } catch (error) {
    if (isRecord(error) && (error.code === 'ENOENT' || error.code === 'ENOTDIR') && !response.headersSent) {
      sendJson(response, headOnly, 404, { error: 'not_found' });
      return;
    }
    throw error;
  }
}

function sendWire(socket: WebSocket, wire: string): void {
  if (socket.readyState !== WebSocket.OPEN) return;
  if (socket.bufferedAmount > 8 * 1024 * 1024) socket.terminate();
  else socket.send(wire);
}

function send(socket: WebSocket, message: ServerMessage): void {
  sendWire(socket, JSON.stringify(message));
}

function cleanText(text: string, limit: number): string {
  return Array.from(text.replace(/[\u0000-\u001f\u007f]/gu, ' ').trim()).slice(0, limit).join('');
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

async function defaultSavePath(): Promise<string> {
  const paths = ['data/world.json', 'data/tokyo-world.json'] as const;
  for (const path of paths) {
    try {
      await stat(path);
      return path;
    } catch (error) {
      if (!isRecord(error) || error.code !== 'ENOENT') throw error;
    }
  }
  return paths[0];
}

export async function createTokyoServer(options: TokyoServerOptions = {}): Promise<TokyoServer> {
  const host = options.host ?? '0.0.0.0';
  const port = options.port ?? 3001;
  if (!Number.isInteger(port) || port < 0 || port > 65535) throw new RangeError('PORT must be an integer from 0 to 65535');
  const staticDir = resolve(options.staticDir ?? 'dist/client');
  const store = await WorldStore.open(options.savePath === undefined ? await defaultSavePath() : options.savePath);
  const sessions = new Map<WebSocket, Session>();
  const players = new Map<string, PlayerState>();
  const dirtyPlayers = new Map<string, PlayerState>();
  const removedPlayers = new Set<string>();
  let colorIndex = 0;
  let lastResetAt = -Infinity;

  const httpServer = createServer((request, response) => {
    const stats = (): ServerStats => ({ online: players.size, ...store.metrics, ...store.atmosphere });
    void handleHttp(request, response, staticDir, stats).catch((error: unknown) => {
      if (response.destroyed) return;
      console.error('Tokyo HTTP request failed', error);
      if (response.headersSent) response.destroy();
      else sendJson(response, request.method === 'HEAD', 500, { error: 'internal_error' });
    });
  });
  const sockets = new WebSocketServer({ noServer: true, maxPayload: 8 * 1024, perMessageDeflate: false });

  function broadcast(message: ServerMessage): void {
    const wire = JSON.stringify(message);
    for (const [socket, session] of sessions) {
      if (session.player) sendWire(socket, wire);
    }
  }

  function welcome(socket: WebSocket, player: PlayerState): void {
    send(socket, {
      type: 'welcome', id: player.id, world: store.getWorldSnapshot(), atmosphere: store.atmosphere,
      players: [...players.values()], metrics: store.metrics,
    });
  }

  function changeAtmosphere(change: Partial<Atmosphere>): void {
    if (store.setAtmosphere(change)) broadcast({ type: 'atmosphere_update', ...store.atmosphere });
  }

  function systemMessage(text: string): Extract<ServerMessage, { type: 'chat' }> {
    return { type: 'chat', from: '系统', color: null, text, sentAt: Date.now() };
  }

  function chat(socket: WebSocket, player: PlayerState, text: string, now: number): void {
    const message = cleanText(text, 240);
    if (!message) return;
    if (!message.startsWith('/')) {
      broadcast({ type: 'chat', from: player.name, color: player.color, text: message, sentAt: Date.now() });
      return;
    }

    const [command, arg, extra] = message.split(/\s+/u);
    if (command === '/time' && isTimeOfDay(arg) && extra === undefined) {
      changeAtmosphere({ timeOfDay: arg });
    } else if (command === '/weather' && isWeather(arg) && extra === undefined) {
      changeAtmosphere({ weather: arg });
    } else if (command === '/reset' && arg === undefined) {
      if (now - lastResetAt < 2_000) {
        send(socket, systemMessage('城市刚刚重置，请稍后再试。'));
        return;
      }
      lastResetAt = now;
      store.reset();
      for (const [peer, session] of sessions) {
        if (session.player) welcome(peer, session.player);
      }
      broadcast(systemMessage(`${player.name} 重置了东京。`));
    } else {
      send(socket, systemMessage('命令：/time night|dusk|day，/weather sakura|rain|clear，/reset'));
    }
  }

  function receive(socket: WebSocket, session: Session, message: ClientMessage): void {
    if (message.type === 'join') {
      if (session.player) return;
      const id = randomUUID();
      const player: PlayerState = {
        ...SPAWN, id, color: VISITOR_COLORS[colorIndex++ % VISITOR_COLORS.length],
        name: cleanText(message.name, 24) || `访客 ${id.slice(0, 4)}`, mode: 'orbit',
      };
      session.player = player;
      players.set(id, player);
      dirtyPlayers.set(id, player);
      welcome(socket, player);
      return;
    }
    if (message.type === 'ping') {
      send(socket, { type: 'pong', sentAt: message.sentAt });
      return;
    }
    const player = session.player;
    if (!player) return;

    switch (message.type) {
      case 'move': {
        const { x, y, z, yaw, mode } = message.pose;
        const pose: PlayerPose = {
          x: clamp(x, 0, WORLD_WIDTH - 0.01), y: clamp(y, 0, WORLD_HEIGHT + 16),
          z: clamp(z, 0, WORLD_DEPTH - 0.01), yaw: Math.atan2(Math.sin(yaw), Math.cos(yaw)), mode,
        };
        if (player.x === pose.x && player.y === pose.y && player.z === pose.z && player.yaw === pose.yaw && player.mode === pose.mode) return;
        const updated: PlayerState = { ...player, ...pose };
        session.player = updated;
        players.set(player.id, updated);
        dirtyPlayers.set(player.id, updated);
        break;
      }
      case 'block_set': {
        const { x, y, z, blockId } = message;
        const result = store.trySetBlock(player.id, { x, y, z }, blockId);
        if (!result.ok) send(socket, { type: 'block_rejected', x, y, z, reason: result.reason });
        else if (result.changed) broadcast({ type: 'block_update', x, y, z, blockId });
        break;
      }
      case 'atmosphere_set':
        changeAtmosphere(message);
        break;
      case 'chat': {
        const now = performance.now();
        if (now < session.nextChatAt) return;
        session.nextChatAt = now + 250;
        chat(socket, player, message.text, now);
        break;
      }
    }
  }

  httpServer.on('upgrade', (request, socket, head) => {
    if (request.url?.split('?')[0] !== '/ws') {
      socket.destroy();
      return;
    }
    sockets.handleUpgrade(request, socket, head, (client) => sockets.emit('connection', client, request));
  });

  sockets.on('connection', (socket) => {
    const session: Session = { player: null, alive: true, nextChatAt: -Infinity };
    sessions.set(socket, session);
    socket.on('error', () => socket.terminate());
    socket.on('pong', () => { session.alive = true; });
    socket.on('message', (data, binary) => {
      if (binary) return;
      const buffer = Array.isArray(data) ? Buffer.concat(data) : Buffer.isBuffer(data) ? data : Buffer.from(data);
      const message = parseClientMessage(buffer.toString('utf8'));
      if (message) receive(socket, session, message);
    });
    socket.on('close', () => {
      sessions.delete(socket);
      const id = session.player?.id;
      if (!id) return;
      players.delete(id);
      dirtyPlayers.delete(id);
      removedPlayers.add(id);
      store.forgetEditor(id);
    });
  });

  await new Promise<void>((listen, reject) => {
    httpServer.once('error', reject);
    httpServer.listen(port, host, () => {
      httpServer.off('error', reject);
      listen();
    });
  });
  const address = httpServer.address();
  if (!address || typeof address === 'string') throw new Error('Tokyo server has no TCP address');

  const tick = setInterval(() => {
    if (dirtyPlayers.size === 0 && removedPlayers.size === 0) return;
    broadcast({ type: 'players_delta', players: [...dirtyPlayers.values()], removed: [...removedPlayers] });
    dirtyPlayers.clear();
    removedPlayers.clear();
  }, 50);
  const heartbeat = setInterval(() => {
    for (const [socket, session] of sessions) {
      if (!session.alive) socket.terminate();
      else if (socket.readyState === WebSocket.OPEN) {
        session.alive = false;
        socket.ping();
      }
    }
  }, 25_000);
  tick.unref();
  heartbeat.unref();

  let shutdown: Promise<void> | undefined;
  function close(): Promise<void> {
    shutdown ??= (async () => {
      clearInterval(tick);
      clearInterval(heartbeat);
      const closeHttp = new Promise<void>((done, fail) => httpServer.close((error) => error ? fail(error) : done()));
      for (const client of sockets.clients) client.terminate();
      const closeSockets = new Promise<void>((done, fail) => sockets.close((error) => error ? fail(error) : done()));
      httpServer.closeAllConnections();
      await Promise.all([closeHttp, closeSockets, store.close()]);
    })();
    return shutdown;
  }

  return { httpServer, port: address.port, host, close };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  void createTokyoServer({ port: Number(process.env.PORT ?? '3001') }).then((app) => {
    console.info(`Voxel Tokyo is listening on ${app.host}:${app.port}`);
    const stop = (): void => {
      void app.close().catch((error: unknown) => {
        console.error('Voxel Tokyo shutdown failed', error);
        process.exitCode = 1;
      });
    };
    process.once('SIGINT', stop);
    process.once('SIGTERM', stop);
  }).catch((error: unknown) => {
    console.error('Voxel Tokyo startup failed', error);
    process.exitCode = 1;
  });
}
