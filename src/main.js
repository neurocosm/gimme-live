/**
 * Gimme-TV — Standalone Generative Broadcast Launcher
 * Boots the 3-layer procedural WebGL engine immediately with OBS-friendly
 * URL query controls, invisible operator keyboard shortcuts, and cursor auto-hide.
 */

import { DreamscapeEngine } from './dreamscape.js';

/**
 * Current Application Build Version
 * Format: v1.MMDDYYYY.HHmm (Eastern Time — America/New_York)
 */
export const APP_BUILD_VERSION = 'v1.12162026.0631';

// Parse clean OBS / display URL query parameters
function parseBroadcastConfig() {
  const params = new URLSearchParams(window.location.search);

  const isTruthy = (val) => val === '1' || val === 'true' || val === 'yes';
  const isFalsy = (val) => val === '0' || val === 'false' || val === 'no';

  const clean = isTruthy(params.get('clean'));
  const captionParam = params.get('caption');
  const showCaption = clean ? false : !isFalsy(captionParam);

  const rawWatermark = (params.get('watermark') || '').trim().slice(0, 64);
  const watermark = clean ? '' : rawWatermark;

  const rawDpr = params.get('dpr');
  const parsedDpr = rawDpr !== null && rawDpr.trim() !== '' ? Number(rawDpr) : NaN;
  const lockedDpr = Number.isFinite(parsedDpr) && parsedDpr > 0
    ? Math.min(Math.max(parsedDpr, 0.5), 2.0)
    : null;

  const rawTempo = params.get('tempo');
  const parsedTempo = rawTempo !== null && rawTempo.trim() !== '' ? Number(rawTempo) : NaN;
  const tempo = Number.isFinite(parsedTempo) && parsedTempo > 0
    ? Math.min(Math.max(parsedTempo, 0.2), 2.5)
    : 1.0;

  const autoReload = isTruthy(params.get('autoreload'));
  const obsMode = isTruthy(params.get('obs'));
  const bridgeParam = params.get('bridge');
  const use2dBridge = bridgeParam === null ? null : isTruthy(bridgeParam);
  const debugMode = isTruthy(params.get('debug'));
  const initialBackdrop = (params.get('backdrop') || '').trim() || null;

  return {
    clean,
    showCaption,
    watermark,
    lockedDpr,
    tempo,
    autoReload,
    obsMode,
    use2dBridge,
    debugMode,
    initialBackdrop,
  };
}

// DOM References
const stageEl = document.getElementById('dreamscape-stage');
const captionEl = document.getElementById('dreamscape-caption');
const modeNameEl = document.getElementById('dreamscape-mode-name');
const subtitleEl = document.getElementById('dreamscape-subtitle');
const watermarkEl = document.getElementById('stream-watermark');

const config = parseBroadcastConfig();
let captionVisible = config.showCaption;
let captionFadeTimer = null;

function applyCaptionVisibility() {
  if (!captionEl) return;
  captionEl.classList.toggle('is-hidden', !captionVisible);
  captionEl.setAttribute('aria-hidden', captionVisible ? 'false' : 'true');
}

function updateCaption({ modeName, subtitle }) {
  if (!captionEl || !modeNameEl || !subtitleEl) return;

  const isInitial = !modeNameEl.textContent && !subtitleEl.textContent;
  if (isInitial || !captionVisible) {
    modeNameEl.textContent = modeName || '';
    subtitleEl.textContent = subtitle || '';
    return;
  }

  if (captionFadeTimer) clearTimeout(captionFadeTimer);
  captionEl.classList.add('fading');
  captionFadeTimer = window.setTimeout(() => {
    modeNameEl.textContent = modeName || '';
    subtitleEl.textContent = subtitle || '';
    captionEl.classList.remove('fading');
    captionFadeTimer = null;
  }, 650);
}

// Apply initial overlay state
applyCaptionVisibility();

if (watermarkEl && config.watermark) {
  watermarkEl.textContent = config.watermark;
  watermarkEl.classList.add('is-visible');
  watermarkEl.setAttribute('aria-hidden', 'false');
}

// Instantiate and start visual engine immediately on boot
let engine = null;
let bootError = '';
if (stageEl) {
  try {
    engine = new DreamscapeEngine(stageEl, {
      onTitleChange: updateCaption,
      lockedDpr: config.lockedDpr,
      tempo: config.tempo,
      obsMode: config.obsMode,
      alwaysRender: true,
      use2dBridge: config.use2dBridge,
      initialBackdrop: config.initialBackdrop,
    });
    engine.start();
  } catch (err) {
    bootError = String(err?.message || err);
    console.error('[Gimme-TV] WebGL initialization failed:', err);
  }
}

// Strictly opt-in diagnostics overlay (never created or rendered unless ?debug=1 is explicitly in the URL)
if (config.debugMode) {
  const debugEl = document.createElement('pre');
  debugEl.id = 'gimme-debug-overlay';
  debugEl.style.cssText =
    'position:fixed;top:16px;left:16px;z-index:20;pointer-events:none;' +
    'padding:10px 14px;background:rgba(4,6,19,0.82);color:#e2e8f0;' +
    'font:12px/1.45 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;' +
    'border:1px solid rgba(255,255,255,0.22);border-radius:6px;white-space:pre;';
  document.body.appendChild(debugEl);

  const refreshDebug = () => {
    if (!engine) {
      debugEl.textContent = `Gimme-TV ${APP_BUILD_VERSION}\nbootError: ${bootError || 'no engine'}`;
      return;
    }
    const s = engine.getDebugStats(true);
    debugEl.textContent =
      `Gimme-TV ${APP_BUILD_VERSION}\n` +
      `gpu: ${s.gpu}\n` +
      `gl: ${s.gl} | obs: ${s.obs} | bridge2d: ${s.bridge2d} | swGl: ${s.swGl}\n` +
      `frames: ${s.frames} | ctxLost: ${s.ctxLost} (${s.lostCount})\n` +
      `viewport: ${s.viewport} | buf: ${s.bufSize}\n` +
      `centerRgb: ${s.centerRgb ? s.centerRgb.join(',') : 'n/a'} | err: ${s.err}`;
  };
  refreshDebug();
  window.setInterval(refreshDebug, 1000);
}

// Auto-hide mouse cursor after 3 seconds of inactivity (clean OBS capture)
let cursorHideTimer = null;
const CURSOR_HIDE_DELAY_MS = 3000;

function scheduleCursorHide() {
  if (cursorHideTimer) clearTimeout(cursorHideTimer);
  cursorHideTimer = window.setTimeout(() => {
    document.body.classList.add('cursor-hidden');
  }, CURSOR_HIDE_DELAY_MS);
}

function revealCursorTemporarily() {
  document.body.classList.remove('cursor-hidden');
  scheduleCursorHide();
}

window.addEventListener('mousemove', revealCursorTemporarily, { passive: true });
window.addEventListener('mousedown', revealCursorTemporarily, { passive: true });
window.addEventListener('pointermove', revealCursorTemporarily, { passive: true });
scheduleCursorHide();

// Operator keyboard shortcuts (invisible on screen)
function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.().catch(() => {});
  } else {
    document.exitFullscreen?.().catch(() => {});
  }
}

window.addEventListener('keydown', (event) => {
  if (event.metaKey || event.ctrlKey || event.altKey) return;
  const tag = event.target?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

  if (event.key === 'ArrowRight' || event.code === 'Space') {
    event.preventDefault();
    engine?.nudgeNext();
  } else if (event.key === 'h' || event.key === 'H') {
    event.preventDefault();
    captionVisible = !captionVisible;
    applyCaptionVisibility();
  } else if (event.key === 'f' || event.key === 'F') {
    event.preventDefault();
    toggleFullscreen();
  }
});

// Silent Display Wake Lock (for unattended displays/TVs — zero UI telemetry)
let wakeLockSentinel = null;

async function acquireWakeLock() {
  if (!('wakeLock' in navigator) || document.hidden) return;
  try {
    if (wakeLockSentinel) return;
    wakeLockSentinel = await navigator.wakeLock.request('screen');
    wakeLockSentinel.addEventListener('release', () => {
      wakeLockSentinel = null;
    });
  } catch (_err) {
    // Silently ignore unsupported or unfocused wake-lock rejections
  }
}

document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    acquireWakeLock();
  }
});
acquireWakeLock();

// Minimal Service Worker Registration
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).catch(() => {});
  });
}

// Silent periodic /version.json check (auto-reloads ONLY when explicitly opted in via ?autoreload=1)
const VERSION_POLL_INTERVAL_MS = 5 * 60 * 1000;
let initialKnownVersion = APP_BUILD_VERSION;

async function checkForUpdate() {
  try {
    const res = await fetch(`./version.json?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return;
    const data = await res.json();
    const remoteVersion = typeof data?.version === 'string' ? data.version.trim() : '';
    if (!remoteVersion) return;

    if (remoteVersion !== initialKnownVersion && config.autoReload) {
      window.location.reload();
    }
  } catch (_err) {
    // Ignore transient offline errors
  }
}

window.setInterval(checkForUpdate, VERSION_POLL_INTERVAL_MS);

// Clean GPU teardown on unload
window.addEventListener('beforeunload', () => {
  engine?.dispose();
});
