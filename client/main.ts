import { BLOCKS, HOTBAR, isBlockId } from '../shared/blocks.js';
import type { BlockId } from '../shared/blocks.js';
import { DEFAULT_ATMOSPHERE, decodeRLE, encodeRLE, isRecord, isTimeOfDay, isWeather } from '../shared/protocol.js';
import type { Atmosphere, CameraMode, ClientMessage, PlayerPose, PlayerState, ServerMessage, ServerStats, WorldMetrics } from '../shared/protocol.js';
import { CHUNK_COUNT, generateTokyoWorld, WORLD_VOLUME } from '../shared/tokyoWorld.js';
import type { VoxelPosition } from '../shared/tokyoWorld.js';
import { getSwatchDataUrl, TILE } from './textures.js';
import { isLandmark, TokyoEngine } from './tokyoEngine.js';
import type { Landmark, RenderQuality } from './tokyoEngine.js';
import './style.css';

function element<T extends HTMLElement = HTMLElement>(id: string): T {
  const value = document.getElementById(id);
  if (!value) throw new Error(`Missing interface element #${id}`);
  return value as T;
}

const hud = element('hud');
const connection = element('connection');
const connectionLabel = element('connection-label');
const onlineCount = element('online-count');
const pingValue = element('ping-value');
const fpsValue = element('fps-value');
const chunkProgress = element('chunk-progress');
const loadingCurtain = element('loading-curtain');
const loadingFill = element('loading-fill');
const telemetryToggle = element<HTMLButtonElement>('telemetry-toggle');
const telemetryDrawer = element('telemetry-drawer');
const qualityToggle = element<HTMLButtonElement>('quality-toggle');
const qualityLabel = element('quality-label');
const rleRatio = element('rle-ratio');
const rleSize = element('rle-size');
const hotbar = element('hotbar');
const activeBlockLabel = element('active-block');
const toast = element('toast');
const chat = element<HTMLDetailsElement>('chat');
const chatForm = element<HTMLFormElement>('chat-form');
const chatLog = element<HTMLOListElement>('chat-log');
const chatInput = element<HTMLInputElement>('chat-input');
const chatUnread = element('chat-unread');
const modeButtons = [...document.querySelectorAll<HTMLButtonElement>('button[data-camera]')];
const landmarks = [...document.querySelectorAll<HTMLButtonElement>('button[data-landmark]')].flatMap((button) => {
  const landmark = button.dataset.landmark;
  return isLandmark(landmark) ? [{ button, landmark }] : [];
});
const timeButtons = [...document.querySelectorAll<HTMLButtonElement>('button[data-time]')];
const weatherButtons = [...document.querySelectorAll<HTMLButtonElement>('button[data-weather]')];
const flightHelp = element('vertical-help');
const initialWorld: Uint8Array = generateTokyoWorld();
const isStaticHost = window.location.hostname.endsWith('.github.io') || window.location.protocol === 'file:';
const players = new Map<string, PlayerState>();
const chatClock = new Intl.DateTimeFormat('zh-CN', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });

let engine: TokyoEngine | null = null;
let socket: WebSocket | null = null;
let ownId: string | null = null;
let lastPose: PlayerPose | null = null;
let atmosphere: Atmosphere = { ...DEFAULT_ATMOSPHERE };
let retries = 0;
let unread = 0;
let lastFlightState: boolean | undefined;
let toastTimer: number | undefined;
let introTriggered = false;
let currentQuality: RenderQuality = 'high';
const activeLandmarks: Record<CameraMode, Landmark> = { orbit: 'overview', explore: 'overview' };

const rejectionLabels = {
  out_of_bounds: '此位置超出了城市范围。',
  invalid_block: '此方块不可用。',
  rate_limited: '建造太快了，稍等一下。',
};

function showToast(message: string): void {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.hidden = false;
  toastTimer = window.setTimeout(() => { toast.hidden = true; }, 2750);
}

function setConnection(state: 'connecting' | 'online' | 'offline' | 'standalone'): void {
  const labels = { connecting: '正在连接', online: '联机已连接', offline: '离线预览 · 正在重连', standalone: '独立展陈' };
  connection.dataset.state = state === 'standalone' ? 'online' : state;
  connectionLabel.textContent = labels[state];
}

function updateMetrics({ rawBytes, compressedBytes, compressionRatio }: Pick<WorldMetrics, 'rawBytes' | 'compressedBytes' | 'compressionRatio'>): void {
  rleRatio.textContent = `${compressionRatio.toFixed(1)}×`;
  rleSize.textContent = `${(rawBytes / 1024).toFixed(0)} → ${(compressedBytes / 1024).toFixed(1)} KiB`;
}

function applyAtmosphere(next: Atmosphere): void {
  atmosphere = { timeOfDay: next.timeOfDay, weather: next.weather };
  engine?.setAtmosphere(atmosphere);
  hud.dataset.time = atmosphere.timeOfDay;
  for (const button of timeButtons) button.setAttribute('aria-pressed', String(button.dataset.time === atmosphere.timeOfDay));
  for (const button of weatherButtons) button.setAttribute('aria-pressed', String(button.dataset.weather === atmosphere.weather));
}

function requestAtmosphere(change: Partial<Atmosphere>): void {
  if (!ownId || !send({ type: 'atmosphere_set', ...change })) applyAtmosphere({ ...atmosphere, ...change });
}

function send(message: ClientMessage): boolean {
  if (socket?.readyState !== WebSocket.OPEN) return false;
  socket.send(JSON.stringify(message));
  return true;
}

function updateVisitors(): void {
  onlineCount.textContent = String(players.size);
  engine?.syncVisitors(players.values(), ownId);
}

function showChat(message: Extract<ServerMessage, { type: 'chat' }>): void {
  const follow = chatLog.scrollHeight - chatLog.clientHeight - chatLog.scrollTop <= 20;
  const row = document.createElement('li');
  const sender = document.createElement('span');
  sender.className = 'chat-sender';
  sender.textContent = message.from;
  if (message.color !== null) sender.style.color = `#${message.color.toString(16).padStart(6, '0')}`;
  const content = document.createElement('span');
  content.className = 'chat-text';
  content.textContent = message.text;
  const time = document.createElement('time');
  time.textContent = chatClock.format(message.sentAt);
  row.append(sender, content, time);
  chatLog.append(row);
  if (chatLog.childElementCount > 80) chatLog.firstElementChild?.remove();
  if (follow) chatLog.scrollTop = chatLog.scrollHeight;
  if (!chat.open) {
    chatUnread.textContent = String(++unread > 99 ? '99+' : unread);
    chatUnread.hidden = false;
  }
}

function receive(message: ServerMessage): void {
  switch (message.type) {
    case 'welcome': {
      const compressed: Uint8Array = Uint8Array.from(atob(message.world), (character) => character.charCodeAt(0));
      const voxels: Uint8Array = decodeRLE(compressed, WORLD_VOLUME);
      if (voxels.some((block) => !isBlockId(block))) throw new Error('Invalid block in world snapshot');
      ownId = message.id;
      engine?.replaceWorld(voxels);
      players.clear();
      for (const player of message.players) players.set(player.id, player);
      updateVisitors();
      updateMetrics(message.metrics);
      applyAtmosphere(message.atmosphere);
      setConnection('online');
      lastPose = null;
      retries = 0;
      send({ type: 'ping', sentAt: performance.now() });
      break;
    }
    case 'players_delta':
      for (const id of message.removed) players.delete(id);
      for (const player of message.players) players.set(player.id, player);
      updateVisitors();
      break;
    case 'block_update':
      if (isBlockId(message.blockId)) engine?.updateBlock(message, message.blockId);
      break;
    case 'block_rejected':
      showToast(rejectionLabels[message.reason] ?? '方块更新未通过。');
      break;
    case 'atmosphere_update':
      applyAtmosphere(message);
      break;
    case 'chat':
      showChat(message);
      break;
    case 'pong':
      pingValue.textContent = `${Math.max(0, Math.round(performance.now() - message.sentAt))} ms`;
      break;
  }
}

function visitorName(): string {
  const key = 'voxel-tokyo-visitor';
  const fallback = `访客 ${Math.floor(1000 + Math.random() * 9000)}`;
  try {
    const existing = sessionStorage.getItem(key);
    if (existing) return existing;
    sessionStorage.setItem(key, fallback);
  } catch {
    // Some browsers disable storage in embedded views.
  }
  return fallback;
}

const name = visitorName();

function connect(): void {
  setConnection('connecting');
  const endpoint = new URL('/ws', window.location.href);
  endpoint.protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  const peer = new WebSocket(endpoint);
  socket = peer;
  peer.addEventListener('open', () => send({ type: 'join', name }));
  peer.addEventListener('message', (event: MessageEvent<unknown>) => {
    if (typeof event.data !== 'string') return;
    try {
      const message = JSON.parse(event.data) as ServerMessage;
      if (isRecord(message) && typeof message.type === 'string') receive(message);
    } catch (error) {
      console.error('Could not apply the server update', error);
      peer.close(4001, 'Invalid server update');
    }
  });
  peer.addEventListener('close', () => {
    if (socket !== peer) return;
    socket = null;
    ownId = null;
    lastPose = null;
    players.clear();
    updateVisitors();
    pingValue.textContent = '—';
    setConnection('offline');
    const delay = Math.min(8000, 700 * 2 ** retries++);
    window.setTimeout(connect, delay + Math.random() * 200);
  });
}

function sharePose(): void {
  if (!ownId || !engine) return;
  const pose = engine.pose;
  if (lastPose && lastPose.mode === pose.mode && Math.abs(lastPose.yaw - pose.yaw) < 0.008
    && Math.abs(lastPose.x - pose.x) < 0.012 && Math.abs(lastPose.y - pose.y) < 0.012
    && Math.abs(lastPose.z - pose.z) < 0.012) return;
  if (send({ type: 'move', pose })) lastPose = pose;
}

async function refreshMetrics(): Promise<void> {
  const visitor = ownId;
  if (!visitor) return;
  try {
    const response = await fetch('/api/stats', { cache: 'no-store' });
    if (response.ok) {
      const stats = await response.json() as ServerStats;
      if (ownId === visitor) updateMetrics(stats);
    }
  } catch {
    // Keep displaying the metrics from the most recent snapshot.
  }
}

function editBlock(position: VoxelPosition, blockId: BlockId): void {
  if (isStaticHost) {
    engine?.updateBlock(position, blockId);
    return;
  }
  if (!ownId || !send({ type: 'block_set', ...position, blockId })) showToast('连接后即可与其他访客一起建造。');
}

function updateFlightHelp(): void {
  const flying = engine?.isFlying ?? false;
  if (flying === lastFlightState) return;
  lastFlightState = flying;
  const space = document.createElement('kbd');
  space.textContent = 'Space';
  flightHelp.replaceChildren(space, flying ? ' 上升 / ' : ' 跳跃');
  if (flying) {
    const shift = document.createElement('kbd');
    shift.textContent = 'Shift';
    flightHelp.append(shift, ' 下降');
  }
}

function updateLandmarks(): void {
  const active = activeLandmarks[engine?.mode ?? 'orbit'];
  for (const { button, landmark } of landmarks) button.setAttribute('aria-pressed', String(landmark === active));
}

function setMode(mode: CameraMode): void {
  if (!engine) return;
  engine.setMode(mode);
  updateLandmarks();
  hud.dataset.mode = mode;
  for (const button of modeButtons) button.setAttribute('aria-pressed', String(button.dataset.camera === mode));
  updateFlightHelp();
}

const slots = HOTBAR.map((block, index) => {
  const definition = BLOCKS[block];
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'hotbar-slot';
  button.title = `${index + 1} · ${definition.labelZh}`;
  button.setAttribute('aria-label', button.title);
  const image = document.createElement('img');
  image.src = getSwatchDataUrl(block);
  image.alt = '';
  image.width = TILE;
  image.height = TILE;
  const shortcut = document.createElement('span');
  shortcut.textContent = String(index + 1);
  shortcut.setAttribute('aria-hidden', 'true');
  button.append(image, shortcut);
  button.addEventListener('click', (event) => {
    if (event.detail > 0) button.blur();
    selectSlot(index);
  });
  hotbar.append(button);
  return button;
});

function selectSlot(index: number): void {
  const block = HOTBAR[index];
  if (block === undefined) return;
  engine?.selectBlock(block);
  activeBlockLabel.textContent = BLOCKS[block].labelZh;
  slots.forEach((button, slot) => button.setAttribute('aria-pressed', String(slot === index)));
}

try {
  engine = new TokyoEngine(element('scene'), initialWorld, editBlock);
} catch (error) {
  console.error('Could not start the Tokyo renderer', error);
  loadingCurtain.classList.add('is-done');
  element('graphics-error').hidden = false;
  chunkProgress.hidden = true;
  for (const button of [...modeButtons, ...landmarks.map(({ button }) => button)]) button.disabled = true;
}

selectSlot(0);
const initialCompressedSize = encodeRLE(initialWorld).byteLength;
updateMetrics({ rawBytes: WORLD_VOLUME, compressedBytes: initialCompressedSize, compressionRatio: WORLD_VOLUME / initialCompressedSize });

for (const button of timeButtons) {
  button.addEventListener('click', (event) => {
    if (isTimeOfDay(button.dataset.time)) requestAtmosphere({ timeOfDay: button.dataset.time });
    if (event.detail > 0) button.blur();
  });
}
for (const button of weatherButtons) {
  button.addEventListener('click', (event) => {
    if (isWeather(button.dataset.weather)) requestAtmosphere({ weather: button.dataset.weather });
    if (event.detail > 0) button.blur();
  });
}
for (const button of modeButtons) {
  button.addEventListener('click', (event) => {
    if (event.detail > 0) button.blur();
    setMode(button.dataset.camera === 'explore' ? 'explore' : 'orbit');
  });
}
for (const { button, landmark } of landmarks) {
  button.addEventListener('click', (event) => {
    if (!engine) return;
    if (event.detail > 0) button.blur();
    activeLandmarks[engine.mode] = landmark;
    engine.showLandmark(landmark);
    updateLandmarks();
    updateFlightHelp();
  });
}

chat.addEventListener('toggle', () => {
  if (!chat.open) return;
  engine?.releasePointer();
  unread = 0;
  chatUnread.hidden = true;
  chatLog.scrollTop = chatLog.scrollHeight;
});
chatInput.addEventListener('focus', () => engine?.releasePointer());
chatForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = chatInput.value.trim();
  if (!text) return;
  if (ownId && send({ type: 'chat', text })) chatInput.value = '';
  else showToast('聊天将在联机后启用。');
});

function toggleTelemetry(): void {
  const nextOpen = telemetryDrawer.hidden;
  telemetryDrawer.hidden = !nextOpen;
  telemetryToggle.setAttribute('aria-expanded', String(nextOpen));
}

telemetryToggle.addEventListener('click', (event) => {
  if (event.detail > 0) telemetryToggle.blur();
  toggleTelemetry();
});

qualityToggle.addEventListener('click', (event) => {
  if (event.detail > 0) qualityToggle.blur();
  currentQuality = currentQuality === 'high' ? 'low' : 'high';
  engine?.setQuality(currentQuality);
  hud.dataset.quality = currentQuality;
  const cinematic = currentQuality === 'high';
  qualityLabel.textContent = cinematic ? '电影' : '流畅';
  qualityToggle.title = cinematic ? '电影 · 切换到流畅' : '流畅 · 切换到电影';
  qualityToggle.setAttribute('aria-pressed', String(cinematic));
});

window.addEventListener('keydown', (event) => {
  const target = event.target;
  if (event.isComposing || (target instanceof HTMLElement && (target.isContentEditable || target.matches('input, textarea, select')))) return;
  if (event.code === 'Backquote' && !event.repeat) {
    event.preventDefault();
    toggleTelemetry();
  } else if (event.altKey && /^Digit[0-9]$/u.test(event.code) && (engine?.mode ?? 'orbit') === 'orbit') {
    const digit = Number(event.code.slice(-1));
    const slot = digit === 0 ? 9 : digit - 1;
    const item = landmarks[slot];
    if (item && engine) {
      event.preventDefault();
      activeLandmarks[engine.mode] = item.landmark;
      engine.showLandmark(item.landmark);
      updateLandmarks();
    }
  } else if (event.code === 'KeyV' && !event.repeat) {
    event.preventDefault();
    if (target instanceof HTMLElement) target.blur();
    setMode(engine?.mode === 'explore' ? 'orbit' : 'explore');
  } else if (event.code === 'Enter' && !isStaticHost && !(target instanceof HTMLElement && target.matches('button, summary'))) {
    event.preventDefault();
    engine?.releasePointer();
    chat.open = true;
    chatInput.focus();
  } else if (!event.altKey && /^Digit[1-9]$/u.test(event.code)) {
    selectSlot(Number(event.code.slice(-1)) - 1);
  }
});

window.setInterval(sharePose, 50);
window.setInterval(() => {
  if (ownId) send({ type: 'ping', sentAt: performance.now() });
}, 2500);
window.setInterval(() => { void refreshMetrics(); }, 8000);
window.setInterval(() => {
  fpsValue.textContent = engine?.fps ? String(engine.fps) : '—';
  if (engine && !loadingCurtain.classList.contains('is-done')) {
    const loaded = engine.loadedChunks;
    loadingFill.style.width = `${Math.round((loaded / CHUNK_COUNT) * 100)}%`;
    chunkProgress.textContent = `正在绘制街区 ${loaded} / ${CHUNK_COUNT}`;
    if (loaded >= CHUNK_COUNT && !introTriggered) {
      introTriggered = true;
      chunkProgress.hidden = true;
      loadingCurtain.classList.add('is-done');
      engine.playIntroReveal();
    }
  }
  updateFlightHelp();
}, 180);

if (isStaticHost) {
  setConnection('standalone');
  onlineCount.textContent = '1';
  chat.hidden = true;
} else {
  connect();
}
