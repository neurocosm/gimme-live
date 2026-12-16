/**
 * Gimme-TV — Three.js Multi-Layer Generative Visual Engine
 * Combines 28 full-screen morphing GLSL procedural canvases, 13 modular atmospheric
 * middle layers, and 23 translucent 3D subjects driven by a polyrhythmic 4-clock
 * shuffle engine, 12 contrasting Cosine Color Palettes, and silent dynamic resolution scaling.
 */

import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// Rotating poetic mode names
const MODE_NAMES = ['AETHER', 'LUCID', 'PRISM', 'REVERIE', 'DRIFT'];

// 12 Contrasting Curated Cosine Color Palettes across 6 distinct hue families
// color(t) = a + b * cos(2π(c * t + d))
const PALETTES = [
  {
    name: 'James Webb',
    mood: 'Astral',
    family: 'astral',
    a: new THREE.Vector3(0.18, 0.16, 0.28),
    b: new THREE.Vector3(0.45, 0.36, 0.44),
    c: new THREE.Vector3(1.0, 0.9, 0.85),
    d: new THREE.Vector3(0.08, 0.26, 0.56),
    key: new THREE.Color('#ffd39e'),
    rim: new THREE.Color('#63b3ff'),
    accent: new THREE.Color('#e27d60'),
    fog: new THREE.Color('#070914'),
  },
  {
    name: 'Molten Corona',
    mood: 'Solar',
    family: 'warm',
    a: new THREE.Vector3(0.30, 0.12, 0.08),
    b: new THREE.Vector3(0.50, 0.34, 0.22),
    c: new THREE.Vector3(1.0, 0.9, 0.75),
    d: new THREE.Vector3(0.02, 0.16, 0.36),
    key: new THREE.Color('#ffbe76'),
    rim: new THREE.Color('#ff5e57'),
    accent: new THREE.Color('#f9ca24'),
    fog: new THREE.Color('#140608'),
  },
  {
    name: 'Bioluminescent Abyss',
    mood: 'Abyssal',
    family: 'abyssal',
    a: new THREE.Vector3(0.05, 0.22, 0.32),
    b: new THREE.Vector3(0.22, 0.44, 0.48),
    c: new THREE.Vector3(0.9, 1.0, 0.95),
    d: new THREE.Vector3(0.48, 0.14, 0.24),
    key: new THREE.Color('#4fffe0'),
    rim: new THREE.Color('#38bdf8'),
    accent: new THREE.Color('#14b8a6'),
    fog: new THREE.Color('#030d18'),
  },
  {
    name: 'Emerald Canopy',
    mood: 'Verdant',
    family: 'botanical',
    a: new THREE.Vector3(0.08, 0.26, 0.16),
    b: new THREE.Vector3(0.28, 0.46, 0.30),
    c: new THREE.Vector3(0.85, 1.0, 0.8),
    d: new THREE.Vector3(0.28, 0.06, 0.42),
    key: new THREE.Color('#86efac'),
    rim: new THREE.Color('#fde047'),
    accent: new THREE.Color('#10b981'),
    fog: new THREE.Color('#04120c'),
  },
  {
    name: 'Cathedral Amethyst',
    mood: 'Velvet',
    family: 'royal',
    a: new THREE.Vector3(0.26, 0.11, 0.28),
    b: new THREE.Vector3(0.44, 0.30, 0.42),
    c: new THREE.Vector3(1.0, 0.85, 1.0),
    d: new THREE.Vector3(0.86, 0.18, 0.42),
    key: new THREE.Color('#f7b2d9'),
    rim: new THREE.Color('#c084fc'),
    accent: new THREE.Color('#f59e0b'),
    fog: new THREE.Color('#100618'),
  },
  {
    name: 'Copper & Verdigris',
    mood: 'Patina',
    family: 'mineral',
    a: new THREE.Vector3(0.22, 0.20, 0.18),
    b: new THREE.Vector3(0.42, 0.36, 0.32),
    c: new THREE.Vector3(0.95, 0.85, 0.9),
    d: new THREE.Vector3(0.05, 0.38, 0.52),
    key: new THREE.Color('#f59e6c'),
    rim: new THREE.Color('#2dd4bf'),
    accent: new THREE.Color('#d97706'),
    fog: new THREE.Color('#0b1012'),
  },
  {
    name: 'Sakura Pearl',
    mood: 'Blossom',
    family: 'royal',
    a: new THREE.Vector3(0.32, 0.18, 0.24),
    b: new THREE.Vector3(0.42, 0.34, 0.36),
    c: new THREE.Vector3(0.9, 0.85, 0.95),
    d: new THREE.Vector3(0.94, 0.22, 0.34),
    key: new THREE.Color('#fbcfe8'),
    rim: new THREE.Color('#fde68a'),
    accent: new THREE.Color('#f472b6'),
    fog: new THREE.Color('#160a12'),
  },
  {
    name: 'Boreal Aurora',
    mood: 'Boreal',
    family: 'botanical',
    a: new THREE.Vector3(0.08, 0.25, 0.26),
    b: new THREE.Vector3(0.28, 0.48, 0.44),
    c: new THREE.Vector3(0.95, 1.0, 1.1),
    d: new THREE.Vector3(0.32, 0.08, 0.52),
    key: new THREE.Color('#6ee7b7'),
    rim: new THREE.Color('#818cf8'),
    accent: new THREE.Color('#34d399'),
    fog: new THREE.Color('#041118'),
  },
  {
    name: 'Desert Terracotta',
    mood: 'Ochre',
    family: 'warm',
    a: new THREE.Vector3(0.32, 0.16, 0.12),
    b: new THREE.Vector3(0.44, 0.32, 0.26),
    c: new THREE.Vector3(0.9, 0.85, 0.8),
    d: new THREE.Vector3(0.04, 0.22, 0.44),
    key: new THREE.Color('#fdba74'),
    rim: new THREE.Color('#fb7185'),
    accent: new THREE.Color('#ea580c'),
    fog: new THREE.Color('#160a08'),
  },
  {
    name: 'Gilded Obsidian',
    mood: 'Gilded',
    family: 'mineral',
    a: new THREE.Vector3(0.24, 0.19, 0.11),
    b: new THREE.Vector3(0.46, 0.38, 0.22),
    c: new THREE.Vector3(1.0, 0.92, 0.78),
    d: new THREE.Vector3(0.06, 0.14, 0.32),
    key: new THREE.Color('#fde68a'),
    rim: new THREE.Color('#f59e0b'),
    accent: new THREE.Color('#fef3c7'),
    fog: new THREE.Color('#0c0905'),
  },
  {
    name: 'Pelagic Indigo',
    mood: 'Pelagic',
    family: 'abyssal',
    a: new THREE.Vector3(0.08, 0.16, 0.32),
    b: new THREE.Vector3(0.26, 0.38, 0.48),
    c: new THREE.Vector3(1.0, 0.95, 0.9),
    d: new THREE.Vector3(0.55, 0.24, 0.10),
    key: new THREE.Color('#7dd3fc'),
    rim: new THREE.Color('#a78bfa'),
    accent: new THREE.Color('#0ea5e9'),
    fog: new THREE.Color('#040918'),
  },
  {
    name: 'Opaline Glass',
    mood: 'Opaline',
    family: 'astral',
    a: new THREE.Vector3(0.22, 0.22, 0.30),
    b: new THREE.Vector3(0.38, 0.36, 0.42),
    c: new THREE.Vector3(1.0, 1.0, 1.0),
    d: new THREE.Vector3(0.0, 0.33, 0.67),
    key: new THREE.Color('#f5d0fe'),
    rim: new THREE.Color('#67e8f9'),
    accent: new THREE.Color('#c4b5fd'),
    fog: new THREE.Color('#090b16'),
  },
];

// ============================================================
// 3-LAYER VISUAL FOUNDATION (Back -> Middle -> Front)
// Strictly 1 Canvas + 1 Atmosphere + 1 Subject/Open Vista at a time
// ============================================================

// Layer 1: Canvas — Full-Screen Procedural Foundation Graphics (0..15)
const SHADER_WORLDS = [
  { id: 0, key: 'julia', noun: 'Filament', realm: 'abstract', aquatic: false },
  { id: 1, key: 'kaleidoscope', noun: 'Mandala', realm: 'abstract', aquatic: false },
  { id: 2, key: 'stainedGlass', noun: 'Cathedral', realm: 'abstract', aquatic: false },
  { id: 3, key: 'nebula', noun: 'Supernova', realm: 'space', aquatic: false },
  { id: 4, key: 'caustics', noun: 'Caustics', realm: 'sea', aquatic: true },
  { id: 5, key: 'aurora', noun: 'Aurora', realm: 'space', aquatic: false },
  { id: 6, key: 'liquidOil', noun: 'Mirage', realm: 'abstract', aquatic: false },
  { id: 7, key: 'prismGeode', noun: 'Prism', realm: 'abstract', aquatic: false },
  { id: 8, key: 'mycelium', noun: 'Mycelium', realm: 'earth', aquatic: false },
  { id: 9, key: 'canopy', noun: 'Canopy', realm: 'earth', aquatic: false },
  { id: 10, key: 'cloudscape', noun: 'Cirrus', realm: 'earth', aquatic: false },
  { id: 11, key: 'silkFire', noun: 'Ember', realm: 'abstract', aquatic: false },
  { id: 12, key: 'stormLightning', noun: 'Tempest', realm: 'earth', aquatic: false },
  { id: 13, key: 'dunes', noun: 'Dunes', realm: 'earth', aquatic: false },
  { id: 14, key: 'inkWash', noun: 'Sumi', realm: 'abstract', aquatic: false },
  { id: 15, key: 'cathedralBeams', noun: 'Solstice', realm: 'earth', aquatic: false },
  { id: 16, key: 'watercolorMountains', noun: 'Aquarelle', realm: 'earth', aquatic: false },
  { id: 17, key: 'watercolorCoast', noun: 'Estuary', realm: 'sea', aquatic: true },
  { id: 18, key: 'watercolorBlooms', noun: 'Wash', realm: 'abstract', aquatic: false },
  { id: 19, key: 'impastoSky', noun: 'Impasto', realm: 'abstract', aquatic: false },
  { id: 20, key: 'kintsugiLacquer', noun: 'Kintsugi', realm: 'abstract', aquatic: false },
  { id: 21, key: 'ukiyoeWaves', noun: 'Ukiyo', realm: 'sea', aquatic: true },
  { id: 22, key: 'peeledPaint', noun: 'Patina', realm: 'abstract', aquatic: false },
  { id: 23, key: 'mainframeBokeh', noun: 'Relay', realm: 'science', aquatic: false },
  { id: 24, key: 'spectralVortex', noun: 'Spectral Vortex', vortexMood: 'Spectral Vortex', realm: 'space', aquatic: false },
];

// Layer 2: Atmosphere — Middle Environmental Layer Keys (0..12)
const ATMOS_TYPES = [
  'stars', 'underwater', 'forest', 'snow', 'rain', 'embers',
  'comets', 'mist', 'pollen', 'glyphDust', 'goldLeaf', 'pondRipples', 'globeGrid',
];

// Layer 3: Subjects — Top Interchangeable Translucent 3D Elements (0..22)
const THREE_WORLDS = [
  { id: 0, key: 'tunnel', noun: 'Sanctuary', realm: 'science', aquatic: false },
  { id: 1, key: 'planet', noun: 'Horizon', realm: 'space', aquatic: false },
  { id: 2, key: 'biolum', noun: 'Reef', realm: 'sea', aquatic: true },
  { id: 3, key: 'supernova', noun: 'Singularity', realm: 'space', aquatic: false },
  { id: 4, key: 'orrery', noun: 'Orrery', realm: 'space', aquatic: false },
  { id: 5, key: 'openVista', noun: 'Expanse', realm: 'vista', aquatic: false },
  { id: 6, key: 'mushrooms', noun: 'Mycelia', realm: 'earth', aquatic: false },
  { id: 7, key: 'willow', noun: 'Willow', realm: 'earth', aquatic: false },
  { id: 8, key: 'icicles', noun: 'Glacier', realm: 'earth', aquatic: false },
  { id: 9, key: 'galaxy', noun: 'Andromeda', realm: 'space', aquatic: false },
  { id: 10, key: 'hearts', noun: 'Pulse', realm: 'artifacts', aquatic: false },
  { id: 11, key: 'constellations', noun: 'Constellation', realm: 'space', aquatic: false },
  { id: 12, key: 'eclipse', noun: 'Corona', realm: 'space', aquatic: false },
  { id: 13, key: 'manta', noun: 'Manta', realm: 'sea', aquatic: true },
  { id: 14, key: 'melody', noun: 'Melody', realm: 'artifacts', aquatic: false },
  { id: 15, key: 'glassFish', noun: 'Shoal', realm: 'sea', aquatic: true },
  { id: 16, key: 'dandelion', noun: 'Wishes', realm: 'earth', aquatic: false },
  { id: 17, key: 'seashells', noun: 'Shells', realm: 'sea', aquatic: true },
  { id: 18, key: 'woodland', noun: 'Woodland', realm: 'earth', aquatic: false },
  { id: 19, key: 'arcana', noun: 'Arcana', realm: 'artifacts', aquatic: false },
  { id: 20, key: 'raptors', noun: 'Raptors', realm: 'sky', aquatic: false },
  { id: 21, key: 'skyLanterns', noun: 'Lanterns', realm: 'artifacts', aquatic: false },
  { id: 22, key: 'wireframeEarth', noun: 'Terra', realm: 'space', aquatic: false },
];

// 4-Clock Asynchronous Polyrhythmic Timings (prime-offset durations + +/-7..9s jitter per transition)
// Each layer draws from its own shuffled deck and bleeds organically into the next out of phase.
const LAYER_CLOCK_SPEC = {
  canvas:  { baseSec: 137.0, jitterSec: 8.0, fadeSec: 20.0 },
  atmos:   { baseSec: 97.0,  jitterSec: 7.0, fadeSec: 16.0 },
  subject: { baseSec: 113.0, jitterSec: 9.0, fadeSec: 18.0 },
  palette: { baseSec: 157.0, jitterSec: 9.0, fadeSec: 32.0 },
};

// Full-frame symmetric 16:9 gallery zones for Layer 3 3D subjects (balanced across both
// left and right halves while avoiding static dead-center parking so subjects glide cinematically).
const SUBJECT_GALLERY_ZONES = [
  { id: 'upperLeft',   xMin: -6.2, xMax: -2.4, yMin:  1.7, yMax:  3.2 },
  { id: 'lowerLeft',   xMin: -6.0, xMax: -2.2, yMin: -3.1, yMax: -1.6 },
  { id: 'midFarLeft',  xMin: -6.8, xMax: -3.6, yMin: -1.1, yMax:  1.1 },
  { id: 'upperRight',  xMin:  2.4, xMax:  6.2, yMin:  1.7, yMax:  3.2 },
  { id: 'lowerRight',  xMin:  2.2, xMax:  6.0, yMin: -3.1, yMax: -1.6 },
  { id: 'midFarRight', xMin:  3.6, xMax:  6.8, yMin: -1.1, yMax:  1.1 },
  { id: 'upperCenter', xMin: -1.8, xMax:  1.8, yMin:  2.0, yMax:  3.3 },
  { id: 'lowerCenter', xMin: -1.8, xMax:  1.8, yMin: -3.3, yMax: -2.0 },
];

// Full-frame symmetric breathing focal territories for Layer 1 backdrops across left, center, and right regions
const BG_FOCAL_ZONES = [
  { xMin: -1.38, xMax: -0.45, yMin:  0.22, yMax:  0.76 }, // Upper-left
  { xMin: -1.38, xMax: -0.45, yMin: -0.76, yMax: -0.22 }, // Lower-left
  { xMin:  0.45, xMax:  1.38, yMin:  0.22, yMax:  0.76 }, // Upper-right
  { xMin:  0.45, xMax:  1.38, yMin: -0.76, yMax: -0.22 }, // Lower-right
  { xMin: -1.45, xMax: -0.82, yMin: -0.36, yMax:  0.36 }, // Far-left
  { xMin:  0.82, xMax:  1.45, yMin: -0.36, yMax:  0.36 }, // Far-right
  { xMin: -0.42, xMax:  0.42, yMin:  0.30, yMax:  0.80 }, // Upper-center
  { xMin: -0.42, xMax:  0.42, yMin: -0.80, yMax: -0.30 }, // Lower-center
];

// Fisher-Yates No-Repeat Shuffled Deck (plays every card once before reshuffling, never repeating across seam)
class ShuffleDeck {
  constructor(items) {
    this.items = items.slice();
    this.bag = [];
    this.lastItem = null;
  }

  _refill() {
    this.bag = this.items.slice();
    for (let i = this.bag.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = this.bag[i];
      this.bag[i] = this.bag[j];
      this.bag[j] = tmp;
    }
    // Avoid immediate back-to-back repeat across reshuffle boundary
    if (this.bag.length > 1 && this.bag[this.bag.length - 1] === this.lastItem) {
      const swapIdx = Math.floor(Math.random() * (this.bag.length - 1));
      const tmp = this.bag[this.bag.length - 1];
      this.bag[this.bag.length - 1] = this.bag[swapIdx];
      this.bag[swapIdx] = tmp;
    }
  }

  next(avoidPredicate = null) {
    if (this.bag.length === 0) this._refill();
    if (typeof avoidPredicate === 'function') {
      for (let i = this.bag.length - 1; i >= 0; i--) {
        if (!avoidPredicate(this.bag[i])) {
          const picked = this.bag.splice(i, 1)[0];
          this.lastItem = picked;
          return picked;
        }
      }
    }
    const picked = this.bag.pop();
    this.lastItem = picked;
    return picked;
  }
}

function rollClockDuration(spec) {
  return spec.baseSec + (Math.random() * 2.0 - 1.0) * spec.jitterSec;
}

// Silent automatic dynamic resolution tiers (smoothly scales GPU load on Smart TVs / tablets)
const RENDER_TIERS = [0.44, 0.54, 0.66, 0.80, 1.0, 1.25, 1.5];

const SOFTWARE_GL_PATTERN = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i;

function createSoftGlowTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
  grad.addColorStop(0.24, 'rgba(255, 255, 255, 0.72)');
  grad.addColorStop(0.55, 'rgba(255, 255, 255, 0.18)');
  grad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// Sculpted organic curved leaf / blossom petal geometry for drifting Forest FX
function createCurvedLeafGeometry() {
  const geo = new THREE.PlaneGeometry(0.46, 0.92, 4, 6);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const yn = (y + 0.46) / 0.92; // 0..1 base to tip
    // Taper smoothly into a graceful pointed willow leaf / petal silhouette
    const widthProfile = Math.sin(yn * Math.PI) * (0.4 + 0.65 * Math.sin(yn * Math.PI * 0.85));
    const nx = x * widthProfile;
    // Gentle organic cup & arc curl
    const nz = Math.sin(yn * Math.PI) * 0.11 - Math.abs(nx) * 0.16;
    pos.setXYZ(i, nx, y, nz);
  }
  geo.computeVertexNormals();
  return geo;
}

// ============================================================
// LAYER 1: FULL-SCREEN MORPHING GLSL BACKDROP SHADER (11 WORLDS)
// ============================================================
const BACKDROP_VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.9999, 1.0);
  }
`;

const BACKDROP_FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 vUv;

  uniform float uTime;
  uniform float uBgTime;
  uniform float uColorTime;
  uniform vec2 uMoonPos;
  uniform vec2 uResolution;
  uniform float uSceneA;
  uniform float uSceneB;
  uniform float uMorph;
  uniform float uTwist;
  uniform float uKaleido;
  uniform float uQuality;
  uniform float uUnderwater;
  uniform vec3 uPalA;
  uniform vec3 uPalB;
  uniform vec3 uPalC;
  uniform vec3 uPalD;
  uniform vec4 uFocal0;
  uniform vec4 uFocal1;
  uniform vec4 uFocal2;

  #define PI 3.14159265359
  #define TAU 6.28318530718

  mat2 rot(float a) {
    float c = cos(a), s = sin(a);
    return mat2(c, -s, s, c);
  }

  vec3 palette(float t) {
    return clamp(uPalA + uPalB * cos(TAU * (uPalC * t + uPalD)), 0.0, 1.35);
  }

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  vec2 hash22(vec2 p) {
    vec3 a = fract(p.xyx * vec3(123.34, 234.34, 345.65));
    a += dot(a, a + 34.45);
    return fract(vec2(a.x * a.y, a.y * a.z));
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 m = mat2(0.8, 0.6, -0.6, 0.8);
    int oct = uQuality > 0.65 ? 5 : (uQuality > 0.30 ? 4 : 3);
    for (int i = 0; i < 5; i++) {
      if (i >= oct) break;
      v += a * vnoise(p);
      p = m * p * 2.02 + vec2(0.13, -0.17);
      a *= 0.5;
    }
    return v;
  }

  // Lightweight 2- and 3-octave FBM helpers for fast painterly granulation & washes
  float fbm2(vec2 p) {
    mat2 m = mat2(0.8, 0.6, -0.6, 0.8);
    float v = 0.55 * vnoise(p);
    p = m * p * 2.02 + vec2(0.13, -0.17);
    v += 0.32 * vnoise(p);
    return v;
  }

  float fbm3(vec2 p) {
    mat2 m = mat2(0.8, 0.6, -0.6, 0.8);
    float v = 0.52 * vnoise(p);
    p = m * p * 2.02 + vec2(0.13, -0.17);
    v += 0.28 * vnoise(p);
    p = m * p * 2.02 + vec2(0.13, -0.17);
    v += 0.16 * vnoise(p);
    return v;
  }

  // World 0: Silk Julia Fractal
  vec3 renderJulia(vec2 p, float t) {
    vec2 z = p * (1.22 + 0.18 * sin(t * 0.09));
    z *= rot(t * 0.035);
    vec2 c = vec2(-0.745, 0.186) + 0.048 * vec2(cos(t * 0.068), sin(t * 0.059));
    float trapMin = 10.0;
    float trapLine = 10.0;
    float iterSmooth = 0.0;
    int maxIter = uQuality > 0.65 ? 40 : (uQuality > 0.30 ? 30 : 22);

    for (int i = 0; i < 40; i++) {
      if (i >= maxIter) break;
      z = vec2(z.x * z.x - z.y * z.y, 2.0 * z.x * z.y) + c;
      float r2 = dot(z, z);
      trapMin = min(trapMin, r2);
      trapLine = min(trapLine, abs(z.x * z.y));
      if (r2 > 16.0) {
        iterSmooth = float(i) - log2(log2(r2)) + 4.0;
        break;
      }
      iterSmooth = float(i);
    }

    float n = iterSmooth / float(maxIter);
    float glow = exp(-2.8 * sqrt(trapMin));
    float silk = exp(-6.5 * trapLine);
    vec3 col = palette(n * 1.45 + uColorTime * 0.015 + glow * 0.45);
    col *= (0.28 + 0.95 * pow(n, 0.72));
    col += palette(glow + 0.28 + uColorTime * 0.016) * (glow * 0.58 + silk * 0.45);
    return col * 0.85;
  }

  // World 1: Sacred Kaleidoscope Mandala
  vec3 renderKaleidoscope(vec2 p, float t) {
    vec2 q = p * rot(t * 0.028);
    float r = length(q);
    float a = atan(q.y, q.x);
    float petals = 6.0 + 2.0 * floor(0.5 + 0.5 * sin(t * 0.04) * 2.0 + 1.0);
    float seg = TAU / max(petals, 6.0);
    a = mod(a + PI, seg);
    a = abs(a - seg * 0.5);
    vec2 kp = vec2(cos(a), sin(a)) * r;

    vec2 w1 = vec2(fbm(kp * 2.2 + t * 0.04), fbm(kp * 2.2 - t * 0.035 + 4.2));
    float field = fbm(kp * 3.1 + w1 * 1.85 - vec2(t * 0.03, 0.0));
    float rings = 0.5 + 0.5 * sin(r * 11.0 - t * 0.18 + field * 6.0);
    float filigree = pow(1.0 - abs(sin(kp.y * 14.0 + field * 4.0)), 6.0);

    vec3 col = palette(field * 1.3 + r * 0.35 + uColorTime * 0.014);
    col *= (0.42 + 0.65 * rings);
    col += palette(field + 0.42) * filigree * 0.48;
    col *= smoothstep(1.9, 0.15, r * 0.85);
    return col * 0.9;
  }

  // World 2: Luminous Stained Glass Cathedral
  vec3 renderStainedGlass(vec2 p, float t) {
    vec2 q = p * rot(t * 0.018);
    float r = length(q);
    float a = atan(q.y, q.x);
    float fold = TAU / 8.0;
    vec2 rose = vec2(cos(abs(mod(a + PI, fold) - fold * 0.5)), sin(abs(mod(a + PI, fold) - fold * 0.5))) * r;
    vec2 uv = mix(q, rose, 0.42 + 0.25 * sin(t * 0.05)) * 2.75;
    uv += vec2(sin(t * 0.04) * 0.4, cos(t * 0.035) * 0.4);

    vec2 n = floor(uv);
    vec2 f = fract(uv);

    float md1 = 8.0;
    float md2 = 8.0;
    vec2 bestCell = vec2(0.0);

    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 g = vec2(float(i), float(j));
        vec2 o = hash22(n + g);
        o = 0.5 + 0.42 * sin(t * 0.18 + TAU * o);
        vec2 diff = g + o - f;
        float d = length(diff);
        if (d < md1) {
          md2 = md1;
          md1 = d;
          bestCell = n + g;
        } else if (d < md2) {
          md2 = d;
        }
      }
    }

    float edge = md2 - md1;
    float leadLine = smoothstep(0.025, 0.095, edge);
    float bevelGlow = exp(-edge * 14.0) * 0.55;
    float cellId = hash21(bestCell);
    float glassLight = 0.55 + 0.45 * sin(md1 * 5.0 - t * 0.2 + cellId * TAU);

    vec3 glassCol = palette(cellId * 1.15 + r * 0.25 + uColorTime * 0.014);
    float shimmer = fbm(uv * 1.8 + vec2(t * 0.06, -t * 0.04));
    glassCol *= (0.55 + 0.72 * glassLight * (0.7 + 0.5 * shimmer));
    glassCol += palette(cellId + 0.5) * bevelGlow;
    vec3 col = mix(vec3(0.02, 0.02, 0.04), glassCol, leadLine);
    col *= (0.7 + 0.55 * exp(-r * 0.95));
    return col * 0.88;
  }

  // World 3: Cosmic Nebula & Supernova Shockwave
  vec3 renderNebula(vec2 p, float t) {
    vec2 q = p * rot(t * 0.015);
    float r = length(q);

    vec2 warp1 = vec2(
      fbm(q * 1.45 + vec2(t * 0.024, -t * 0.018)),
      fbm(q * 1.45 + vec2(-t * 0.02, t * 0.026) + 5.2)
    );
    vec2 warp2 = vec2(
      fbm(q * 2.1 + warp1 * 1.7 + vec2(1.7, 9.2) + t * 0.015),
      fbm(q * 2.1 + warp1 * 1.7 + vec2(8.3, 2.8) - t * 0.014)
    );
    float cloud = fbm(q * 1.8 + warp2 * 1.65);

    float wavePhase = fract(t * 0.018);
    float waveR = wavePhase * 1.75;
    float shock = exp(-pow((r - waveR) * 8.5, 2.0)) * (1.0 - wavePhase) * (0.5 + 0.8 * cloud);
    float core = exp(-r * 2.6) * (0.65 + 0.5 * warp1.x);

    vec3 col = palette(cloud * 1.4 + warp2.x * 0.45 + uColorTime * 0.014);
    col *= smoothstep(0.18, 0.88, cloud) * 0.95;
    col += palette(warp1.y + 0.35) * shock * 0.9;
    col += palette(0.15 + uColorTime * 0.014) * core * 0.72;

    vec2 sg = floor(q * 28.0);
    vec2 sf = fract(q * 28.0) - 0.5;
    float rnd = hash21(sg);
    if (rnd > 0.965) {
      float twinkle = 0.55 + 0.45 * sin(uTime * 1.8 + rnd * 90.0);
      float star = smoothstep(0.14, 0.01, length(sf)) * twinkle;
      col += vec3(0.95, 0.97, 1.0) * star * 0.85;
    }

    return col;
  }

  // World 4: Underwater Bioluminescent Caustics & Ocean Wave Current
  vec3 renderCaustics(vec2 p, float t) {
    vec2 waveOffset = vec2(
      sin(p.y * 2.6 + t * 0.36) * 0.045 + cos(p.x * 1.8 - t * 0.24) * 0.025,
      cos(p.x * 2.2 + t * 0.30) * 0.035
    );
    vec2 q = (p + waveOffset) * 1.32;
    q.y -= t * 0.024;
    vec2 drift = vec2(sin(t * 0.05) * 0.34, cos(t * 0.04) * 0.22);

    vec2 c1 = q * 2.35 + drift;
    vec2 c2 = (q * rot(0.52)) * 2.85 - drift * 1.18;

    float w1 = fbm(c1 + vec2(fbm(c1 + t * 0.065), fbm(c1 - t * 0.052)));
    float w2 = fbm(c2 + vec2(fbm(c2 - t * 0.058), fbm(c2 + t * 0.048)));
    float caustic = pow(1.0 - abs(w1 - w2) * 1.9, 5.0);
    float deepWater = fbm(q * 1.15 + vec2(0.0, t * 0.032));

    float rayAngle = p.x * 4.4 + p.y * 1.35 + sin(t * 0.14) * 0.85;
    float rays = pow(0.5 + 0.5 * sin(rayAngle + fbm(p * 1.4 + t * 0.045) * 3.4), 4.0);
    rays *= smoothstep(-0.95, 0.98, p.y);
    float surfaceGlow = exp(-pow((1.05 - p.y) * 2.2, 2.0)) * (0.35 + 0.65 * caustic);

    vec3 abyss = palette(0.68 + deepWater * 0.35 + uColorTime * 0.012) * (0.26 + 0.40 * deepWater);
    vec3 web = palette(0.22 + caustic * 0.45 + uColorTime * 0.014) * caustic * 0.96;
    vec3 rayCol = palette(0.40 + uColorTime * 0.013) * (rays * 0.38 + surfaceGlow * 0.45);
    return abyss + web + rayCol;
  }

  // World 5: Silk Aurora Curtains
  vec3 renderAurora(vec2 p, float t) {
    vec3 col = palette(0.75 + p.y * 0.18 + uColorTime * 0.010) * (0.14 + 0.16 * smoothstep(-1.0, 0.9, p.y));

    for (int i = 0; i < 3; i++) {
      float fi = float(i);
      float xFlow = p.x * (1.25 + fi * 0.38) + sin(t * 0.055 + fi * 2.1) * 0.45;
      float ribbonCurve = sin(xFlow * 1.9 + t * (0.11 + fi * 0.025)) * 0.28
        + cos(xFlow * 0.85 - t * 0.07 + fi) * 0.18;
      float yRel = (p.y - ribbonCurve + 0.12 - fi * 0.16);

      float fold = fbm(vec2(xFlow * 2.6 + t * 0.04, yRel * 0.65 - t * 0.025));
      float curtain = exp(-abs(yRel - fold * 0.32) * (3.6 + fi * 0.7));
      float upwardTrail = smoothstep(-0.45, 0.25, yRel) * exp(-max(yRel, 0.0) * 1.45);
      float shimmer = 0.55 + 0.45 * sin(xFlow * 11.0 + fold * 7.0 - t * 0.22);

      vec3 ribbonCol = palette(0.18 + fi * 0.27 + fold * 0.55 + yRel * 0.35 + uColorTime * 0.014);
      col += ribbonCol * (curtain * 0.55 + upwardTrail * fold * 0.42) * shimmer * (0.72 - fi * 0.12);
    }

    float horizon = exp(-pow((p.y + 0.82) * 3.0, 2.0));
    col += palette(0.35 + uColorTime * 0.012) * horizon * 0.22;
    return col * 0.92;
  }

  // World 6: Liquid Oil & Iridescent Mercury
  vec3 renderLiquidOil(vec2 p, float t) {
    vec2 q = p * 1.18;
    vec2 v1 = vec2(
      fbm(q * 1.35 + vec2(t * 0.032, -t * 0.024)),
      fbm(q * 1.35 + vec2(-t * 0.028, t * 0.034) + 3.7)
    );
    vec2 v2 = vec2(
      fbm(q * 1.9 + v1 * 2.4 + vec2(t * 0.02, 5.1)),
      fbm(q * 1.9 + v1 * 2.4 + vec2(8.4, -t * 0.022))
    );
    float pool = fbm(q * 1.65 + v2 * 2.2);

    float contour = 0.5 + 0.5 * sin(pool * 13.5 + v1.x * 5.0 - t * 0.14);
    float ridge = pow(smoothstep(0.45, 0.96, contour), 3.0);
    float sheen = pow(max(0.0, 1.0 - abs(v2.x - v2.y) * 2.8), 4.0);

    vec3 base = palette(pool * 1.55 + v1.y * 0.55 + uColorTime * 0.014);
    vec3 irid = palette(pool * 2.2 + 0.42 + v2.x * 0.5);
    vec3 col = base * (0.44 + 0.62 * contour) + irid * (ridge * 0.42 + sheen * 0.58);
    return col * 0.86;
  }

  // World 7: Prism Crystal Geode
  vec3 renderPrismGeode(vec2 p, float t) {
    vec2 q = p * rot(t * 0.014) * 2.35;
    q += vec2(sin(t * 0.035) * 0.35, cos(t * 0.03) * 0.35);

    vec2 n = floor(q);
    vec2 f = fract(q);
    float md1 = 8.0;
    float md2 = 8.0;
    vec2 bestVec = vec2(0.0);
    vec2 bestCell = vec2(0.0);

    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 g = vec2(float(i), float(j));
        vec2 o = hash22(n + g);
        o = 0.5 + 0.38 * sin(t * 0.11 + TAU * o);
        vec2 diff = g + o - f;
        float d = dot(diff, diff);
        if (d < md1) {
          md2 = md1;
          md1 = d;
          bestVec = diff;
          bestCell = n + g;
        } else if (d < md2) {
          md2 = d;
        }
      }
    }

    float d1 = sqrt(md1);
    float d2 = sqrt(md2);
    float facetEdge = d2 - d1;
    float cellId = hash21(bestCell);

    vec2 facetN = normalize(bestVec + vec2(0.0001));
    vec2 beamDir = vec2(cos(t * 0.16), sin(t * 0.13));
    float spec = pow(max(0.0, dot(facetN, beamDir)), 3.2);
    float edgeHighlight = exp(-facetEdge * 18.0);

    vec3 facetCol = palette(cellId * 1.4 + dot(facetN, vec2(0.5, 0.8)) * 0.25 + uColorTime * 0.014);
    vec3 prismSpark = palette(cellId + spec * 0.65 + 0.33);
    vec3 col = facetCol * (0.42 + 0.58 * (1.0 - d1 * 0.65))
      + prismSpark * (spec * 0.68 + edgeHighlight * 0.52);

    float depthVignette = smoothstep(2.1, 0.2, length(p));
    return col * (0.62 + 0.45 * depthVignette) * 0.86;
  }

  // World 8: Luminous Mycelial Web (pulsing organic bioluminescent fungal network)
  vec3 renderMycelium(vec2 p, float t) {
    vec2 q = p * 2.15 + vec2(sin(t * 0.028) * 0.4, cos(t * 0.022) * 0.35);
    vec2 warp = vec2(fbm(q * 0.85 + t * 0.024), fbm(q * 0.85 - t * 0.021 + 4.8));
    vec2 uv = q + warp * 1.35;

    vec2 n = floor(uv);
    vec2 f = fract(uv);
    float md1 = 8.0;
    float md2 = 8.0;
    vec2 bestCell = vec2(0.0);

    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 g = vec2(float(i), float(j));
        vec2 o = hash22(n + g);
        o = 0.5 + 0.42 * sin(t * 0.12 + TAU * o);
        vec2 diff = g + o - f;
        float d = length(diff);
        if (d < md1) {
          md2 = md1;
          md1 = d;
          bestCell = n + g;
        } else if (d < md2) {
          md2 = d;
        }
      }
    }

    // Primary thick mycelium filaments + fine secondary root tendrils
    float ridge = md2 - md1;
    float strandMain = exp(-ridge * 14.5);
    float strandSoft = exp(-ridge * 4.5);
    float fineThreads = pow(1.0 - abs(fbm(uv * 2.4 + t * 0.03) * 2.0 - 1.0), 5.0);

    // Slow travelling bioluminescent nutrient pulses gliding along the fungal web
    float pulse = 0.45 + 0.55 * sin(length(p) * 3.8 - t * 0.34 + warp.x * 5.0);
    float sporeNode = exp(-md1 * 7.0) * (0.5 + 0.5 * sin(t * 0.42 + hash21(bestCell) * TAU));

    vec3 soil = palette(0.72 + warp.y * 0.32 + uColorTime * 0.010) * (0.16 + 0.24 * warp.x);
    vec3 webCol = palette(0.24 + warp.x * 0.5 + pulse * 0.28 + uColorTime * 0.014);
    vec3 col = soil
      + webCol * (strandMain * (0.75 + 0.65 * pulse) + strandSoft * 0.28)
      + palette(0.55 + warp.y * 0.4) * (fineThreads * 0.42 + sporeNode * 0.85);
    return col * 0.90;
  }

  // World 9: Unfurling Fractal Fern Canopy (golden-angle botanical spirals & sunlit foliage)
  vec3 renderCanopy(vec2 p, float t) {
    vec2 q = p * rot(sin(t * 0.035) * 0.14);
    float r = length(q);
    float a = atan(q.y, q.x);

    // Layered botanical logarithmic fern spiral + frond ribs
    float spiral1 = sin(log(max(r, 0.02)) * 7.5 - a * 5.0 - t * 0.22);
    float spiral2 = sin(log(max(r, 0.02)) * 12.0 + a * 8.0 + t * 0.16);
    float sway = fbm(q * 1.9 + vec2(t * 0.03, -t * 0.025));

    // Delicate feather-like fern leaflet venation
    float leafCoord = (a * 6.0 + log(max(r, 0.02)) * 4.0 + sway * 2.6);
    float frond = pow(0.5 + 0.5 * sin(leafCoord), 2.5);
    float pinnae = pow(0.5 + 0.5 * sin(r * 24.0 + spiral1 * 2.4 - t * 0.3), 3.0);
    float veins = frond * (0.45 + 0.55 * pinnae);

    // Dappled forest sunlight beams piercing through moving leaves
    float sunDapple = pow(fbm(q * 2.3 + vec2(sin(t * 0.04) * 0.6, cos(t * 0.035) * 0.5)), 2.2) * 1.6;
    float bokeh = exp(-abs(spiral1 + spiral2 * 0.5) * 3.2) * 0.45;

    vec3 foliage = palette(0.32 + sway * 0.52 + veins * 0.35 + uColorTime * 0.013) * (0.30 + 0.72 * veins);
    vec3 sunlit = palette(0.12 + sunDapple * 0.4 + uColorTime * 0.015) * (sunDapple * 0.55 + bokeh * 0.55);
    return (foliage + sunlit) * 0.88;
  }

  // World 10: Drifting Volumetric Cloudscape & Sunlit Mist
  vec3 renderCloudscape(vec2 p, float t) {
    // Slow wind-driven multi-depth cloud layers (high cirrus + billowing cumulus)
    vec2 windSlow = vec2(t * 0.026, sin(t * 0.018) * 0.06);
    vec2 windFast = vec2(t * 0.048, -cos(t * 0.015) * 0.05);

    vec2 q1 = p * vec2(0.85, 1.25) - windSlow;
    vec2 warp = vec2(fbm(q1 * 1.15 + 1.4), fbm(q1 * 1.15 + 6.7));
    float cumulus = fbm(q1 * 1.55 + warp * 1.35);

    vec2 q2 = p * vec2(1.35, 1.95) - windFast;
    float cirrus = fbm(q2 * 1.85 + vec2(warp.y * 0.9, -warp.x * 0.7));

    // Soft backlit silver-lining rim along cloud tops
    float lightSample = fbm((q1 + vec2(-0.08, 0.10)) * 1.55 + warp * 1.35);
    float silverLining = clamp((cumulus - lightSample) * 4.2, 0.0, 1.0);
    float cloudMask = smoothstep(0.30, 0.82, cumulus);
    float wispMask = smoothstep(0.42, 0.85, cirrus) * 0.55;

    // Sky twilight vertical gradient
    vec3 sky = palette(0.68 + p.y * 0.22 + uColorTime * 0.012) * (0.28 + 0.26 * smoothstep(-1.0, 1.0, p.y));
    vec3 cloudBody = palette(0.28 + cumulus * 0.55 + uColorTime * 0.014) * (0.45 + 0.65 * cloudMask);
    vec3 rimGlow = palette(0.08 + uColorTime * 0.015) * (silverLining * 0.78 + wispMask * 0.45);

    vec3 col = mix(sky, cloudBody, cloudMask * 0.82) + rimGlow;
    return col * 0.92;
  }

  // World 11: Silk Fire / Solar Flames (slow-motion undulating liquid flame ribbons rising into dark velvet sky)
  vec3 renderSilkFire(vec2 p, float t) {
    float rise1 = t * 0.14;
    float rise2 = t * 0.21;

    // Gentle upward vertical fade so upper screen remains calm and open
    float heightFade = smoothstep(1.05, -0.82, p.y);
    float emberBase = smoothstep(0.35, -1.05, p.y);

    // Two layered slow-motion warped silk ribbons
    vec2 q1 = vec2(p.x * 1.15 + sin(p.y * 1.6 - rise1) * 0.18, p.y * 0.9 - rise1);
    float w1 = fbm(q1 * 1.65 + vec2(fbm(q1 * 1.2 + 2.3), -rise1 * 0.4));

    vec2 q2 = vec2(p.x * 1.65 - cos(p.y * 2.0 - rise2) * 0.14, p.y * 1.15 - rise2);
    float w2 = fbm(q2 * 2.05 + vec2(-w1 * 0.85, w1 * 0.55));

    float flameVeil = smoothstep(0.28, 0.84, w1 * 0.62 + w2 * 0.52) * heightFade;
    float hotCore = pow(clamp(flameVeil * (0.65 + 0.55 * emberBase), 0.0, 1.0), 2.1);
    float silkEdge = smoothstep(0.42, 0.72, w2) * smoothstep(0.92, -0.55, p.y) * 0.45;

    // Velvety dark backdrop enriched by active palette warmed toward molten amber/crimson
    vec3 deepBg = palette(0.74 + p.y * 0.14 + uColorTime * 0.010) * (0.14 + 0.16 * emberBase);
    vec3 fireMid = mix(palette(0.18 + w1 * 0.45 + uColorTime * 0.013), vec3(0.95, 0.34, 0.12), 0.36);
    vec3 fireGold = mix(palette(0.06 + w2 * 0.25 + uColorTime * 0.015), vec3(1.0, 0.78, 0.38), 0.42);

    vec3 col = deepBg + fireMid * flameVeil * 0.78 + fireGold * (hotCore * 0.85 + silkEdge * 0.42);
    return col * 0.92;
  }

  // World 12: Deep Storm & Silent Heat Lightning (side-flank angled strikes, sky crawlers, twin leaders & sheet glow)
  vec3 renderStormLightning(vec2 p, float t) {
    vec2 drift1 = vec2(t * 0.024, sin(t * 0.014) * 0.04);
    vec2 drift2 = vec2(t * 0.042, -cos(t * 0.012) * 0.03);

    vec2 q1 = p * vec2(0.88, 1.25) - drift1;
    vec2 warp = vec2(fbm(q1 * 1.1 + 3.1), fbm(q1 * 1.1 + 7.9));
    float cloudA = fbm(q1 * 1.6 + warp * 1.25);
    float cloudB = fbm((p * vec2(1.4, 1.9) - drift2) * 1.7 + warp * 0.65);

    // Organic non-metronomic storm rhythm (~7–10s per cycle on real uTime so lightning remains crisp & natural)
    float cycle = uTime * 0.122 + sin(uTime * 0.043) * 0.34;
    float epoch = floor(cycle);
    float phase = fract(cycle);

    float hSpecies = hash21(vec2(epoch, 7.13));
    float hSide = hash21(vec2(epoch, 19.7));
    float hPos = hash21(vec2(epoch, 31.4));
    float hAng = hash21(vec2(epoch, 47.9));
    float hJag = hash21(vec2(epoch, 61.2));
    float hTint = hash21(vec2(epoch, 83.6));

    // Vary dwell & fade profile subtly per strike (never harsh strobing)
    float peakEnd = 0.44 + hJag * 0.20;
    float arcEnv = smoothstep(0.05, 0.19, phase) * (1.0 - smoothstep(0.22, peakEnd, phase));
    float afterglow = smoothstep(0.03, 0.24, phase) * (1.0 - smoothstep(0.24, 0.84, phase));

    // Push origins away from dead center onto the left or right flanks (wide-screen composition)
    float sideSign = hSide < 0.56 ? -1.0 : 1.0;
    float flankX = sideSign * (0.64 + hPos * 0.78);

    // 4 Distinct Lightning Species:
    //   A (< 0.36): Angled side-flank spider bolt with 2 distinct branches
    //   B (< 0.64): High horizontal / shallow-angled cloud-to-cloud anvil crawler
    //   C (< 0.85): Steeper diagonal twin-leader ribbon bolt on the outer wing
    //   D (>= 0.85): Distant silent sheet-lightning cloud-belly bloom (no harsh bolt)
    bool isCrawler = (hSpecies >= 0.36 && hSpecies < 0.64);
    bool isTwin = (hSpecies >= 0.64 && hSpecies < 0.85);
    bool isSheet = (hSpecies >= 0.85);

    vec2 origin;
    float theta;
    float boltLen;
    if (isCrawler) {
      // Sweep horizontally or at a shallow diagonal across upper/mid clouds inward from a side edge
      origin = vec2(sideSign * (1.08 + hPos * 0.42), 0.18 + hAng * 0.68);
      theta = -sideSign * (1.12 + hAng * 0.38);
      boltLen = 1.25 + hJag * 0.55;
    } else if (isTwin) {
      origin = vec2(flankX, 0.82 + hAng * 0.24);
      theta = -sideSign * (0.28 + hAng * 0.42);
      boltLen = 1.35 + hJag * 0.42;
    } else {
      origin = vec2(flankX, 0.86 + hAng * 0.20);
      float inward = (hAng - 0.35) * 0.88;
      theta = -sideSign * (0.22 + abs(inward) * 0.58) * (hAng > 0.78 ? -1.0 : 1.0);
      boltLen = 1.28 + hJag * 0.48;
    }

    // Transform pixel into rotated local bolt coordinates (along = travel axis, across = lateral offset)
    vec2 lp = rot(theta) * (p - origin);
    float along = -lp.y;
    float across = lp.x;
    float uAlong = clamp(along / max(boltLen, 0.01), 0.0, 1.0);
    float spanMask = smoothstep(-0.06, 0.14, along) * smoothstep(boltLen + 0.12, boltLen * 0.72, along);

    // Per-strike randomized jaggedness frequency, kink amplitude, and core crispness
    float jagFreq = 2.8 + hJag * 3.2;
    float jagAmp = (isCrawler ? 0.34 : 0.24) + hPos * 0.26;
    float jagCoarse = (fbm(vec2(along * jagFreq + epoch * 4.7, epoch * 1.9)) - 0.5) * jagAmp;
    float jagFine = (vnoise(vec2(along * jagFreq * 2.5 + epoch * 2.3, 3.7)) - 0.5) * (jagAmp * 0.32);
    float boltPath = (jagCoarse + jagFine) * smoothstep(0.0, 0.22, uAlong);
    float dMain = abs(across - boltPath);

    float coreSharp = 30.0 + hPos * 26.0;
    float mainCore = exp(-dMain * coreSharp) * spanMask;
    float mainAura = exp(-dMain * (5.2 + hJag * 3.0)) * spanMask;

    // Fork 1 (primary side branch splitting at randomized height & angle)
    float f1Start = 0.18 + hash21(vec2(epoch, 9.1)) * 0.28;
    float f1Dir = hash21(vec2(epoch, 63.2)) > 0.5 ? 1.0 : -1.0;
    float f1Len = 0.34 + hash21(vec2(epoch, 27.5)) * 0.32;
    float f1T = uAlong - f1Start;
    float f1Mask = smoothstep(0.0, 0.05, f1T) * smoothstep(f1Len, 0.02, f1T) * spanMask;
    float f1Jag = (vnoise(vec2(along * 6.4 + epoch * 3.1, 2.7)) - 0.5) * 0.17;
    float f1Path = boltPath + f1Dir * max(f1T, 0.0) * (0.58 + hAng * 0.45) + f1Jag * smoothstep(0.0, 0.16, f1T);
    float fork1Core = exp(-abs(across - f1Path) * (coreSharp * 1.28)) * f1Mask;

    // Fork 2 (secondary opposing or trailing tendril — especially expressive on spider & crawler strikes)
    float f2Start = 0.42 + hash21(vec2(epoch, 51.8)) * 0.24;
    float f2Dir = -f1Dir;
    float f2Len = 0.24 + hash21(vec2(epoch, 74.1)) * 0.28;
    float f2T = uAlong - f2Start;
    float f2Mask = smoothstep(0.0, 0.05, f2T) * smoothstep(f2Len, 0.02, f2T) * spanMask;
    float f2Jag = (vnoise(vec2(along * 7.8 + epoch * 5.9, 8.1)) - 0.5) * 0.14;
    float f2Path = boltPath + f2Dir * max(f2T, 0.0) * (0.48 + hJag * 0.42) + f2Jag * smoothstep(0.0, 0.14, f2T);
    float fork2Core = exp(-abs(across - f2Path) * (coreSharp * 1.45)) * f2Mask;

    // Twin leader partner filament (for Species C twin-ribbon bolts)
    float twinCore = 0.0;
    if (isTwin) {
      float sep = (0.09 + 0.11 * sin(uAlong * 4.2 + epoch)) * smoothstep(0.0, 0.25, uAlong);
      float twinJag = (vnoise(vec2(along * (jagFreq * 1.4) + epoch * 6.3, 9.4)) - 0.5) * 0.14;
      float dTwin = abs(across - (boltPath + f1Dir * sep + twinJag));
      twinCore = exp(-dTwin * (coreSharp * 1.15)) * spanMask * 0.78;
    }

    float boltEnergy = isSheet
      ? 0.0
      : (mainAura * 0.40 + (mainCore + fork1Core * 0.72 + fork2Core * 0.52 + twinCore) * 1.08) * arcEnv;

    // Internal cloud scatter positioned along the active flank (sheet lightning gets twin lush cloud-belly blooms)
    vec2 midCloud = origin + vec2(sin(theta), -cos(theta)) * (boltLen * 0.45);
    float cloudScatter = exp(-length(p - midCloud) * 1.18) * (0.42 + 0.68 * cloudA);
    if (isSheet) {
      vec2 sheetLobeB = vec2(flankX * 0.85, -0.15 + hAng * 0.72);
      cloudScatter += exp(-length(p - sheetLobeB) * 1.05) * (0.45 + 0.72 * cloudB) * 0.85;
    }

    vec3 twilightSky = palette(0.76 + p.y * 0.18 + uColorTime * 0.010) * 0.22;
    vec3 stormClouds = palette(0.54 + cloudA * 0.32 + cloudB * 0.16) * (0.20 + 0.38 * smoothstep(0.28, 0.82, cloudA));
    vec3 spectralShift = mix(vec3(0.78, 0.90, 1.0), vec3(0.95, 0.84, 1.0), hTint);
    vec3 boltTint = mix(palette(0.14 + hTint * 0.18 + uColorTime * 0.012), spectralShift, 0.54);

    vec3 col = mix(twilightSky, stormClouds, 0.78);
    col += boltTint * cloudScatter * afterglow * (isSheet ? 0.86 : 0.64);
    col += boltTint * boltEnergy;
    return col * 0.90;
  }

  // World 13: Desert Heat Dunes (layered wind-sculpted twilight sand ridges & gentle thermal horizon shimmer)
  vec3 renderDesertDunes(vec2 p, float t) {
    // Subtle rising heat-mirage shimmer close to the horizon
    float mirageZone = exp(-abs(p.y + 0.08) * 3.8);
    vec2 sp = p;
    sp.x += sin(p.y * 18.0 - t * 1.15 + p.x * 3.0) * 0.012 * mirageZone;

    // Warm desert twilight sky gradient with a soft glowing horizon band
    float skyT = smoothstep(-0.25, 1.0, sp.y);
    vec3 skyTop = palette(0.72 + uColorTime * 0.010) * 0.28;
    vec3 skyHorizon = mix(palette(0.14 + uColorTime * 0.012), vec3(0.98, 0.64, 0.34), 0.36) * 0.78;
    vec3 col = mix(skyHorizon, skyTop, pow(skyT, 0.78));

    // Soft low desert sun/moon aura gliding steadily right-to-left across the twilight sky
    float sunDist = length(sp - vec2(uMoonPos.x, max(0.22, uMoonPos.y - 0.10)));
    col += mix(palette(0.08), vec3(1.0, 0.86, 0.56), 0.48) * exp(-sunDist * 2.9) * 0.45;

    // 4 parallax receding sculpted sand ridges with wind-ripple shading
    for (int i = 0; i < 4; i++) {
      float fi = float(i);
      float drift = t * (0.014 + fi * 0.011);
      float xCoord = sp.x * (0.85 + fi * 0.32) + drift + fi * 2.1;
      float ridgeY = 0.06 - fi * 0.24
        + sin(xCoord * 1.35) * (0.14 - fi * 0.015)
        + cos(xCoord * 2.45 + fi * 1.4) * 0.055
        + (fbm(vec2(xCoord * 0.9, fi * 3.1)) - 0.5) * 0.08;

      float mask = smoothstep(ridgeY + 0.022, ridgeY - 0.012, sp.y);
      float crestRim = exp(-abs(sp.y - ridgeY) * 24.0) * smoothstep(ridgeY + 0.05, ridgeY - 0.02, sp.y);
      float slopeShadow = smoothstep(ridgeY, ridgeY - 0.42, sp.y);
      float ripples = 0.88 + 0.12 * sin((sp.x * 16.0 + sp.y * 28.0) * (1.0 + fi * 0.2) + fbm(sp * 4.5 + fi) * 4.0);

      vec3 duneTone = mix(
        mix(palette(0.24 + fi * 0.11 + uColorTime * 0.010), vec3(0.76, 0.42, 0.22), 0.35),
        palette(0.68 + fi * 0.06) * 0.22,
        slopeShadow * 0.72 + (3.0 - fi) * 0.08
      ) * ripples;
      vec3 rimLight = mix(palette(0.08 + uColorTime * 0.012), vec3(1.0, 0.82, 0.50), 0.42) * crestRim * (0.35 + fi * 0.12);

      col = mix(col, duneTone + rimLight, mask);
    }

    return col * 0.92;
  }

  // World 14: Ink-in-Water Wash (calm painterly sumi-e & watercolor plumes unfurling in liquid light)
  vec3 renderInkWash(vec2 p, float t) {
    float slow = t * 0.052;
    vec2 q = p * 0.78;
    // Double domain-warped liquid ink diffusion
    vec2 warp1 = vec2(
      fbm(q * 1.25 + vec2(slow, -slow * 0.6) + 1.7),
      fbm(q * 1.25 + vec2(-slow * 0.7, slow * 0.5) + 5.2)
    );
    vec2 warp2 = vec2(
      fbm(q * 1.75 + warp1 * 1.65 + vec2(0.0, slow * 0.4)),
      fbm(q * 1.75 + warp1 * 1.65 + vec2(3.4, -slow * 0.35))
    );
    float plume = fbm(q * 1.45 + warp2 * 1.85);
    float veil = fbm(q * 2.2 - warp1 * 1.15 + slow * 0.25);

    // Delicate dark sumi ink core surrounded by luminous watercolor bloom edges
    float inkDensity = smoothstep(0.34, 0.78, plume);
    float pigmentEdge = smoothstep(0.28, 0.48, plume) * (1.0 - smoothstep(0.50, 0.74, plume));
    float washSilk = smoothstep(0.38, 0.82, veil) * 0.55;

    vec3 paperLight = palette(0.78 + p.y * 0.12 + uColorTime * 0.010) * 0.26 + vec3(0.04, 0.05, 0.08);
    vec3 inkCore = palette(0.62 + warp2.x * 0.25) * 0.16;
    vec3 bloomTint = palette(0.16 + warp1.y * 0.48 + uColorTime * 0.013) * (0.72 + 0.35 * washSilk);
    vec3 goldVein = palette(0.05 + veil * 0.25) * pow(pigmentEdge, 1.4) * 0.78;

    vec3 col = mix(paperLight, bloomTint, smoothstep(0.24, 0.66, plume) * 0.75);
    col = mix(col, inkCore, inkDensity * 0.58);
    col += goldVein + bloomTint * washSilk * 0.28;
    return col * 0.94;
  }

  // World 15: Sunlit Cathedral Beams (diagonal volumetric god-rays streaming gently through deep atmospheric haze)
  vec3 renderCathedralBeams(vec2 p, float t) {
    // Rotate coordinates to align with serene diagonal light shafts drifting slowly across the wide nave
    vec2 rp = rot(-0.56) * (p - vec2(uFocal1.x * 0.52, 0.55));

    // Multi-scale parallel shaft bands softly undulating in slow motion
    float shaftA = 0.5 + 0.5 * sin(rp.x * 5.8 + sin(t * 0.12) * 0.9);
    float shaftB = 0.5 + 0.5 * sin(rp.x * 11.4 - t * 0.16 + fbm(vec2(rp.x * 2.2, t * 0.04)) * 2.2);
    float shaftC = 0.5 + 0.5 * cos(rp.x * 3.1 + t * 0.08);
    float beams = pow(shaftA * 0.55 + shaftB * 0.30 + shaftC * 0.15, 2.2);

    // Distance attenuation along the ray axis + atmospheric dust haze modulation
    float alongRay = smoothstep(-1.45, 0.85, rp.y);
    float haze = 0.55 + 0.45 * fbm(p * 1.45 + vec2(t * 0.025, -t * 0.018));
    float rayIntensity = beams * alongRay * haze;

    // Deep velvety cathedral interior backdrop
    vec3 deepAir = palette(0.74 + p.y * 0.18 + uColorTime * 0.010) * (0.16 + 0.14 * smoothstep(-1.0, 1.0, p.y));
    vec3 warmShaft = mix(palette(0.10 + shaftC * 0.18 + uColorTime * 0.012), vec3(1.0, 0.88, 0.62), 0.44);
    vec3 haloBounce = palette(0.32 + haze * 0.3) * 0.22 * alongRay;

    vec3 col = deepAir + haloBounce + warmShaft * rayIntensity * 0.98;
    return col * 0.92;
  }

  // Shared fast fine-art cold-press cotton / mulberry paper tooth helper (1 vnoise + analytical fiber)
  float paperGrain(vec2 p) {
    float coarse = vnoise(p * 24.0) * 0.72;
    float fiber = (0.5 + 0.5 * sin(p.x * 130.0 + sin(p.y * 42.0))) * 0.28;
    return (coarse + fiber) - 0.5;
  }

  // World 16: Wet-on-Wet Watercolor Misty Mountains (twilight cold-press paper & layered bleeding ridges)
  vec3 renderWatercolorMountains(vec2 p, float t) {
    float grain = paperGrain(p);
    float skyT = smoothstep(-0.35, 1.05, p.y);

    // Damp twilight cold-press paper base with soft wet-on-wet sky pigment washes
    float skyWash = fbm3(p * vec2(1.15, 1.45) + vec2(t * 0.014, -t * 0.008));
    float skyBloom = smoothstep(0.32, 0.72, skyWash);
    float skyTideEdge = exp(-abs(skyWash - 0.52) * 14.0) * 0.32;

    vec3 paperSkyLow = mix(palette(0.16 + uColorTime * 0.010), vec3(0.46, 0.38, 0.44), 0.30) * 0.62;
    vec3 paperSkyHigh = palette(0.72 + uColorTime * 0.008) * 0.28;
    vec3 col = mix(paperSkyLow, paperSkyHigh, pow(skyT, 0.78));
    col = mix(col, palette(0.28 + skyWash * 0.25 + uColorTime * 0.011) * 0.54, skyBloom * 0.38);
    // Subtle darker capillary tide-mark where upper wet sky wash pools
    col *= (1.0 - skyTideEdge * 0.24);

    // Soft watercolor moon/sun bleed gliding right-to-left through damp mist
    vec2 sunPos = uMoonPos;
    float sunWash = exp(-length(p - sunPos) * 2.25);
    col += mix(palette(0.08 + uColorTime * 0.011), vec3(1.0, 0.88, 0.72), 0.48) * sunWash * 0.40;

    // Shared wet paper granulation evaluated once outside the ridge loop
    float sharedGran = fbm2(p * 3.1 + vec2(t * 0.014, -t * 0.008));

    // 4 Layered wet-on-wet watercolor mountain ridges fading downward into misty valleys
    for (int i = 0; i < 4; i++) {
      float fi = float(i);
      float drift = t * (0.010 + fi * 0.007) * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0);
      float xCoord = p.x * (0.72 + fi * 0.24) + drift + fi * 4.3;
      float ridge = 0.26 - fi * 0.26
        + (fbm2(vec2(xCoord, fi * 2.1 + 1.3)) - 0.42) * (0.48 - fi * 0.06)
        + sin(xCoord * 1.4 + fi) * 0.06;

      // Soft bleeding wet ridge edge (fuzzier in back, crisper in foreground)
      float bleedW = 0.065 - fi * 0.011;
      float underRidge = smoothstep(ridge + bleedW, ridge - bleedW, p.y);
      // Authentic darker watercolor pigment tide-mark along the upper crest
      float crestRim = exp(-abs(p.y - ridge) * (24.0 + fi * 8.0));
      // Pigment fades softly into pale valley fog near the foot of each ridge
      float depthBelow = clamp((ridge - p.y) * 2.4, 0.0, 1.0);
      float valleyMist = smoothstep(0.18, 0.95, depthBelow) * (0.55 - fi * 0.10);
      float wetGran = 0.84 + 0.30 * (0.5 + 0.5 * sin(sharedGran * 5.0 + fi * 1.9 + p.x * 1.6));

      vec3 ridgePigment = palette(0.56 + fi * 0.11 + uColorTime * 0.010) * (0.48 - fi * 0.085) * wetGran;
      vec3 mistTone = mix(palette(0.24 + uColorTime * 0.009), vec3(0.76, 0.80, 0.92), 0.35) * 0.42;
      vec3 layerCol = mix(ridgePigment, mistTone, valleyMist);
      layerCol *= (1.0 - crestRim * 0.36);

      col = mix(col, layerCol, underRidge * (0.76 + fi * 0.07));
    }

    col *= (1.0 + grain * 0.14);
    return col * 0.94;
  }

  // World 17: Watercolor Coastal Horizon (Turner-inspired wet dusk sky melting into tidal reflections)
  vec3 renderWatercolorCoast(vec2 p, float t) {
    float grain = paperGrain(p);
    float horizonY = -0.06 + sin(p.x * 0.6 + t * 0.04) * 0.018;
    float isWater = smoothstep(horizonY + 0.045, horizonY - 0.045, p.y);

    // Wide horizontal wet-on-wet sky washes
    vec2 skyP = vec2(p.x * 0.65 - t * 0.018, p.y * 1.65);
    float washA = fbm3(skyP * 1.35 + 2.1);
    float washB = fbm2(skyP * 2.4 - vec2(t * 0.025, 4.7));
    float skyBand = smoothstep(-0.1, 0.95, p.y);

    vec3 duskZenith = palette(0.74 + uColorTime * 0.009) * 0.28;
    vec3 duskAmber = mix(palette(0.12 + washA * 0.16 + uColorTime * 0.011), vec3(0.95, 0.66, 0.48), 0.34) * 0.72;
    vec3 cloudPigment = palette(0.44 + washB * 0.22 + uColorTime * 0.009) * 0.46;

    vec3 skyCol = mix(duskAmber, duskZenith, pow(skyBand, 0.72));
    skyCol = mix(skyCol, cloudPigment, smoothstep(0.38, 0.76, washA) * 0.48);
    float cloudEdge = exp(-abs(washA - 0.56) * 16.0);
    skyCol *= (1.0 - cloudEdge * 0.22);

    // Glowing twilight sun/moon wash gliding right-to-left above horizon
    float glowX = uMoonPos.x;
    float sunGlow = exp(-length(vec2((p.x - glowX) * 0.78, (p.y - max(horizonY + 0.20, uMoonPos.y - 0.08)) * 1.15)) * 2.1);
    vec3 warmBloom = mix(palette(0.08 + uColorTime * 0.012), vec3(1.0, 0.86, 0.66), 0.45);
    skyCol += warmBloom * sunGlow * 0.46;

    // Wet reflected coastal tidebands below the horizon with soft horizontal brush streaks
    float waterDepth = clamp(horizonY - p.y, 0.0, 1.2);
    vec2 wUv = vec2(p.x * 0.55 + t * 0.022, waterDepth * 5.2 - t * 0.05);
    float tideStreak = fbm2(wUv + vec2(washB * 0.6, 0.0));
    float rippleBrush = 0.5 + 0.5 * sin(waterDepth * 38.0 - t * 0.36 + tideStreak * 5.2);

    vec3 seaDeep = palette(0.66 + waterDepth * 0.18 + uColorTime * 0.010) * (0.34 - waterDepth * 0.12);
    vec3 seaRefl = mix(duskAmber * 0.72, cloudPigment * 0.85, smoothstep(0.0, 0.65, waterDepth));
    vec3 waterCol = mix(seaRefl, seaDeep, 0.38 + 0.48 * smoothstep(0.05, 0.95, waterDepth));
    waterCol += warmBloom * exp(-abs(p.x - glowX) * (1.85 - waterDepth * 0.65)) * (0.22 + 0.42 * rippleBrush) * exp(-waterDepth * 1.15);
    waterCol *= (0.88 + 0.24 * tideStreak);

    float horizonBleed = exp(-abs(p.y - horizonY) * 16.0);
    vec3 col = mix(skyCol, waterCol, isWater);
    col = mix(col, mix(duskAmber, warmBloom, 0.35) * 0.68, horizonBleed * 0.36);

    col *= (1.0 + grain * 0.15);
    return col * 0.94;
  }

  // World 18: Nocturnal Wet-on-Wet Pigment Blooms (drops of watercolor bleeding across damp paper from 3 off-center spots)
  vec3 renderWatercolorBlooms(vec2 p, float t) {
    float grain = paperGrain(p);
    vec3 col = palette(0.76 + p.y * 0.10 + uColorTime * 0.008) * (0.17 + 0.05 * grain);

    // Shared organic domain-warp & granulation computed once outside loop for 60fps smoothness
    vec2 baseWarp = vec2(
      fbm2(p * 1.45 + vec2(t * 0.024, 3.7)),
      fbm2(p * 1.45 + vec2(-t * 0.020, 7.1))
    ) - 0.44;
    float baseGran = fbm2(p * 3.1 + baseWarp * 1.4);

    // 3 asynchronous off-center pigment blooms driven by uFocal0..2
    for (int i = 0; i < 3; i++) {
      float fi = float(i);
      vec4 foc = (i == 0) ? uFocal0 : ((i == 1) ? uFocal1 : uFocal2);
      vec2 center = foc.xy;
      float swell = foc.z;
      vec2 d = p - center;

      vec2 warp = rot(fi * 2.1) * baseWarp;
      float warpedR = length(d + warp * 0.56);
      float targetRadius = 0.52 + swell * 0.54;

      // Soft translucent pigment interior + concentrated capillary wet-edge ring
      float inside = smoothstep(targetRadius + 0.16, targetRadius - 0.20, warpedR);
      float wetEdge = exp(-pow((warpedR - targetRadius * 0.92) / 0.095, 2.0));
      float granulation = 0.74 + 0.38 * (0.5 + 0.5 * sin(baseGran * 6.0 + fi * 2.2));

      vec3 washTint = palette(0.14 + fi * 0.28 + warp.x * 0.18 + uColorTime * 0.012);
      vec3 bodyCol = washTint * (0.42 + 0.22 * swell) * granulation;
      vec3 edgeCol = mix(washTint * 0.85, palette(0.05 + fi * 0.30 + uColorTime * 0.012), 0.35) * 0.78;

      col = mix(col, col * 0.52 + bodyCol, inside * 0.72);
      col += edgeCol * wetEdge * (0.34 + 0.26 * swell);
    }

    float backrun = smoothstep(0.54, 0.78, baseGran);
    col += palette(0.32 + uColorTime * 0.011) * backrun * 0.14;
    col *= (1.0 + grain * 0.16);
    return col * 0.94;
  }

  // World 19: Swirling Impasto Oil Brushstrokes (meditative thick palette-knife sky on woven linen)
  vec3 renderImpastoSky(vec2 p, float t) {
    vec2 flow = vec2(0.45, 0.08 * sin(p.x * 1.5 + t * 0.08));
    vec2 d0 = p - uFocal0.xy;
    vec2 d1 = p - uFocal1.xy;
    float r0 = length(d0) + 0.18;
    float r1 = length(d1) + 0.18;
    flow += vec2(-d0.y, d0.x) * (0.75 * exp(-r0 * 1.05));
    flow -= vec2(-d1.y, d1.x) * (0.68 * exp(-r1 * 1.10));
    float ang = atan(flow.y, flow.x);

    vec2 sp = rot(-ang) * p;
    vec2 strokeUv = vec2(sp.x * 7.5 - t * 0.12, sp.y * 26.0);
    vec2 cellId = floor(strokeUv);
    vec2 cellF = fract(strokeUv);

    float hStroke = hash21(cellId);
    float hShift = hash21(cellId + 19.3);
    float dabMask = smoothstep(0.04, 0.20, cellF.x) * smoothstep(0.96, 0.78, cellF.x)
                  * smoothstep(0.06, 0.28, cellF.y) * smoothstep(0.94, 0.72, cellF.y);
    float bristles = 0.5 + 0.5 * sin(cellF.y * 22.0 + hShift * 6.28);
    float ridgeLight = smoothstep(0.45, 0.88, cellF.y) * (0.55 + 0.45 * bristles) * dabMask;

    vec2 strokeUv2 = vec2(sp.x * 5.2 + 3.7 - t * 0.08, sp.y * 18.0 + 4.1);
    vec2 cellId2 = floor(strokeUv2);
    vec2 cellF2 = fract(strokeUv2);
    float hStroke2 = hash21(cellId2 + 31.7);
    float dabMask2 = smoothstep(0.05, 0.22, cellF2.x) * smoothstep(0.95, 0.76, cellF2.x)
                   * smoothstep(0.08, 0.30, cellF2.y) * smoothstep(0.92, 0.70, cellF2.y);

    float swirlEnergy = exp(-r0 * 1.25) + exp(-r1 * 1.30);
    vec3 baseCoat = palette(0.72 + fbm2(p * 1.1 + t * 0.015) * 0.24 + uColorTime * 0.010) * 0.26;
    vec3 dabCol1 = palette(0.14 + hStroke * 0.42 + swirlEnergy * 0.24 + uColorTime * 0.011) * (0.48 + 0.38 * swirlEnergy);
    vec3 dabCol2 = palette(0.32 + hStroke2 * 0.38 + p.y * 0.15 + uColorTime * 0.011) * (0.42 + 0.32 * swirlEnergy);

    vec3 col = mix(baseCoat, dabCol2, dabMask2 * 0.62);
    col = mix(col, dabCol1, dabMask * 0.76);
    col += mix(dabCol1, vec3(1.0, 0.94, 0.80), 0.38) * ridgeLight * 0.26;
    float linen = (sin(p.x * 140.0) * sin(p.y * 140.0)) * 0.035;
    col *= (1.0 + linen);
    return col * 0.92;
  }

  // Fast single-pass 3x3 Voronoi (9 iterations total) returning (edgeDist = d2-d1, d1, cellHash)
  vec3 voronoiFast(vec2 x, float t) {
    vec2 n = floor(x);
    vec2 f = fract(x);
    float d1 = 8.0;
    float d2 = 8.0;
    float cellHash = 0.0;

    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 g = vec2(float(i), float(j));
        float h1 = hash21(n + g);
        float h2 = hash21(n + g + 37.2);
        vec2 o = 0.5 + 0.42 * sin(t * 0.065 + TAU * vec2(h1, h2));
        vec2 r = g + o - f;
        float d = dot(r, r);
        if (d < d1) {
          d2 = d1;
          d1 = d;
          cellHash = h1;
        } else if (d < d2) {
          d2 = d;
        }
      }
    }
    float s1 = sqrt(d1);
    float s2 = sqrt(d2);
    return vec3(s2 - s1, s1, cellHash);
  }

  // World 20: Antique Gold-Leaf Kintsugi & Lacquer Wash (deep ceramic pigment shards joined by subtle burnished gold hairlines)
  vec3 renderKintsugiLacquer(vec2 p, float t) {
    float grain = paperGrain(p);
    vec2 warp = vec2(
      fbm2(p * 1.4 + vec2(t * 0.015, 2.1)),
      fbm2(p * 1.4 + vec2(-t * 0.012, 8.7))
    ) - 0.44;
    vec2 kp = p * 1.65 + warp * 0.46;
    vec3 vMain = voronoiFast(kp, t);
    float seamD = vMain.x;
    float cellId = vMain.z;

    // Fast ridged hairline craquelure (replaces a second heavy Voronoi loop)
    float glazeMottle = fbm2(p * 2.8 + cellId * 5.0 + vec2(t * 0.01, -t * 0.008));
    float fineRidge = abs(glazeMottle - 0.44);

    vec3 plateCol = palette(0.54 + cellId * 0.28 + glazeMottle * 0.14 + uColorTime * 0.010) * (0.17 + 0.15 * glazeMottle);
    plateCol *= smoothstep(0.0, 0.08, seamD) * 0.62 + 0.38;

    // Slow diagonal raking light so seams rest dim and only catch a soft gallery glint as light drifts across
    float rakingLight = pow(0.5 + 0.5 * sin(p.x * 1.45 - p.y * 0.95 - t * 0.14 + warp.y * 2.2), 2.6);
    float microGlint = 0.5 + 0.5 * sin(p.x * 4.2 + p.y * 3.1 - t * 0.32 + warp.x * 3.5);

    float mainVein = exp(-seamD * 64.0) * (0.34 + 0.46 * rakingLight * (0.65 + 0.35 * microGlint));
    float mainHalo = exp(-seamD * 22.0) * (0.04 + 0.06 * rakingLight);
    float hairlineVein = exp(-fineRidge * 78.0) * (0.06 + 0.08 * rakingLight * microGlint);

    vec3 goldBase = mix(vec3(0.54, 0.38, 0.17), palette(0.14 + uColorTime * 0.011), 0.38);
    vec3 goldGlint = mix(vec3(0.76, 0.59, 0.30), palette(0.08 + uColorTime * 0.011), 0.32);
    vec3 seamCol = mix(goldBase, goldGlint, rakingLight);

    vec3 col = plateCol + goldBase * mainHalo + seamCol * (mainVein * 0.72 + hairlineVein);
    col *= (1.0 + grain * 0.09);
    return col * 0.92;
  }

  // World 21: Ukiyo-e Woodblock Mist & Waves (layered Japanese woodblock swells on mulberry washi paper)
  vec3 renderUkiyoeWaves(vec2 p, float t) {
    float grain = paperGrain(p * vec2(0.75, 1.45));
    // Soft twilight mulberry washi sky with classic woodblock bokashi gradient
    float skyGrad = smoothstep(-0.25, 1.0, p.y);
    vec3 skyLow = mix(palette(0.16 + uColorTime * 0.010), vec3(0.74, 0.66, 0.58), 0.28) * 0.56;
    vec3 skyHigh = palette(0.70 + uColorTime * 0.009) * 0.26;
    vec3 col = mix(skyLow, skyHigh, pow(skyGrad, 0.76));

    // Pale woodblock moon/sun disc gliding right-to-left behind horizontal mist bands
    vec2 discPos = uMoonPos;
    float discMask = smoothstep(0.30, 0.275, length(p - discPos));
    vec3 discCol = mix(vec3(0.96, 0.88, 0.74), palette(0.08 + uColorTime * 0.011), 0.24) * 0.86;
    col = mix(col, discCol, discMask * 0.82);

    // Classic horizontal drifting woodblock mist ribbons (kasumi) across upper sky
    float mistBand1 = exp(-pow((p.y - 0.34 - sin(p.x * 0.8 + t * 0.06) * 0.03) / 0.085, 2.0))
                    * smoothstep(-0.2, 0.7, sin(p.x * 1.15 - t * 0.08 + 1.0));
    float mistBand2 = exp(-pow((p.y - 0.14 - cos(p.x * 0.9 - t * 0.05) * 0.025) / 0.070, 2.0))
                    * smoothstep(-0.3, 0.7, cos(p.x * 1.35 + t * 0.06));
    vec3 kasumiCol = mix(palette(0.22 + uColorTime * 0.010), vec3(0.84, 0.82, 0.78), 0.36) * 0.54;
    col = mix(col, kasumiCol, clamp(mistBand1 * 0.44 + mistBand2 * 0.38, 0.0, 0.55));

    // 4 Layered stylized rolling Ukiyo-e woodblock ocean swells with crisp ink crest lines & pale foam lace
    for (int i = 0; i < 4; i++) {
      float fi = float(i);
      float dir = mod(fi, 2.0) < 0.5 ? 1.0 : -1.0;
      float phase = p.x * (1.85 + fi * 0.42) - t * (0.20 + fi * 0.06) * dir + fi * 2.4;
      // Characteristic asymmetric curling woodblock wave silhouette (sharp crests, wide troughs)
      float swell = sin(phase) + 0.30 * sin(phase * 2.0 - 0.65 * dir) + 0.10 * sin(phase * 3.0);
      float waveY = 0.04 - fi * 0.25 + swell * (0.11 + fi * 0.015);

      float belowWave = smoothstep(waveY + 0.012, waveY - 0.012, p.y);
      float depthInWave = clamp((waveY - p.y) * 3.4, 0.0, 1.0);
      // Curved interior woodblock water-rib striations following the wave contour
      float woodblockRibs = 0.5 + 0.5 * sin((waveY - p.y) * 44.0 + sin(phase) * 1.4);

      vec3 waveTop = mix(palette(0.46 + fi * 0.08 + uColorTime * 0.010), vec3(0.32, 0.54, 0.68), 0.32) * (0.58 - fi * 0.06);
      vec3 waveDeep = palette(0.68 + fi * 0.06 + uColorTime * 0.010) * (0.28 - fi * 0.03);
      vec3 waveCol = mix(waveTop, waveDeep, smoothstep(0.0, 0.85, depthInWave));
      waveCol *= (0.90 + 0.16 * woodblockRibs);

      // Pale woodblock foam trim & fine dark sumi ink outline right along each wave crest
      float foamTrim = smoothstep(0.055, 0.010, abs(p.y - (waveY - 0.018))) * smoothstep(0.15, 0.85, swell);
      float inkLine = exp(-abs(p.y - waveY) * 105.0);
      vec3 foamCol = mix(vec3(0.95, 0.93, 0.88), palette(0.10 + uColorTime * 0.011), 0.16) * 0.84;

      vec3 layerCol = mix(waveCol, foamCol, foamTrim * 0.72);
      layerCol = mix(layerCol, vec3(0.05, 0.07, 0.12), inkLine * 0.75);
      col = mix(col, layerCol, belowWave);
    }

    // Subtle fibrous mulberry washi paper tooth
    col *= (1.0 + grain * 0.15);
    return col * 0.94;
  }

  // World 22: Aged / Peeled Layered Paint Patina (weathered multi-coat overpainted strata with meditative
  // time-lapse peeling fronts, gentle wall pan, living craquelure, sweeping raking-light shadows & rust blooms)
  float peeledElevation(vec2 wp, float rt, float crackEdge) {
    vec2 evo = vec2(rt * 0.024, -rt * 0.018);
    vec2 warp = vec2(
      fbm2(wp * 1.15 + evo + vec2(3.1, 7.4)),
      fbm2(wp * 1.15 - evo * 0.82 + vec2(11.3, 2.6))
    ) - 0.45;
    float broadPeel = fbm3(wp * 1.32 + warp * 0.66 + vec2(0.0, rt * 0.015));
    float fineFlake = fbm2(wp * 4.3 + warp * 0.88 - evo * 1.15);
    // Vertical weathered wood/metal grain pull so peels tear naturally along weathered streaks
    float verticalGrain = fbm2(vec2(wp.x * 5.4 + warp.x * 0.42, wp.y * 1.05 + rt * 0.012));
    // Fractures pull the elevation sharply downward along Voronoi craquelure fissures
    float fissureCut = smoothstep(0.0, 0.13, crackEdge);
    return broadPeel * 0.62 + fineFlake * 0.23 + verticalGrain * 0.15 - (1.0 - fissureCut) * 0.17;
  }

  vec3 renderPeeledPaint(vec2 p, float t) {
    // Use real seconds (uTime) so meditative weathering rhythms (~25-40s) stay clearly alive within a ~2m scene stay
    float rt = uTime;

    // Gentle meditative gallery-wall pan + organic micro-sway so endless weathered strata glide slowly past
    vec2 wallPan = vec2(
      rt * 0.018 + sin(rt * 0.048) * 0.055,
      -rt * 0.011 + cos(rt * 0.040) * 0.045
    );
    vec2 wp = p + wallPan;

    float grain = paperGrain(wp * 1.35);
    float colShift = rt * 0.022;

    // Living craquelure / alligatoring paint-flake fracture web (~34s meditative flex cycle)
    vec2 crackWarp = vec2(
      fbm2(wp * 1.55 + vec2(rt * 0.022, 4.2)),
      fbm2(wp * 1.55 + vec2(-rt * 0.018, 9.5))
    ) - 0.45;
    vec3 vCrack = voronoiFast(wp * 3.05 + crackWarp * 0.58, rt * 2.8);
    float crackEdge = vCrack.x;
    float flakeId = vCrack.z;

    // Slowly sweeping oblique raking sunlight (~34s arc) so cast shadows & lifted edges breathe in 3D relief
    float lightAng = 2.35 + sin(rt * 0.185) * 0.64;
    float shadowReach = 0.029 + 0.011 * cos(rt * 0.145);
    vec2 lightOffset = vec2(cos(lightAng), sin(lightAng)) * shadowReach;

    // Sample peel height at wp AND along the sweeping raking-light vector
    float h = peeledElevation(wp, rt, crackEdge);
    float hShadow = peeledElevation(wp + lightOffset, rt, crackEdge);
    float facingLight = clamp(0.55 + (h - hShadow) * 4.2, 0.28, 1.35);

    // Evolving rust & moisture discoloration fields (~24-35s blooming crawl)
    float rustStain = fbm2(vec2(wp.x * 3.6 + crackWarp.x * 0.55, wp.y * 1.25 - rt * 0.028));
    float waterMottle = fbm2(wp * 2.35 - vec2(rt * 0.024, -rt * 0.020));

    // Organic time-lapse weathering fronts sweeping across the wall (~28-38s meditative peel-and-reveal waves)
    float peelWave = sin(wp.x * 1.08 - wp.y * 0.68 + rt * 0.21) * 0.115
                   + cos(wp.x * 0.64 + wp.y * 1.15 - rt * 0.165 + 1.4) * 0.088;
    float localErode = peelWave * (0.68 + 0.52 * waterMottle);

    float thCoat1 = 0.34 + localErode * 0.85;
    float thCoat2 = 0.50 + localErode * 0.92 + cos(rt * 0.175 + 1.1) * 0.048;
    float thCoat3 = 0.63 - localErode * 0.78 + sin(rt * 0.155 + 2.3) * 0.052;

    // 4 Weather-worn geological paint strata blending authentic patina tones with the active palette
    // Layer 0 (deepest exposed substrate): oxidized iron-oxide rust, aged timber & dark scorched mineral base
    vec3 rustBase = mix(vec3(0.17, 0.075, 0.052), vec3(0.45, 0.165, 0.075), smoothstep(0.26, 0.76, rustStain));
    vec3 substrateCol = mix(rustBase, palette(0.76 + colShift) * 0.34, 0.30);

    // Layer 1 (aged undercoat): weathered verdigris / oxidized slate-teal / mineral plaster stain
    vec3 underNatural = mix(vec3(0.19, 0.38, 0.36), vec3(0.45, 0.36, 0.24), smoothstep(0.30, 0.72, waterMottle));
    vec3 coat1Col = mix(underNatural, palette(0.56 + colShift + flakeId * 0.09) * 0.60, 0.44);

    // Layer 2 (bold weathered mid pigment coat): sun-baked vermilion / aged cobalt-ochre enamel (~33s hue wave)
    float midShift = 0.5 + 0.5 * sin(rt * 0.19 + wp.x * 0.55 - wp.y * 0.30);
    vec3 midNatural = mix(vec3(0.64, 0.20, 0.12), vec3(0.22, 0.45, 0.54), midShift);
    vec3 coat2Col = mix(midNatural, palette(0.26 + colShift + flakeId * 0.10) * 0.68, 0.46);
    // Sun-faded discoloration bloom drifting across mid coat
    coat2Col = mix(coat2Col, coat2Col * vec3(0.84, 0.78, 0.68), smoothstep(0.40, 0.78, waterMottle) * 0.48);

    // Layer 3 (flaking outer cream / parchment / pale enamel crust)
    vec3 topNatural = mix(vec3(0.75, 0.69, 0.57), vec3(0.57, 0.64, 0.62), smoothstep(0.34, 0.74, rustStain));
    vec3 coat3Col = mix(topNatural, palette(0.10 + colShift + flakeId * 0.06) * 0.78, 0.34);

    // Gently breathing fine internal alligatoring crack lines inside dried enamel coats
    float crackTight = 24.0 + 7.5 * sin(rt * 0.22 + wp.y * 0.85);
    float fineCrackle = exp(-crackEdge * crackTight);
    coat3Col = mix(coat3Col, substrateCol * 0.52, fineCrackle * 0.64);
    coat2Col = mix(coat2Col, substrateCol * 0.60, fineCrackle * 0.36);

    // Crisp peel step masks (tight anti-aliased edge for authentic torn paint flakes)
    float m1 = smoothstep(thCoat1 - 0.014, thCoat1 + 0.014, h);
    float m2 = smoothstep(thCoat2 - 0.014, thCoat2 + 0.014, h);
    float m3 = smoothstep(thCoat3 - 0.014, thCoat3 + 0.014, h);

    // Sweeping oblique cast drop-shadows from overhanging lifted paint coats onto the lower exposed layer
    float s1 = smoothstep(thCoat1 - 0.012, thCoat1 + 0.022, hShadow) * (1.0 - m1);
    float s2 = smoothstep(thCoat2 - 0.012, thCoat2 + 0.022, hShadow) * (1.0 - m2);
    float s3 = smoothstep(thCoat3 - 0.012, thCoat3 + 0.022, hShadow) * (1.0 - m3);

    // Breathing burned / scorched dark patina hugging each receding peel border
    float scorchPulse = 0.78 + 0.28 * sin(rt * 0.24 + wp.x * 0.9);
    float scorch1 = exp(-abs(h - thCoat1) * 32.0) * (0.45 + 0.55 * waterMottle) * scorchPulse;
    float scorch2 = exp(-abs(h - thCoat2) * 32.0) * (0.45 + 0.55 * rustStain) * scorchPulse;
    float scorch3 = exp(-abs(h - thCoat3) * 36.0) * (0.45 + 0.55 * waterMottle) * scorchPulse;

    // Bright chipped-paint curl highlight catching the sweeping raking sunlight along each lifted lip
    float lip1 = smoothstep(0.019, 0.0, abs(h - (thCoat1 + 0.012))) * m1 * facingLight;
    float lip2 = smoothstep(0.019, 0.0, abs(h - (thCoat2 + 0.012))) * m2 * facingLight;
    float lip3 = smoothstep(0.021, 0.0, abs(h - (thCoat3 + 0.013))) * m3 * facingLight;

    // Composite strata bottom-to-top with sweeping cast shadows, scorched rims & chipped highlights
    vec3 col = substrateCol;
    col *= (1.0 - s1 * 0.60);
    col = mix(col, coat1Col, m1);
    col = mix(col, vec3(0.05, 0.035, 0.03), clamp(scorch1 * 0.54, 0.0, 0.82));
    col += vec3(0.15, 0.13, 0.10) * lip1 * 0.58;

    col *= (1.0 - s2 * 0.64);
    col = mix(col, coat2Col, m2);
    col = mix(col, vec3(0.06, 0.035, 0.025), clamp(scorch2 * 0.58, 0.0, 0.85));
    col += vec3(0.19, 0.16, 0.12) * lip2 * 0.62;

    col *= (1.0 - s3 * 0.68);
    col = mix(col, coat3Col, m3);
    col = mix(col, vec3(0.07, 0.04, 0.03), clamp(scorch3 * 0.60, 0.0, 0.86));
    col += vec3(0.25, 0.22, 0.18) * lip3 * 0.74;

    // Slowly blooming iron-oxide rust bleed stains & aged mineral chalkiness across exposed strata
    float rustBreath = 0.72 + 0.34 * sin(rt * 0.20 + wp.y * 0.8);
    float rustBleed = smoothstep(0.58, 0.86, rustStain) * (1.0 - m3 * 0.52) * rustBreath;
    col = mix(col, vec3(0.48, 0.17, 0.06), clamp(rustBleed * 0.32, 0.0, 0.55));

    // Tactile plaster / flaky mineral tooth anchored to the gliding wall
    col *= (1.0 + grain * 0.16);
    return col * 0.86;
  }

  // Helper: Signed distance to a soft-cornered vintage indicator rectangle/square
  float sdRoundedBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + vec2(r);
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  // World 23: Mid-Century Thinking Mainframe Bokeh ("Relay")
  // Soft-focus 1950s–60s wall of frosted rectangular & square indicator tiles in dull greens, reds, blues & smoked amber,
  // contemplating calmly across a dimly lit nocturnal room with creamy lens bokeh haze.
  vec3 renderMainframeBokeh(vec2 p, float breathPool, float t) {
    float rt = uTime;

    // Very gentle contemplative camera drift across the darkened mainframe room
    vec2 wp = p * 1.05 + vec2(rt * 0.018 + sin(rt * 0.031) * 0.12, cos(rt * 0.024) * 0.08);

    // Subtle dark matte enamel wall & warm nocturnal room haze
    vec3 palHint = palette(0.22 + uColorTime * 0.012);
    float roomHaze = fbm2(wp * 0.95 + vec2(rt * 0.008, -rt * 0.005));
    vec3 col = mix(vec3(0.020, 0.024, 0.029), vec3(0.036, 0.042, 0.048), roomHaze);
    col += palHint * (0.028 + 0.022 * roomHaze);

    // Whispered out-of-focus console rack bays in the darkness (never sharp hardware)
    float baySeamX = smoothstep(0.06, 0.0, abs(fract(wp.x * 0.42) - 0.5));
    float baySeamY = smoothstep(0.08, 0.0, abs(fract(wp.y * 0.52) - 0.5));
    col *= (1.0 - baySeamX * 0.24 - baySeamY * 0.18);

    // 1. Far-background creamy bokeh layer (deeper darkened hall banks out of focus)
    vec2 farGrid = wp * vec2(2.1, 3.1) + vec2(4.7, -2.3);
    vec2 farId = floor(farGrid);
    vec2 farLocal = fract(farGrid) - 0.5;
    float farRnd = hash21(farId + vec2(19.3, 7.1));
    float farCycle = 7.5 + farRnd * 9.0;
    float farPhase = fract(rt / farCycle + hash21(farId * 1.7 + 3.1));
    float farPulse = smoothstep(0.0, 0.26, farPhase) * (1.0 - smoothstep(0.38, 0.88, farPhase));
    float farActive = step(0.58, hash21(farId + vec2(floor(rt / farCycle) * 1.37, 5.2)));
    float farDist = sdRoundedBox(farLocal, vec2(0.34, 0.24), 0.10);
    float farBokeh = exp(-max(farDist, 0.0) * 5.2) * (0.06 + 0.22 * farPulse * farActive);
    vec3 farTint = farRnd < 0.34
      ? vec3(0.28, 0.58, 0.38)
      : (farRnd < 0.64 ? vec3(0.66, 0.22, 0.20) : vec3(0.24, 0.44, 0.72));
    col += mix(farTint, palHint, 0.18) * farBokeh * 0.42;

    // 2. Main soft-focus vintage rectangular & square indicator tile wall (3x3 bokeh neighborhood gather)
    // Rows alternate organically between square register lamps & wider vintage status rectangles
    float rowScale = 4.6;
    float gy = wp.y * rowScale;
    float baseRow = floor(gy);

    // Soft-focus depth-of-field: breathing pools bring regions gently closer to soft focus while shadows stay creamier bokeh
    float localDefocus = mix(0.24, 0.115, clamp(breathPool * 0.78, 0.0, 1.0));
    vec3 lightAccum = vec3(0.0);

    for (int dy = -1; dy <= 1; dy++) {
      float rIdx = baseRow + float(dy);
      float rowHash = hash21(vec2(rIdx * 1.37, 11.7));

      // Quiet dark console-divider bands every ~5th row for authentic mid-century bay rhythm
      float isDividerRow = step(0.86, fract(rowHash * 4.3));
      if (isDividerRow > 0.5) continue;

      // Mix of vintage horizontal status rectangles (~55%) and square register tiles (~45%)
      float isWideRect = step(0.45, rowHash);
      float colScale = mix(4.35, 2.55, isWideRect);
      vec2 tileHalf = mix(vec2(0.27, 0.26), vec2(0.33, 0.22), isWideRect);
      float cornerR = mix(0.075, 0.065, isWideRect);

      // Slow horizontal binary-register wave sweeping gently along each row
      float rowSpeed = (rowHash < 0.5 ? 1.0 : -1.0) * (0.18 + fract(rowHash * 7.3) * 0.26);
      float rowWavePos = rt * rowSpeed + rowHash * 23.0;

      float gx = wp.x * colScale + rowHash * 0.7;
      float baseCol = floor(gx);

      for (int dx = -1; dx <= 1; dx++) {
        float cIdx = baseCol + float(dx);
        vec2 cellId = vec2(cIdx, rIdx);
        float h1 = hash21(cellId + vec2(3.7, 9.1));
        float h2 = hash21(cellId * 1.91 + vec2(17.3, 2.9));

        // Occasional unpopulated bezel spaces (~14%) so indicator banks feel organic
        if (h1 < 0.14) continue;

        // Cell-local coordinates in [-1.5..1.5] so bokeh halos bleed cleanly into neighboring cells!
        vec2 localPos = vec2(gx - (cIdx + 0.5), gy - (rIdx + 0.5));
        // Normalize box aspect so bokeh halo spreads symmetrically in screen space
        vec2 aspectFix = vec2(rowScale / colScale, 1.0);
        vec2 dVec = localPos * aspectFix;
        vec2 boxHalf = tileHalf * aspectFix;
        float dBox = sdRoundedBox(dVec, boxHalf, cornerR);

        // Distinct color "personalities" grouped in small 3-tile cognitive banks (dull greens, reds, blues, smoked amber)
        vec2 bankId = vec2(floor(cIdx / 3.0), rIdx);
        float bankHue = hash21(bankId + vec2(29.4, 5.8));
        // 22% chance a single tile carries its own contrasting personality accent
        float personaSeed = h2 > 0.78 ? fract(bankHue + 0.37) : bankHue;

        vec3 dullGreen = vec3(0.30, 0.66, 0.43);
        vec3 dullRed   = vec3(0.76, 0.25, 0.21);
        vec3 dullBlue  = vec3(0.25, 0.49, 0.78);
        vec3 dullAmber = vec3(0.76, 0.58, 0.31);

        vec3 tileCol = dullGreen;
        if (personaSeed < 0.30) {
          tileCol = mix(dullGreen, vec3(0.24, 0.58, 0.50), h2 * 0.35);
        } else if (personaSeed < 0.57) {
          tileCol = mix(dullRed, vec3(0.72, 0.34, 0.22), h2 * 0.30);
        } else if (personaSeed < 0.84) {
          tileCol = mix(dullBlue, vec3(0.32, 0.56, 0.74), h2 * 0.35);
        } else {
          tileCol = dullAmber;
        }
        // Subtle 14% harmony with active Dreamscape palette so transitions always feel cohesive
        tileCol = mix(tileCol, palHint * 0.88, 0.14);

        // "Slowly thinking..." cognitive rhythm:
        // Combine an unhurried individual tungsten cycle (5s..14s) + gentle horizontal register ripples
        float period = 5.2 + h1 * 8.8;
        float cycleTime = rt + h2 * 41.0;
        float epoch = floor(cycleTime / period);
        float fracC = fract(cycleTime / period);

        // Not every epoch fires — quiet contemplative pauses make each illumination feel deliberate
        float willThink = smoothstep(0.46, 0.62, hash21(vec2(epoch * 1.13 + cIdx * 0.71, rIdx * 2.17 + h1 * 9.0)));
        // Authentic tungsten thermal attack (~0.9s glow-up, calm hold, slow lingering ember decay)
        float tungstenEnv = smoothstep(0.0, 0.17, fracC) * (1.0 - smoothstep(0.42, 0.94, fracC));

        // Subtle horizontal register ripple passing thoughtfully across adjacent cells
        float rippleWave = exp(-pow(sin((cIdx - rowWavePos) * 0.42), 2.0) * 14.0)
                         * (0.5 + 0.5 * sin(rt * 0.22 + rIdx * 1.9));
        float bankRipple = smoothstep(0.45, 0.92, rippleWave) * 0.58;

        // Sleepy resting ember floor (~0.04..0.11) + active thinking bloom
        float filamentHum = 0.96 + 0.04 * sin(rt * 2.4 + h1 * 37.0);
        float restGlow = 0.035 + 0.075 * step(0.62, h2);
        float thinkIntensity = clamp(restGlow + (willThink * tungstenEnv * 0.84 + bankRipple) * filamentHum, 0.0, 1.0);

        // Creamy out-of-focus bokeh lens disc + soft frosted inner tungsten core + wide atmospheric room bleed
        float bokehBody = 1.0 - smoothstep(-localDefocus * 0.45, localDefocus * 1.05, dBox);
        float warmCore = 1.0 - smoothstep(-0.08, localDefocus * 0.55, dBox);
        float wideHalo = exp(-max(dBox, 0.0) / (0.18 + localDefocus * 1.35));

        // Slight warm incandescent brightening in the very center of active frosted tiles
        vec3 litTile = tileCol * (bokehBody * 0.72 + wideHalo * 0.34)
                     + mix(tileCol, vec3(0.95, 0.88, 0.74), 0.32) * warmCore * thinkIntensity * 0.28;

        lightAccum += litTile * thinkIntensity;
      }
    }

    col += lightAccum * 0.78;

    // Gentle vignette & soft atmospheric room-dust depth so edges dissolve gracefully into darkness
    float vig = smoothstep(2.25, 0.35, length(p * vec2(0.75, 0.95)));
    col *= (0.64 + 0.36 * vig);
    return col;
  }

  // Worlds 24..27: Twisting Splatter-Paint Black Hole Galaxy Vortex
  // Curated 6-pigment palette bank for Spectral Vortex (cycles smoothly through all 4 during its run)
  //   0 = New England Autumn, 1 = Independence Day, 2 = Cinco de Mayo, 3 = Arizona Dusk
  void getSpectralVortexPalette(
    float idx,
    out vec3 cDeep, out vec3 cRich, out vec3 cMid,
    out vec3 cBright, out vec3 cCloud, out vec3 cDust
  ) {
    if (idx < 0.5) {
      // 0: New England Autumn — maple crimson, apple-cider orange, golden birch, pine-slate dusk
      cDeep   = vec3(0.14, 0.19, 0.14);
      cRich   = vec3(0.75, 0.17, 0.11);
      cMid    = vec3(0.84, 0.41, 0.12);
      cBright = vec3(0.88, 0.67, 0.24);
      cCloud  = vec3(0.68, 0.45, 0.34);
      cDust   = vec3(0.46, 0.58, 0.66);
    } else if (idx < 1.5) {
      // 1: Independence Day — July twilight navy, bunting crimson, rocket cobalt, sparkler silver-gold
      cDeep   = vec3(0.08, 0.15, 0.38);
      cRich   = vec3(0.78, 0.15, 0.22);
      cMid    = vec3(0.18, 0.42, 0.80);
      cBright = vec3(0.90, 0.85, 0.72);
      cCloud  = vec3(0.56, 0.68, 0.86);
      cDust   = vec3(0.78, 0.66, 0.36);
    } else if (idx < 2.5) {
      // 2: Cinco de Mayo — hibiscus magenta, fresh lime emerald, marigold gold, Talavera turquoise
      cDeep   = vec3(0.06, 0.23, 0.22);
      cRich   = vec3(0.82, 0.16, 0.38);
      cMid    = vec3(0.18, 0.66, 0.38);
      cBright = vec3(0.90, 0.66, 0.14);
      cCloud  = vec3(0.24, 0.70, 0.70);
      cDust   = vec3(0.82, 0.40, 0.52);
    } else {
      // 3: Arizona Dusk — Sedona terracotta, prickly-pear rose, apricot sunset, desert turquoise, Sonoran violet
      cDeep   = vec3(0.18, 0.09, 0.29);
      cRich   = vec3(0.76, 0.27, 0.18);
      cMid    = vec3(0.80, 0.32, 0.48);
      cBright = vec3(0.90, 0.58, 0.31);
      cCloud  = vec3(0.32, 0.65, 0.64);
      cDust   = vec3(0.56, 0.44, 0.78);
    }
  }

  // World 24: Spectral Vortex — 3D obliquely tilted spiral universe (NGC 4414 perspective)
  // Combines a foreshortened black-hole event horizon, braided wet-on-wet spiral arms,
  // puffy drifting nebula splatter clouds, chalky aerosol stipple, and continuous 4-palette spectral drift.
  vec3 renderSpectralVortex(vec2 p, float breathPool, float t) {
    float rt = uTime;

    // 1. True 3D oblique ray-plane projection onto a tilted galactic disc (~54 deg inclination, ~28 deg diagonal roll)
    vec2 center = vec2(sin(rt * 0.038) * 0.05, 0.07 + cos(rt * 0.031) * 0.035);
    vec2 screenQ = p - center;

    float rollAng = 0.48 + sin(rt * 0.021) * 0.045;
    vec2 rolled = screenQ * rot(rollAng);

    float tilt = 0.94 + sin(rt * 0.026) * 0.055;
    float cosTilt = cos(tilt);
    float sinTilt = sin(tilt);
    float camDist = 4.2;
    float denom = max(cosTilt * camDist - rolled.y * sinTilt, 0.45);
    float gy = (rolled.y * camDist) / denom;
    float gx = rolled.x * (camDist + gy * sinTilt) / camDist;

    vec2 disc = vec2(gx, gy) * 0.86;
    float r = length(disc);
    float ang = atan(disc.y, disc.x);

    // Subtle 3D depth cue: near foreground rim sweeps closer/richer while far receding rim softens into cosmic depth
    float depthCue = clamp(1.06 - gy * 0.11, 0.80, 1.18);

    // 2. Continuous smooth cycling across all 4 curated palettes (~35s per palette -> full 4-palette trip per stay)
    // A gentle radial phase lag ripples the incoming palette outward along the spiral arms
    float cyclePos = mod(rt * 0.0285 + clamp(r, 0.0, 1.5) * 0.10, 4.0);
    float idxA = floor(cyclePos);
    float idxB = mod(idxA + 1.0, 4.0);
    float palBlend = smoothstep(0.08, 0.92, fract(cyclePos));

    vec3 dA, rA, mA, bA, clA, duA;
    vec3 dB, rB, mB, bB, clB, duB;
    getSpectralVortexPalette(idxA, dA, rA, mA, bA, clA, duA);
    getSpectralVortexPalette(idxB, dB, rB, mB, bB, clB, duB);

    vec3 cDeep   = mix(dA,  dB,  palBlend);
    vec3 cRich   = mix(rA,  rB,  palBlend);
    vec3 cMid    = mix(mA,  mB,  palBlend);
    vec3 cBright = mix(bA,  bB,  palBlend);
    vec3 cCloud  = mix(clA, clB, palBlend);
    vec3 cDust   = mix(duA, duB, palBlend);

    // Fine chalky / aerosol overspray stipple grain in screen space (crisp uniform pixel texture)
    float stippleFine = hash21(floor(p * 230.0) + floor(rt * 0.35) * 0.07);
    float stippleMed  = hash21(floor(p * 115.0) + 17.3);
    float grain = paperGrain(p * 1.4);
    float sprayDither = (stippleFine * 0.65 + stippleMed * 0.35) - 0.5;

    // 3. Un-tilted deep obsidian space void + soft galactic dust rift + multi-scale pinpoint starfield
    vec3 col = vec3(0.009, 0.010, 0.015);
    float riftBand = exp(-pow((rolled.y + sin(rolled.x * 1.3 + rt * 0.02) * 0.14) * 2.5, 2.0));
    float riftCloud = fbm2(rolled * 2.4 + vec2(rt * 0.015, -rt * 0.008));
    col += cDust * riftBand * smoothstep(0.32, 0.82, riftCloud) * 0.20;

    // Crisp un-tilted background micro-stars floating in deep space behind the tilted galaxy
    vec2 starGrid1 = p * 46.0 + vec2(rt * 0.014, -rt * 0.009);
    vec2 sId1 = floor(starGrid1);
    vec2 sUv1 = fract(starGrid1) - 0.5;
    float sHash1 = hash21(sId1 + 3.1);
    if (sHash1 > 0.895) {
      vec2 sOff = vec2(hash21(sId1 + 11.7), hash21(sId1 + 29.3)) - 0.5;
      float sDist = length(sUv1 - sOff * 0.62);
      float twinkle = 0.55 + 0.45 * sin(rt * (1.2 + fract(sHash1 * 19.0) * 1.8) + sHash1 * 47.0);
      float starCore = exp(-sDist * 14.0) * twinkle;
      vec3 starCol = sHash1 > 0.965 ? mix(vec3(0.95, 0.94, 0.90), cBright, 0.42)
                   : (sHash1 > 0.935 ? mix(vec3(0.85, 0.92, 1.0), cCloud, 0.38) : mix(cDust, vec3(0.92), 0.35));
      col += starCol * starCore * 0.74;
    }

    vec2 starGrid2 = p * 92.0 + vec2(-rt * 0.011, rt * 0.008);
    vec2 sId2 = floor(starGrid2);
    vec2 sUv2 = fract(starGrid2) - 0.5;
    float sHash2 = hash21(sId2 + 51.4);
    if (sHash2 > 0.922) {
      float sDist2 = length(sUv2);
      float twinkle2 = 0.50 + 0.50 * sin(rt * 1.9 + sHash2 * 63.0);
      col += mix(vec3(0.88, 0.90, 0.96), cMid, 0.28) * exp(-sDist2 * 16.0) * twinkle2 * 0.48;
    }

    // 4. Outer drifting puffy splatter-paint galactic halo & flung nebula plumes on the tilted disc
    vec2 cloudCoord = disc * rot(rt * 0.018);
    vec2 cWarp = vec2(
      fbm2(cloudCoord * 1.55 + vec2(rt * 0.018, 3.2)),
      fbm2(cloudCoord * 1.55 + vec2(-rt * 0.014, 9.4))
    ) - 0.5;
    float outerField = fbm2(cloudCoord * 1.85 + cWarp * 1.05 + vec2(1.4, -2.1));
    float puffDetail = fbm2(cloudCoord * 4.2 - cWarp * 0.9 + vec2(-rt * 0.012, rt * 0.010));
    float discHaloFade = smoothstep(0.32, 0.72, r) * (1.0 - smoothstep(1.05, 1.72, r));
    float outerShape = outerField * 0.72 + puffDetail * 0.34 - (1.0 - discHaloFade) * 0.32;
    float outerMask = smoothstep(0.42, 0.72, outerShape + sprayDither * 0.14) * discHaloFade;

    // Outward logarithmic spiral paint-splatter plumes flung from the tilted arms
    float splatterAngle = ang + 2.35 * log(r + 0.26) - rt * 0.045 + cWarp.x * 0.50;
    float plumeRays = pow(max(0.0, 0.5 + 0.5 * sin(splatterAngle * 3.0 + fbm2(disc * 2.2) * 2.8)), 2.0);
    float plumeFade = smoothstep(0.28, 0.62, r) * (1.0 - smoothstep(0.88, 1.58, r));
    float plumePuff = fbm2(vec2(ang * 2.2 + log(r + 0.25) * 1.8, r * 3.0 - rt * 0.055) + cWarp * 0.55);
    float splatterMask = smoothstep(0.42, 0.72, plumeRays * 0.64 + plumePuff * 0.54 + sprayDither * 0.15) * plumeFade;

    // Color each outer cloud bank organically across cycling cloud, mid, rich & bright tones
    float cloudTone = fbm2(cloudCoord * 1.25 + vec2(7.3, -4.1));
    vec3 outerCloudCol = mix(cCloud, cRich, smoothstep(0.28, 0.62, cloudTone));
    outerCloudCol = mix(outerCloudCol, cMid, smoothstep(0.56, 0.86, puffDetail));
    outerCloudCol = mix(outerCloudCol, cBright, smoothstep(0.68, 0.94, outerField) * 0.55);
    outerCloudCol *= (0.56 + 0.34 * smoothstep(0.40, 0.82, outerShape)) * depthCue;
    col = mix(col, outerCloudCol, clamp(outerMask * 0.80, 0.0, 0.86));

    // Blend outward paint-splatter tendrils
    vec3 splatterCol = mix(cMid, cCloud, smoothstep(0.30, 0.75, plumePuff));
    splatterCol = mix(splatterCol, cBright, smoothstep(0.65, 0.92, plumeRays) * 0.45);
    col = mix(col, splatterCol * 0.82 * depthCue, clamp(splatterMask * 0.74, 0.0, 0.82));

    // 5. Tilted Logarithmic Multi-Arm Spectral Spiral Accretion Disc (NGC 4414 flocculent arms + marbled paint ribbons)
    float swirlAngle = ang + 3.25 * log(r + 0.22) + 0.95 / (r + 0.30) - rt * 0.16;
    vec2 swirlP = vec2(cos(swirlAngle), sin(swirlAngle)) * r;
    vec2 vortexWarp = vec2(
      fbm2(swirlP * 2.5 + vec2(rt * 0.028, 1.7)),
      fbm2(swirlP * 2.5 + vec2(-rt * 0.024, 6.3))
    ) - 0.5;

    // Soft billowy galactic edge tapering smoothly into deep space
    float lobeMod = fbm2(vec2(cos(ang * 3.0 - rt * 0.04), sin(ang * 3.0 - rt * 0.04)) * 1.9 + vortexWarp * 1.35);
    float outerRadius = 0.78 + 0.24 * lobeMod + 0.07 * sin(ang * 4.0 + log(r + 0.3) * 2.0 - rt * 0.08);
    float vortexOuter = 1.0 - smoothstep(outerRadius - 0.26, outerRadius + 0.24, r + sprayDither * 0.08);

    // Flocculent multi-arm spiral filaments + braided marbled paint ribbons
    float ribbonCoord = swirlAngle * 2.0 + fbm2(swirlP * 3.4 + vortexWarp * 1.65) * 3.6;
    float flocculent = fbm2(vec2(swirlAngle * 1.6, r * 5.2 - rt * 0.06) + vortexWarp * 1.2);
    float bandA = 0.5 + 0.5 * sin(ribbonCoord);
    float bandB = 0.5 + 0.5 * sin(ribbonCoord * 1.5 + 2.15 + r * 3.0);
    float bandC = 0.5 + 0.5 * sin(ribbonCoord * 2.5 - 1.35 - r * 4.2);
    float paintMarble = fbm2(swirlP * 4.8 + vortexWarp * 2.0);

    vec3 vortexCol = mix(cDeep, cRich, smoothstep(0.18, 0.82, bandA));
    vortexCol = mix(vortexCol, cMid, smoothstep(0.30, 0.84, bandB) * 0.86);
    vortexCol = mix(vortexCol, cBright, smoothstep(0.50, 0.90, bandC * 0.72 + flocculent * 0.38) * 0.80);
    vortexCol = mix(vortexCol, cCloud, smoothstep(0.56, 0.88, paintMarble) * smoothstep(0.26, 0.74, r) * 0.66);

    // Dark cosmic dust lanes & ink marbling threads weaving between the spiral arms (NGC 4414 signature)
    float darkThread = smoothstep(0.70, 0.94, 0.5 + 0.5 * sin(ribbonCoord * 2.0 + 3.9 + flocculent * 1.8));
    vortexCol = mix(vortexCol, cDeep * 0.26, darkThread * 0.52);

    // Gentle radial luminous falloff from inner accretion ring outward to wispy star-cloud rim
    float radialLum = mix(1.08, 0.74, smoothstep(0.24, 0.96, r)) * depthCue;
    float vortexBody = vortexOuter * smoothstep(0.11, 0.25, r + sprayDither * 0.03);
    col = mix(col, vortexCol * radialLum * (0.86 + 0.14 * breathPool), clamp(vortexBody * 0.95, 0.0, 0.96));

    // Delicate glowing accretion lip hugging the foreshortened event horizon
    float rimGlow = exp(-pow((r - 0.215) / 0.055, 2.0)) * (0.65 + 0.35 * sin(ang * 2.0 - rt * 0.22));
    col += mix(cBright, cCloud, 0.40) * rimGlow * 0.28 * depthCue;

    // 6. Foreshortened Deep Black-Hole Event Horizon Center with delicate inner paint wisp dipping into the void
    float horizonHole = 1.0 - smoothstep(0.125, 0.225, r + (lobeMod - 0.5) * 0.030);
    col = mix(col, vec3(0.005, 0.006, 0.010), horizonHole * 0.98);

    // Slender spiraling paint tongue curling softly inside the foreshortened black-hole pupil
    float innerSpiral = pow(max(0.0, 0.5 + 0.5 * sin(ang + 6.4 * r * 3.5 - rt * 0.28)), 6.0);
    float innerWispMask = smoothstep(0.025, 0.085, r) * (1.0 - smoothstep(0.11, 0.21, r));
    col += mix(cRich, cBright, 0.52) * innerSpiral * innerWispMask * 0.46;

    // 7. Embedded spiral-arm star clusters + subtle foreground paint-mist specks & velvety painterly tooth
    float armSparkle = step(0.978, hash21(floor(disc * 95.0) + vec2(12.4, 5.8)));
    col += mix(vec3(0.95, 0.96, 1.0), cBright, 0.45) * armSparkle * vortexBody * (0.32 + 0.28 * flocculent);

    float dustSpeck = step(0.986, hash21(floor(p * 145.0) + vec2(3.7, 9.2)));
    col += mix(cBright, cCloud, 0.5) * dustSpeck * (0.18 + 0.16 * vortexOuter) * (1.0 - horizonHole);
    col *= (1.0 + grain * 0.10);

    // Velvety TV-friendly headroom so Layer 3 subjects hover cleanly over the tilted spectral galaxy
    return col * 0.88;
  }

  vec3 sampleWorld(float id, vec2 pHorizon, vec2 pRadial, float breathPool, float t) {
    // Radial / organic focal worlds bloom off-center from multiple asynchronous breathing focal spots
    float radialBreath = 0.64 + 0.46 * breathPool;
    // Horizon / fluid worlds preserve natural gravity while gently swelling across breathing light pools
    float horizonBreath = 0.78 + 0.30 * breathPool;

    if (id < 0.5) return renderJulia(pRadial, t) * radialBreath;
    if (id < 1.5) return renderKaleidoscope(pRadial, t) * radialBreath;
    if (id < 2.5) return renderStainedGlass(pRadial, t) * radialBreath;
    if (id < 3.5) return renderNebula(pRadial, t) * radialBreath;
    if (id < 4.5) return renderCaustics(pHorizon, t) * horizonBreath;
    if (id < 5.5) return renderAurora(pHorizon, t) * horizonBreath;
    if (id < 6.5) return renderLiquidOil(pHorizon, t) * horizonBreath;
    if (id < 7.5) return renderPrismGeode(pRadial, t) * radialBreath;
    if (id < 8.5) return renderMycelium(pRadial, t) * radialBreath;
    if (id < 9.5) return renderCanopy(pRadial, t) * radialBreath;
    if (id < 10.5) return renderCloudscape(pHorizon, t) * horizonBreath;
    if (id < 11.5) return renderSilkFire(pHorizon, t) * horizonBreath;
    if (id < 12.5) return renderStormLightning(pHorizon, t) * horizonBreath;
    if (id < 13.5) return renderDesertDunes(pHorizon, t) * horizonBreath;
    if (id < 14.5) return renderInkWash(pHorizon, t) * horizonBreath;
    if (id < 15.5) return renderCathedralBeams(pHorizon, t) * horizonBreath;
    if (id < 16.5) return renderWatercolorMountains(pHorizon, t) * horizonBreath;
    if (id < 17.5) return renderWatercolorCoast(pHorizon, t) * horizonBreath;
    if (id < 18.5) return renderWatercolorBlooms(pHorizon, t) * horizonBreath;
    if (id < 19.5) return renderImpastoSky(pHorizon, t) * horizonBreath;
    if (id < 20.5) return renderKintsugiLacquer(pHorizon, t) * horizonBreath;
    if (id < 21.5) return renderUkiyoeWaves(pHorizon, t) * horizonBreath;
    if (id < 22.5) return renderPeeledPaint(pHorizon, t) * horizonBreath;
    if (id < 23.5) return renderMainframeBokeh(pHorizon, breathPool, t) * (0.86 + 0.22 * breathPool);
    return renderSpectralVortex(pHorizon, breathPool, t) * (0.88 + 0.18 * breathPool);
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 p = (vUv - 0.5) * 2.0 * aspect;

    // Gentle liquid underwater wave sway when aquatic atmosphere is active (calm 2x slower bg tempo)
    if (uUnderwater > 0.01) {
      p.x += sin(p.y * 2.8 + uBgTime * 0.48) * 0.028 * uUnderwater;
      p.y += cos(p.x * 2.3 - uBgTime * 0.38) * 0.020 * uUnderwater;
    }

    // 3 Asynchronous off-center breathing focal pools (never going fully dark; staggered swells across wide canvas)
    float d0 = length(p - uFocal0.xy);
    float d1 = length(p - uFocal1.xy);
    float d2 = length(p - uFocal2.xy);
    float b0 = exp(-d0 * d0 * uFocal0.w) * uFocal0.z;
    float b1 = exp(-d1 * d1 * uFocal1.w) * uFocal1.z;
    float b2 = exp(-d2 * d2 * uFocal2.w) * uFocal2.z;
    float breathPool = clamp(b0 + b1 + b2, 0.0, 1.35);

    // Gaussian-weighted nearest breathing focal origin so radial worlds (fractals, mandalas, nebulae)
    // emerge organically from multiple off-center regions and gently expand/recede at offset tempos
    float fw0 = exp(-d0 * 1.32) * (0.26 + 0.74 * uFocal0.z);
    float fw1 = exp(-d1 * 1.32) * (0.26 + 0.74 * uFocal1.z);
    float fw2 = exp(-d2 * 1.32) * (0.26 + 0.74 * uFocal2.z);
    float fwSum = fw0 + fw1 + fw2 + 0.0001;
    vec2 activeCenter = (uFocal0.xy * fw0 + uFocal1.xy * fw1 + uFocal2.xy * fw2) / fwSum;
    float activeBreath = (uFocal0.z * fw0 + uFocal1.z * fw1 + uFocal2.z * fw2) / fwSum;

    vec2 radialBase = (p - activeCenter) * (1.14 - 0.22 * activeBreath);
    float rDist = length(radialBase);
    float twistAngle = uTwist * sin(rDist * 1.35 - uBgTime * 0.065) * 0.45;
    vec2 wpRadial = radialBase * rot(twistAngle);

    if (uKaleido > 0.01) {
      float a = atan(wpRadial.y, wpRadial.x);
      float seg = TAU / 8.0;
      float fa = abs(mod(a + PI, seg) - seg * 0.5);
      vec2 kp = vec2(cos(fa), sin(fa)) * length(wpRadial);
      wpRadial = mix(wpRadial, kp, uKaleido * 0.36);
    }

    float dist = length(p);
    vec2 wpHorizon = p * rot(uTwist * 0.20 * sin(dist * 1.15 - uBgTime * 0.055));

    // Keep at most 2 sampleWorld() call sites (instead of 4) so GPU shader compilation stays lean & fast
    float idA = uMorph > 0.996 ? uSceneB : uSceneA;
    vec3 colA = sampleWorld(idA, wpHorizon, wpRadial, breathPool, uBgTime);
    vec3 color = colA;
    if (uMorph > 0.004 && uMorph < 0.996) {
      vec3 colB = sampleWorld(uSceneB, wpHorizon, wpRadial, breathPool, uBgTime);

      float maskNoise = fbm2(p * 1.45 + vec2(uBgTime * 0.025, -uBgTime * 0.02));
      float lumB = dot(colB, vec3(0.299, 0.587, 0.114));
      float dissolve = smoothstep(
        uMorph * 1.45 - 0.45,
        uMorph * 1.45 + 0.10,
        maskNoise * 0.72 + lumB * 0.28
      );
      float blendW = 1.0 - dissolve;

      vec3 baseMix = mix(colA, colB, blendW);
      float overlapAmt = sin(clamp(uMorph, 0.0, 1.0) * PI);
      vec3 screenBlend = 1.0 - (1.0 - colA * 0.85) * (1.0 - colB * 0.85);
      color = mix(baseMix, screenBlend, overlapAmt * 0.42);
    }

    // Gentle wide-canvas vignette so full-frame widescreen regions stay bright & open
    float vig = smoothstep(2.45, 0.45, dist);
    color *= (0.72 + 0.32 * vig);

    gl_FragColor = vec4(max(color, 0.0), 1.0);
  }
`;

// ============================================================
// CUSTOM 3D SHADERS
// ============================================================
const PLANET_VERTEX_SHADER = `
  varying vec3 vNormal;
  varying vec3 vLocalPos;
  varying vec3 vViewPos;
  void main() {
    vLocalPos = normalize(position);
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const PLANET_FRAGMENT_SHADER = `
  precision highp float;
  varying vec3 vNormal;
  varying vec3 vLocalPos;
  varying vec3 vViewPos;

  uniform float uTime;
  uniform float uOpacity;
  uniform vec3 uKeyColor;
  uniform vec3 uRimColor;
  uniform vec3 uAccentColor;

  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }

  float noise3(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash31(i), hash31(i + vec3(1,0,0)), f.x),
          mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x),
          mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }

  float fbm3(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise3(p);
      p = p * 2.05 + vec3(0.4, -0.3, 0.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vViewPos);
    vec3 lightDir = normalize(vec3(-0.75, 0.45, 0.65));

    float swirl = fbm3(vLocalPos * 3.2 + vec3(uTime * 0.04, 0.0, -uTime * 0.03));
    float bands = sin(vLocalPos.y * 14.0 + swirl * 4.2) * 0.5 + 0.5;
    float fine = fbm3(vLocalPos * 7.0 + vec3(swirl * 2.0, uTime * 0.02, 0.0));

    vec3 colA = mix(uAccentColor * 0.45, uKeyColor, bands);
    vec3 surface = mix(colA, uRimColor * 0.9, fine * 0.48);

    float diff = smoothstep(-0.22, 0.95, dot(n, lightDir));
    float fresnel = pow(1.0 - max(dot(n, v), 0.0), 3.2);

    vec3 lit = surface * (0.12 + 0.95 * diff) + uRimColor * fresnel * (0.45 + 0.85 * diff);
    gl_FragColor = vec4(lit, uOpacity);
  }
`;

const RING_VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const RING_FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uOpacity;
  uniform vec3 uKeyColor;
  uniform vec3 uRimColor;

  void main() {
    vec2 centered = vUv - 0.5;
    float r = length(centered) * 2.0;
    if (r < 0.46 || r > 1.0) discard;

    float t = (r - 0.46) / 0.54;
    float fineBands = 0.5 + 0.5 * sin(t * 58.0 + sin(t * 14.0) * 1.5);
    float cassiniGap = smoothstep(0.02, 0.06, abs(t - 0.62));
    float edgeFade = smoothstep(0.0, 0.12, t) * smoothstep(1.0, 0.82, t);
    float angle = atan(centered.y, centered.x);
    float shimmer = 0.8 + 0.2 * sin(angle * 3.0 + uTime * 0.15);

    vec3 col = mix(uRimColor, uKeyColor, 0.35 + 0.65 * fineBands);
    float alpha = edgeFade * cassiniGap * (0.28 + 0.55 * fineBands) * shimmer * uOpacity * 0.78;
    gl_FragColor = vec4(col, alpha);
  }
`;

const FRESNEL_VERTEX_SHADER = `
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uPulse;
  void main() {
    vUv = uv;
    vec3 pos = position;
    if (uPulse > 0.001) {
      float wave = sin(uTime * 0.95 - pos.y * 2.6) * 0.08 * uPulse;
      pos.x *= (1.0 + wave);
      pos.z *= (1.0 + wave);
    }
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const FRESNEL_FRAGMENT_SHADER = `
  precision highp float;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec2 vUv;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;
  uniform float uPower;
  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vViewPos);
    float fres = pow(1.0 - abs(dot(n, v)), uPower);
    vec3 col = mix(uColorA, uColorB, clamp(fres + vUv.y * 0.35, 0.0, 1.0));
    float alpha = clamp((0.14 + 0.86 * fres) * uOpacity, 0.0, 0.95);
    gl_FragColor = vec4(col * (1.1 + fres * 0.6), alpha);
  }
`;

// Psychedelic Bioluminescent Mushroom Cap Shader (fluted gills + glowing spots + iridescent rim)
const MUSHROOM_CAP_VERTEX_SHADER = `
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;
  varying vec2 vUv;
  uniform float uTime;
  void main() {
    vUv = uv;
    vLocalPos = position;
    vec3 pos = position;
    // Gentle organic breathing pulsation along cap rim
    float rimFactor = smoothstep(0.2, 1.2, length(pos.xz));
    float breath = sin(uTime * 0.75 + atan(pos.z, pos.x) * 3.0) * 0.045 * rimFactor;
    pos.y += breath;
    pos.xz *= (1.0 + breath * 0.45);
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const MUSHROOM_CAP_FRAGMENT_SHADER = `
  precision highp float;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  uniform float uOpacity;
  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vViewPos);
    float fres = pow(1.0 - abs(dot(n, v)), 1.9);

    float angle = atan(vLocalPos.z, vLocalPos.x);
    float radial = length(vLocalPos.xz);
    // Radial fluted gill striations + soft bioluminescent spots
    float gills = 0.5 + 0.5 * sin(angle * 28.0 + radial * 4.0);
    float spots = pow(max(0.0, sin(angle * 7.0 + uTime * 0.15) * sin(radial * 9.5 - uTime * 0.25)), 4.0);
    float pulse = 0.78 + 0.22 * sin(uTime * 0.85 - radial * 2.5);

    vec3 capCol = mix(uColorA, uColorB, clamp(fres * 0.85 + radial * 0.45, 0.0, 1.0));
    capCol += uColorC * (spots * 0.85 + gills * 0.24) * pulse;
    float alpha = clamp((0.20 + 0.72 * fres + gills * 0.14) * uOpacity, 0.0, 0.90);
    gl_FragColor = vec4(capCol * (0.95 + fres * 0.55), alpha);
  }
`;

const ETHEREAL_POLY_VERTEX_SHADER = `
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vViewDist;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vViewDist = -mvPos.z;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const ETHEREAL_POLY_FRAGMENT_SHADER = `
  precision highp float;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vViewDist;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;
  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vViewPos);
    float fres = pow(1.0 - abs(dot(n, v)), 1.55);
    float farFade = smoothstep(64.0, 24.0, vViewDist);
    float nearFade = smoothstep(2.4, 11.8, vViewDist);
    float depthFade = farFade * nearFade;
    vec3 col = mix(uColorA, uColorB, 0.25 + 0.75 * fres);
    float alpha = (0.32 + 0.68 * fres) * depthFade * uOpacity;
    gl_FragColor = vec4(col, alpha);
  }
`;

const ETHEREAL_LINE_VERTEX_SHADER = `
  varying float vViewDist;
  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewDist = -mvPos.z;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const ETHEREAL_LINE_FRAGMENT_SHADER = `
  precision highp float;
  varying float vViewDist;
  uniform vec3 uColor;
  uniform float uOpacity;
  void main() {
    float farFade = smoothstep(62.0, 22.0, vViewDist);
    float nearFade = smoothstep(3.0, 12.5, vViewDist);
    float alpha = farFade * nearFade * uOpacity;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

// Translucent Glassy Underwater Bubble Shader (InstancedMesh compatible)
const BUBBLE_VERTEX_SHADER = `
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vViewDist;
  void main() {
    vec4 localPos = vec4(position, 1.0);
    vec3 localNormal = normal;
    #ifdef USE_INSTANCING
      localPos = instanceMatrix * localPos;
      localNormal = mat3(instanceMatrix) * localNormal;
    #endif
    vNormal = normalize(normalMatrix * localNormal);
    vec4 mvPos = modelViewMatrix * localPos;
    vViewPos = -mvPos.xyz;
    vViewDist = -mvPos.z;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const BUBBLE_FRAGMENT_SHADER = `
  precision highp float;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vViewDist;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;
  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vViewPos);
    float ndv = max(dot(n, v), 0.0);
    float rim = pow(1.0 - ndv, 2.75);
    vec3 lightDir = normalize(vec3(-0.45, 0.78, 0.55));
    vec3 halfVec = normalize(lightDir + v);
    float spec = pow(max(dot(n, halfVec), 0.0), 26.0);
    float depthFade = smoothstep(32.0, 12.0, vViewDist) * smoothstep(1.2, 4.2, vViewDist);

    vec3 col = mix(uColorA, uColorB, rim * 0.75) * (0.85 + 0.65 * rim) + vec3(0.95, 0.99, 1.0) * spec * 1.15;
    float alpha = clamp((rim * 0.72 + spec * 0.85 + 0.04) * depthFade * uOpacity, 0.0, 0.92);
    gl_FragColor = vec4(col, alpha);
  }
`;

// Translucent Veined Leaf / Blossom Petal Shader (InstancedMesh compatible)
const LEAF_VERTEX_SHADER = `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vViewDist;
  void main() {
    vUv = uv;
    vec4 localPos = vec4(position, 1.0);
    vec3 localNormal = normal;
    #ifdef USE_INSTANCING
      localPos = instanceMatrix * localPos;
      localNormal = mat3(instanceMatrix) * localNormal;
    #endif
    vNormal = normalize(normalMatrix * localNormal);
    vec4 mvPos = modelViewMatrix * localPos;
    vViewPos = -mvPos.xyz;
    vViewDist = -mvPos.z;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const LEAF_FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vViewDist;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;
  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vViewPos);
    float fres = pow(1.0 - abs(dot(n, v)), 1.6);
    // Delicate central midrib & feathery side veins
    float midrib = exp(-abs(vUv.x - 0.5) * 28.0);
    float veins = pow(0.5 + 0.5 * sin((vUv.y * 16.0 - abs(vUv.x - 0.5) * 14.0)), 4.0) * 0.4;
    float edgeSoft = sin(vUv.x * 3.14159265) * sin(vUv.y * 3.14159265);
    float depthFade = smoothstep(30.0, 10.0, vViewDist) * smoothstep(1.5, 4.5, vViewDist);

    vec3 col = mix(uColorA, uColorB, vUv.y * 0.7 + fres * 0.3) * (0.85 + midrib * 0.65 + veins);
    float alpha = clamp((0.26 + 0.44 * fres + midrib * 0.35) * smoothstep(0.0, 0.22, edgeSoft) * depthFade * uOpacity, 0.0, 0.85);
    gl_FragColor = vec4(col, alpha);
  }
`;

// Swaying Underwater Light Curtain / Willow Veil / Rising Fire Wisp Ribbon Shader
const FLOW_RIBBON_VERTEX_SHADER = `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uPhase;
  uniform float uSwayAmp;
  uniform float uSpeed;
  uniform float uAnchorTop;
  void main() {
    vUv = uv;
    vec3 pos = position;
    // If anchored at top (willow veil), top stays still while lower tips sway gracefully
    float mobility = uAnchorTop > 0.5 ? (1.0 - uv.y) : (0.3 + uv.y * 0.9);
    float sway = sin(pos.y * 0.45 + uTime * uSpeed + uPhase) * uSwayAmp
      + cos(pos.y * 0.9 - uTime * uSpeed * 0.65 + uPhase * 1.7) * (uSwayAmp * 0.4);
    pos.x += sway * mobility;
    pos.z += cos(pos.y * 0.5 + uTime * uSpeed * 0.8 + uPhase) * (uSwayAmp * 0.55) * mobility;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FLOW_RIBBON_FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 vUv;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;
  uniform float uTime;
  uniform float uPhase;
  uniform float uVeinsFreq;
  void main() {
    float edgeX = sin(vUv.x * 3.14159265);
    float edgeY = smoothstep(0.0, 0.22, vUv.y) * smoothstep(1.0, 0.78, vUv.y);
    float veins = 0.52 + 0.48 * sin(vUv.x * uVeinsFreq + vUv.y * 9.0 - uTime * 0.16 + uPhase);
    vec3 col = mix(uColorA, uColorB, vUv.y);
    float alpha = pow(edgeX, 1.65) * edgeY * veins * uOpacity;
    gl_FragColor = vec4(col, alpha);
  }
`;

// Faceted Translucent Ice Crystal / Icicle Refraction Shader
const ICE_CRYSTAL_VERTEX_SHADER = `
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const ICE_CRYSTAL_FRAGMENT_SHADER = `
  precision highp float;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;
  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vViewPos);
    float fres = pow(1.0 - abs(dot(n, v)), 2.2);
    vec3 lightDir = normalize(vec3(sin(uTime * 0.18) * 0.7, 0.65, 0.6));
    float spec = pow(max(dot(n, normalize(lightDir + v)), 0.0), 22.0);
    float shimmer = 0.75 + 0.25 * sin(vUv.y * 14.0 - uTime * 0.45);

    vec3 col = mix(uColorA, uColorB, fres * 0.7 + vUv.y * 0.3) * (0.75 + 0.55 * fres)
      + vec3(0.92, 0.98, 1.0) * spec * 1.1;
    float alpha = clamp((0.18 + 0.65 * fres + spec * 0.6) * shimmer * uOpacity, 0.0, 0.88);
    gl_FragColor = vec4(col, alpha);
  }
`;

// Layer 3 World 21: Handcrafted Translucent Yi Peng / Kongming Paper Sky Lantern Shader
const SKY_LANTERN_VERTEX_SHADER = `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const SKY_LANTERN_FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  uniform sampler2D uPaperTex;
  uniform float uTime;
  uniform float uPhase;
  uniform vec3 uColorHot;
  uniform vec3 uColorMid;
  uniform vec3 uColorTop;
  uniform float uOpacity;
  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vViewPos);
    float ndotv = abs(dot(n, v));
    float fres = pow(1.0 - ndotv, 1.75);

    // Sample mulberry rice-paper fiber & bamboo seam texture (R=paper translucency/fibers, G=bamboo ribs/ink motif)
    vec4 paper = texture2D(uPaperTex, vUv);
    float fiberLight = paper.r;
    float seamMask = paper.g; // 1.0 on open rice paper, lower on dark vertical bamboo ribs & faint ink motif

    // Live warm candle-flame breathing inside the bottom opening (vUv.y = 0 bottom mouth -> 1 dome top)
    float flicker = 0.90 + 0.06 * sin(uTime * 3.1 + uPhase * 7.3)
                  + 0.04 * cos(uTime * 5.3 + uPhase * 13.1);

    // Internal upward thermal light falloff from glowing fuel cell to rich warm amber/vermilion upper crown
    float hotCore = pow(smoothstep(0.72, 0.02, vUv.y), 1.55) * flicker;
    float midGlow = smoothstep(0.98, 0.14, vUv.y);
    float innerWall = gl_FrontFacing ? 1.0 : 1.18; // Warm glowing interior visible through the open mouth!

    vec3 shellCol = mix(uColorTop, uColorMid, midGlow);
    shellCol = mix(shellCol, uColorHot, clamp(hotCore * 0.86, 0.0, 1.0));
    // Mulberry paper pulp texture & delicate vertical bamboo ribs
    shellCol *= (0.76 + 0.32 * fiberLight) * mix(0.46, 1.0, seamMask) * innerWall;
    // Soft warm backlit edge halo along curved lantern walls
    shellCol += uColorHot * (hotCore * 0.36 + fres * 0.18 * midGlow);

    // Graceful rice-paper translucency (~0.74-0.84) so stars, clouds & backdrops softly shimmer through
    float paperAlpha = mix(0.68, 0.86, clamp(hotCore * 0.5 + (1.0 - seamMask) * 0.45 + fres * 0.35, 0.0, 1.0));
    float alpha = clamp(paperAlpha * uOpacity, 0.0, 0.90);
    gl_FragColor = vec4(shellCol, alpha);
  }
`;

// Translucent Wireframe Cartographic Earth Shader (shared by Layer 3 Hero Terra & Layer 2 Giant Blueprint Globe)
const WIREFRAME_EARTH_VERTEX_SHADER = `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const WIREFRAME_EARTH_FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  uniform sampler2D uEarthTex;
  uniform float uTime;
  uniform vec3 uColorLine;
  uniform vec3 uColorFill;
  uniform vec3 uColorRim;
  uniform float uBackFade;
  uniform float uOpacity;
  void main() {
    if (uOpacity < 0.004) discard;
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vViewPos);
    float ndotv = abs(dot(n, v));
    float fres = pow(1.0 - ndotv, 2.2);

    // Channel encoding: R = crisp continent coastlines, G = country borders & lat/lon grid, B = translucent landmass fill
    vec4 m = texture2D(uEarthTex, vUv);
    float coast = m.r;
    float bordersGrid = m.g;
    float landFill = m.b;

    // Front hemisphere glows crisply; back hemisphere shows through as a ghosted holographic wireframe!
    float faceVis = gl_FrontFacing ? 1.0 : uBackFade;
    float scanShimmer = 0.90 + 0.10 * sin(vUv.y * 18.0 - uTime * 0.45 + vUv.x * 6.28318);

    vec3 col = uColorFill * (landFill * 0.48 + fres * 0.24);
    col += uColorLine * (coast * 1.15 + bordersGrid * 0.62) * scanShimmer;
    col += uColorRim * (fres * 0.72 + coast * 0.25);

    float rawAlpha = clamp(
      coast * 0.92 + bordersGrid * 0.46 + landFill * 0.16 + fres * 0.34,
      0.0,
      0.94
    );
    float alpha = rawAlpha * faceVis * uOpacity;
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

// Solar Eclipse & Diamond Corona Disc Shader
const ECLIPSE_CORONA_VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const ECLIPSE_CORONA_FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec3 uColorCore;
  uniform vec3 uColorHalo;
  uniform float uOpacity;
  void main() {
    vec2 uv = (vUv - 0.5) * 2.0;
    float r = length(uv);
    float ang = atan(uv.y, uv.x);

    // Inner lunar edge radius ~ 0.305
    float limb = 0.305;
    float outside = smoothstep(limb - 0.02, limb + 0.015, r);

    // Sweeping equatorial & polar corona plasma streamers
    float stream1 = 0.55 + 0.45 * sin(ang * 2.0 + uTime * 0.09);
    float stream2 = 0.50 + 0.50 * sin(ang * 5.0 - uTime * 0.14 + r * 3.8);
    float fineRays = 0.65 + 0.35 * sin(ang * 13.0 + uTime * 0.22 - r * 5.2);
    float coronaDecay = exp(-(r - limb) * (3.6 - 1.35 * stream1));
    float innerRing = exp(-abs(r - limb) * 34.0);

    // Slowly orbiting Diamond Ring specular flare right on the lunar limb
    float diamondAngle = uTime * 0.16 + 0.85;
    vec2 diamondPos = vec2(cos(diamondAngle), sin(diamondAngle)) * (limb + 0.008);
    float dDist = length(uv - diamondPos);
    float diamondPulse = 0.75 + 0.25 * sin(uTime * 0.65);
    float diamondCore = exp(-dDist * 22.0) * diamondPulse;
    float diamondStar = exp(-dDist * 7.5) * (0.45 + 0.55 * pow(abs(cos((atan(uv.y - diamondPos.y, uv.x - diamondPos.x) - diamondAngle) * 2.0)), 6.0)) * diamondPulse;

    float edgeFade = smoothstep(1.0, 0.65, r);
    float coronaMask = coronaDecay * (0.42 + 0.58 * stream2 * fineRays) * outside * edgeFade;

    vec3 col = mix(uColorHalo, uColorCore, clamp(innerRing * 0.8 + coronaDecay * 0.55, 0.0, 1.0));
    col = col * (coronaMask * 0.95 + innerRing * 0.95)
      + mix(uColorCore, vec3(1.0, 0.98, 0.92), 0.7) * (diamondCore * 1.4 + diamondStar * 0.55);

    float alpha = clamp((coronaMask * 0.82 + innerRing * 0.85 + diamondCore * 1.1 + diamondStar * 0.4) * edgeFade * uOpacity, 0.0, 0.95);
    gl_FragColor = vec4(col, alpha);
  }
`;

// Undulating Bioluminescent Manta Ray Shader
const MANTA_VERTEX_SHADER = `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;
  uniform float uTime;
  uniform float uPhase;
  void main() {
    vUv = uv;
    vec3 pos = position;
    // Traveling undulating wingbeat from nose (+z) to trailing edge (-z) and outward along wingspan (|x|)
    float span = abs(pos.x);
    float wingFactor = smoothstep(0.18, 2.75, span);
    float wavePhase = uTime * 1.35 + uPhase - span * 0.72 + pos.z * 0.45;
    float flap = sin(wavePhase) * 0.52 * wingFactor * wingFactor;
    pos.y += flap;

    // Gentle whip-tail trailing sine wave behind the body (z < -0.75)
    float tailFactor = smoothstep(-0.65, -2.55, pos.z);
    pos.y += sin(uTime * 1.55 + uPhase + pos.z * 1.65) * 0.24 * tailFactor;
    pos.x += cos(uTime * 1.05 + uPhase + pos.z * 1.25) * 0.16 * tailFactor;

    vLocalPos = pos;
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vViewPos = -mvPos.xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const MANTA_FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;
  uniform float uTime;
  uniform vec3 uColorBody;
  uniform vec3 uColorGlow;
  uniform float uOpacity;
  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vViewPos);
    float fres = pow(1.0 - abs(dot(n, v)), 1.85);

    // Subtle bioluminescent wing markings & spine pulse
    float spine = exp(-abs(vLocalPos.x) * 3.8) * smoothstep(-2.4, 0.85, vLocalPos.z);
    float wingEdge = smoothstep(1.15, 2.55, abs(vLocalPos.x));
    float spotWave = pow(max(0.0, sin(vLocalPos.x * 5.8) * cos(vLocalPos.z * 5.2 + uTime * 0.35)), 4.0)
      * smoothstep(0.25, 1.45, abs(vLocalPos.x)) * smoothstep(-1.1, 0.5, vLocalPos.z);
    float pulse = 0.78 + 0.22 * sin(uTime * 0.85 - abs(vLocalPos.x) * 1.1);

    vec3 col = mix(uColorBody, uColorGlow, clamp(fres * 0.65 + wingEdge * 0.4 + spine * 0.45, 0.0, 1.0));
    col += uColorGlow * (spotWave * 0.85 + spine * 0.38) * pulse;
    float alpha = clamp((0.22 + 0.56 * fres + 0.24 * wingEdge + 0.22 * spine + spotWave * 0.3) * uOpacity, 0.0, 0.84);
    gl_FragColor = vec4(col, alpha);
  }
`;

// Layer 3 World 20: Twilight Ink-Wash Soaring Raptors (sculpted thermal wingbeat, wingtip aero-flex & sunlit translucent rims)
const RAPTOR_VERTEX_SHADER = `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;
  uniform float uTime;
  uniform float uPhase;
  uniform float uBeat;
  uniform float uBeatVel;
  uniform float uBank;
  void main() {
    vUv = uv;
    vec3 pos = position;
    float ax = abs(pos.x);
    // Smooth shoulder hinge to flexible outer primary wingtips
    float wingT = smoothstep(0.24, 2.55, ax);
    float outerT = smoothstep(1.35, 2.55, ax);

    // Occasional deep majestic wingbeat with natural outer-feather trailing lag (near-zero during serene thermal glide)
    float innerStroke = uBeat * 0.58 * pow(wingT, 1.35);
    float tipLag = -uBeatVel * 0.24 * pow(outerT, 1.55);
    // Subtle thermal updraft micro-flutter right on the splayed primary wingtip "fingers"
    float tipFlutter = sin(uTime * 2.1 + uPhase + ax * 2.4 + pos.y * 1.8) * 0.036 * outerT;
    // Slight wingtip inward curl during downstroke so silhouette stays organically aerodynamic
    pos.z += innerStroke + tipLag + tipFlutter;
    pos.x -= sign(pos.x) * abs(uBeat) * 0.14 * outerT;

    // Gentle fanned-tail rudder tilt steering subtly into thermal banks
    float tailT = smoothstep(-0.28, -1.25, pos.y);
    pos.z += uBank * pos.x * 0.22 * tailT;
    pos.z += sin(uTime * 0.95 + uPhase) * 0.032 * tailT;

    vLocalPos = pos;
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vViewPos = -mvPos.xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const RAPTOR_FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;
  uniform sampler2D uTex;
  uniform vec3 uColorCore;
  uniform vec3 uColorMid;
  uniform vec3 uColorRim;
  uniform float uOpacity;
  void main() {
    vec4 tex = texture2D(uTex, vUv);
    if (tex.a < 0.03) discard;

    vec3 n = normalize(vNormal);
    vec3 v = normalize(vViewPos);
    float fres = pow(1.0 - abs(dot(n, v)), 1.9);

    // R = dense ink-wash plumage core, G = fine feather barb/barring texture, B = sunlit translucent rim & wingtip fingers
    float inkDensity = tex.r;
    float featherGrain = tex.g;
    float sunlitRim = tex.b;

    // Twilight ink-wash shading: deep smoky umber/slate body bleeding into warm sunlit translucent feathers
    vec3 col = mix(uColorMid, uColorCore, smoothstep(0.18, 0.88, inkDensity));
    // Subtle feather shaft & underwing barring detail
    col *= (0.86 + 0.24 * featherGrain);
    // Warm twilight backlight transmitting right through splayed primary tips, trailing edges & fanned tail
    float rimAmt = clamp(sunlitRim * 0.88 + fres * 0.42 * (1.0 - inkDensity * 0.45), 0.0, 1.0);
    col = mix(col, uColorRim, rimAmt * 0.82);
    col += uColorRim * (sunlitRim * sunlitRim * 0.26 + fres * 0.14);

    // Translucent ink-wash density: denser smoky torso (~0.84) thinning softly to glowing translucent tips (~0.56)
    float featherAlpha = mix(0.56, 0.86, inkDensity);
    float alpha = clamp(tex.a * featherAlpha * uOpacity, 0.0, 0.90);
    gl_FragColor = vec4(col, alpha);
  }
`;

// Living Star-Map Constellation Line Shader (continuous shimmering gossamer starlight edges that never blink out)
const CONSTELLATION_LINE_VERTEX_SHADER = `
  attribute float aProgress;
  attribute float aSeed;
  varying float vProgress;
  varying float vSeed;
  void main() {
    vProgress = aProgress;
    vSeed = aSeed;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const CONSTELLATION_LINE_FRAGMENT_SHADER = `
  precision highp float;
  varying float vProgress;
  varying float vSeed;
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;
  void main() {
    float wave = 0.68 + 0.32 * sin(vProgress * 6.28318 - uTime * 0.52 + vSeed * 19.0);
    float breathe = 0.64 + 0.28 * sin(uTime * 0.24 + vSeed * 11.3);
    vec3 col = mix(uColorA, uColorB, vProgress * 0.55 + 0.22 * wave);
    float alpha = clamp(wave * breathe * uOpacity, 0.0, 0.56);
    gl_FragColor = vec4(col, alpha);
  }
`;

// Real-Sky Constellation Star Shader (per-star apparent magnitude, true spectral tints & crisp 4-point diffraction flares)
const CONSTELLATION_STAR_VERTEX_SHADER = `
  attribute float aSize;
  attribute vec3 aColor;
  attribute float aPhase;
  attribute float aFlare;
  uniform float uTime;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vFlare;
  varying float vTwinkle;
  void main() {
    vColor = aColor;
    vFlare = aFlare;
    float tw = 0.88 + 0.12 * sin(uTime * 1.45 + aPhase) * cos(uTime * 0.72 + aPhase * 1.7);
    vTwinkle = tw;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = clamp(aSize * tw * uPixelRatio * (340.0 / max(-mvPosition.z, 1.0)), 7.0, 96.0);
  }
`;

const CONSTELLATION_STAR_FRAGMENT_SHADER = `
  precision highp float;
  varying vec3 vColor;
  varying float vFlare;
  varying float vTwinkle;
  uniform float uOpacity;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    float edgeMask = smoothstep(0.5, 0.32, d);
    if (edgeMask <= 0.001) discard;

    // Luminous pinpoint core + soft atmospheric bloom halo
    float core = exp(-d * d * 155.0);
    float halo = exp(-d * d * 22.0) * 0.78;
    // Delicate 4-point celestial diffraction rays on brighter 1st-magnitude anchor stars
    float spikeH = exp(-abs(uv.y) * 34.0) * exp(-abs(uv.x) * 6.4);
    float spikeV = exp(-abs(uv.x) * 34.0) * exp(-abs(uv.y) * 6.4);
    float flare = (spikeH + spikeV) * vFlare * 0.62;

    float intensity = (core * 1.15 + halo + flare) * edgeMask;
    vec3 col = mix(vColor, vec3(1.0, 0.99, 0.97), clamp(core * 0.88 + flare * 0.35, 0.0, 1.0));
    float alpha = clamp(intensity * vTwinkle * uOpacity, 0.0, 1.0);
    gl_FragColor = vec4(col, alpha);
  }
`;

// Layer 2 Atmosphere: Soft Drifting Mist & Cloud Wisps Shader
const MIST_WISP_VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const MIST_WISP_FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uSeed;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }
  void main() {
    vec2 c = (vUv - 0.5) * 2.0;
    float r = length(c * vec2(0.95, 1.25));
    float radial = smoothstep(1.0, 0.12, r);
    vec2 q = vUv * vec2(3.2, 2.2) + vec2(uTime * 0.045 + uSeed * 7.3, uSeed * 3.1);
    float n1 = vnoise(q);
    float n2 = vnoise(q * 2.1 - vec2(uTime * 0.03, n1 * 0.8));
    float wisp = smoothstep(0.24, 0.86, n1 * 0.62 + n2 * 0.48) * radial * radial;
    vec3 col = mix(uColorA, uColorB, vUv.y * 0.65 + n2 * 0.35);
    float alpha = clamp(wisp * uOpacity, 0.0, 0.52);
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

// Layer 2 Atmosphere: Instanced Faint Mathematical Glyph Stardust Shader
const GLYPH_DUST_VERTEX_SHADER = `
  attribute vec2 aCellOffset;
  attribute float aSeed;
  varying vec2 vAtlasUv;
  varying float vSeed;
  void main() {
    vAtlasUv = uv * vec2(0.25, 0.5) + aCellOffset;
    vSeed = aSeed;
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  }
`;

const GLYPH_DUST_FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 vAtlasUv;
  varying float vSeed;
  uniform sampler2D uAtlas;
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;
  void main() {
    vec4 tex = texture2D(uAtlas, vAtlasUv);
    float twinkle = 0.52 + 0.48 * sin(uTime * 0.55 + vSeed * 29.0);
    vec3 col = mix(uColorA, uColorB, fract(vSeed * 7.13));
    float alpha = tex.a * twinkle * uOpacity;
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(col * tex.rgb, alpha);
  }
`;

// Layer 3 Subject: Instanced Shimmering Glass Fish Shader (silky sinusoidal swimming undulation)
const GLASS_FISH_VERTEX_SHADER = `
  attribute float aSeed;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;
  varying float vSeed;
  uniform float uTime;
  void main() {
    vSeed = aSeed;
    vec3 pos = position;
    // Nose at +z, tail at -z: amplitude increases cleanly toward tail fin
    float tailFactor = smoothstep(0.35, -0.95, pos.z);
    float swish = sin(uTime * 3.4 + aSeed * 19.0 + pos.z * 3.8) * 0.19 * tailFactor;
    pos.x += swish;
    vLocalPos = pos;

    mat4 mvMat = modelViewMatrix * instanceMatrix;
    vec4 mvPos = mvMat * vec4(pos, 1.0);
    vViewPos = -mvPos.xyz;
    vNormal = normalize(mat3(mvMat) * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const GLASS_FISH_FRAGMENT_SHADER = `
  precision highp float;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;
  varying float vSeed;
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;
  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vViewPos);
    float fres = pow(1.0 - abs(dot(n, v)), 1.9);
    float irid = 0.5 + 0.5 * sin(vLocalPos.z * 5.0 + vSeed * 14.0 - uTime * 0.9);
    float dorsalGlow = smoothstep(-0.1, 0.25, vLocalPos.y) * 0.35;
    vec3 col = mix(uColorA, uColorB, fres * 0.65 + irid * 0.35) * (0.72 + 0.65 * fres)
      + vec3(0.88, 0.96, 1.0) * (fres * fres * 0.6 + dorsalGlow);
    float alpha = clamp((0.20 + 0.62 * fres + dorsalGlow * 0.4) * uOpacity, 0.0, 0.84);
    gl_FragColor = vec4(col, alpha);
  }
`;

// Layer 2: Top-Down Pond Water Droplets & Ripples Shader (serene concentric pond rings + glistening drop splashes)
const POND_RIPPLE_VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const POND_RIPPLE_FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  void main() {
    if (uOpacity < 0.005) discard;
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 p = (vUv - 0.5) * 2.0 * aspect;

    // Sum wave height, 2D analytical surface slope (for specular pond sheen), and splash sparkles across 6 calm async drops
    float heightSum = 0.0;
    vec2 gradSum = vec2(0.0);
    float ringGlowSum = 0.0;
    float splashSum = 0.0;

    for (int i = 0; i < 6; i++) {
      float fi = float(i);
      // Prime-offset serene pond drop periods (7.6s..11.4s) with a quiet breathing pause after each ripple fades
      float period = 7.6 + mod(fi * 1.53, 3.8);
      float phase = fi * 2.71 + 0.9;
      float cycleTime = uTime + phase;
      float epoch = floor(cycleTime / period);
      float cycleFrac = fract(cycleTime / period);
      if (cycleFrac >= 0.80) continue;
      float age = cycleFrac / 0.80;

      // Stratified non-clumping 3x2 pond zones + fresh per-epoch random offset
      float colIdx = mod(fi, 3.0);
      float rowIdx = floor(fi / 3.0);
      float hX = hash12(vec2(epoch + fi * 13.7, fi * 3.1 + 1.9));
      float hY = hash12(vec2(fi * 7.3 + 4.2, epoch + fi * 19.1));
      float baseX = ((colIdx + 0.18 + hX * 0.64) / 3.0 - 0.5) * 2.0 * aspect.x * 0.88;
      float baseY = ((rowIdx + 0.16 + hY * 0.68) / 2.0 - 0.5) * 2.0 * 0.86;
      vec2 dropPos = vec2(baseX, baseY);

      vec2 dVec = p - dropPos;
      float dist = length(dVec);
      vec2 dir = dist > 0.0005 ? (dVec / dist) : vec2(0.0, 1.0);

      // Smooth expanding concentric pond wave packet (3–4 soft fading rings radiating calmly outward)
      float maxRadius = 0.68 + 0.28 * hash12(vec2(epoch + 9.1, fi * 5.7));
      float waveFront = pow(age, 0.86) * maxRadius;
      float bandWidth = 0.11 + age * 0.14;
      float behindFront = dist - waveFront;
      float packetEnv = exp(-(behindFront * behindFront) / (bandWidth * bandWidth))
                      * smoothstep(0.0, 0.035, age)
                      * pow(1.0 - age, 1.45)
                      * smoothstep(0.004, 0.045, dist);

      float waveFreq = 34.0 - age * 8.0;
      float phaseArg = behindFront * waveFreq;
      float waveVal = cos(phaseArg) * packetEnv;
      float waveSlope = -sin(phaseArg) * packetEnv;

      heightSum += waveVal;
      gradSum += dir * waveSlope;
      ringGlowSum += smoothstep(0.18, 0.95, waveVal) * packetEnv;

      // Mixed variety: half of drops (even indices) also show a delicate glistening top-down splash bead & micro-crown
      if (mod(fi, 2.0) < 0.5) {
        float splashEnv = smoothstep(0.0, 0.025, age) * (1.0 - smoothstep(0.06, 0.24, age));
        if (splashEnv > 0.001) {
          // Central rebounding liquid droplet bead
          float centerBead = exp(-(dist * dist) / (0.00045 + age * 0.0014)) * splashEnv;
          // 6 tiny glistening micro-droplet crown pearls radiating gently from impact point
          float ang = atan(dVec.y, dVec.x) + hX * 6.28318;
          float crownR = 0.020 + age * 0.34;
          float crownRing = exp(-pow((dist - crownR) / 0.011, 2.0));
          float crownBeads = pow(max(0.0, cos(ang * 3.0)), 6.0) * crownRing * splashEnv * 0.85;
          splashSum += centerBead * 1.15 + crownBeads;
        }
      }
    }

    // Subtle oblique skylight reflection off curved pond water ripples (true translucent water-surface feel)
    vec3 normal = normalize(vec3(-gradSum.x * 1.65, -gradSum.y * 1.65, 1.0));
    vec3 lightDirA = normalize(vec3(-0.45, 0.62, 0.72));
    vec3 lightDirB = normalize(vec3(0.55, -0.38, 0.74));

    float specA = pow(max(dot(normal, lightDirA), 0.0), 14.0);
    float specB = pow(max(dot(normal, lightDirB), 0.0), 10.0);
    float slopeMag = clamp(length(gradSum), 0.0, 1.4);

    // Subtle dark trough shadow + shimmering palette-tinted crest highlights + crisp splash pearls
    vec3 waterTint = mix(uColorA, vec3(0.76, 0.92, 1.0), 0.42);
    vec3 highlightTint = mix(vec3(0.95, 0.98, 1.0), uColorB, 0.30);

    float troughShadow = clamp(-heightSum * 0.42, 0.0, 0.24);
    float crestLight = clamp(ringGlowSum * 0.48 + (specA * 0.72 + specB * 0.34) * smoothstep(0.03, 0.42, slopeMag), 0.0, 1.0);

    vec3 col = mix(waterTint * 0.68, highlightTint, clamp(crestLight * 0.85 + splashSum * 0.65, 0.0, 1.0));
    col += vec3(1.0, 0.99, 0.96) * splashSum * 0.55;
    // Slight dark tint in deep troughs for authentic top-down pond refraction depth
    col = mix(col, vec3(0.03, 0.08, 0.14), troughShadow * (1.0 - clamp(crestLight + splashSum, 0.0, 1.0)));

    float alpha = clamp((crestLight * 0.52 + troughShadow * 0.42 + splashSum * 0.72) * uOpacity, 0.0, 0.82);
    gl_FragColor = vec4(col, alpha);
  }
`;

// ============================================================
// DREAMSCAPE ENGINE CLASS
// ============================================================
export class DreamscapeEngine {
  constructor(container, { onTitleChange, lockedDpr = null, tempo = 1.0, obsMode = false, alwaysRender = true, use2dBridge = null, initialBackdrop = null } = {}) {
    this.container = container;
    this.onTitleChange = typeof onTitleChange === 'function' ? onTitleChange : null;
    this.lockedDpr = Number.isFinite(lockedDpr) && lockedDpr > 0
      ? Math.min(Math.max(lockedDpr, 0.5), 2.0)
      : null;
    this.tempo = Number.isFinite(tempo) && tempo > 0
      ? Math.min(Math.max(tempo, 0.2), 2.5)
      : 1.0;

    this.isObs = Boolean(
      obsMode ||
      (typeof window !== 'undefined' && (window.obsstudio || /\bOBS\b/i.test(navigator.userAgent || '')))
    );
    this.alwaysRender = Boolean(alwaysRender || this.isObs);
    this.use2dBridge = use2dBridge === null ? this.isObs : Boolean(use2dBridge);
    this.isSoftwareGl = false;
    this._gpuRenderer = 'unknown';
    this._obs2dCanvas = null;
    this._obs2dCtx = null;
    this._frameCount = 0;
    this._contextLostCount = 0;
    this._lastError = '';
    this.isRunning = false;
    this.isDisposed = false;
    this.frameId = 0;

    // Reusable scratch objects (zero GC in render loop)
    this._dummy = new THREE.Object3D();
    this._tmpColor = new THREE.Color();
    this._whiteColor = new THREE.Color(0xffffff);
    this._warmEmberA = new THREE.Color('#ff9f43');
    this._warmEmberB = new THREE.Color('#ff4d4d');
    this._iceTint = new THREE.Color('#e0f2fe');
    this._lanternWarm = new THREE.Color('#ffbe6b');
    this._eclipseGold = new THREE.Color('#fde68a');
    this._heartRose = new THREE.Color('#fb7185');
    this._mantaGlow = new THREE.Color('#38bdf8');
    this._pollenGold = new THREE.Color('#fef08a');
    this._stoneGlow = new THREE.Color('#a8a29e');
    this._ownedTextures = [];
    this._curPalA = new THREE.Vector3();
    this._curPalB = new THREE.Vector3();
    this._curPalC = new THREE.Vector3();
    this._curPalD = new THREE.Vector3();
    this._curKey = new THREE.Color();
    this._curRim = new THREE.Color();
    this._curAccent = new THREE.Color();
    this._curFog = new THREE.Color();

    // Silent automatic dynamic resolution & shader quality scaling state (or strict locked DPR for OBS)
    this.maxNativeDpr = Math.min(window.devicePixelRatio || 1, 1.5);
    if (this.lockedDpr !== null) {
      this.availableTiers = [this.lockedDpr];
      this.tierIdx = 0;
    } else {
      this.availableTiers = RENDER_TIERS.filter((r) => r <= this.maxNativeDpr + 0.02);
      if (this.availableTiers.length === 0) this.availableTiers = [0.66, 1.0];
      this.tierIdx = this._pickInitialTierIndex();
    }
    this.currentScale = this.availableTiers[this.tierIdx];
    this.shaderQuality = this._scaleToQuality(this.currentScale);
    this.targetShaderQuality = this.shaderQuality;
    this.perfWarmupSec = 0;
    this.perfWindowSec = 0;
    this.perfWindowFrames = 0;
    this.lowFpsStreak = 0;
    this.highFpsStreak = 0;
    this.upgradeCount = 0;

    // 4-Clock Asynchronous Shuffled Decks (Eno-style polyrhythmic generative loops)
    this.canvasDeck = new ShuffleDeck(SHADER_WORLDS.map((w) => w.id));
    this.atmosDeck = new ShuffleDeck(ATMOS_TYPES);
    this.subjectDeck = new ShuffleDeck(THREE_WORLDS.map((w) => w.id));
    this.paletteDeck = new ShuffleDeck(PALETTES.map((_, idx) => idx));

    // Independent asynchronous clocks — staggered initial offsets so no two layers transition together
    this._lastFrameMs = 0;
    this.elapsed = Math.random() * 140;
    this.stepCounter = 0;
    this.nudgeParity = 0;
    this.nudgeBoost = 0.0;

    // 3 Asynchronous breathing focal pools for Layer 1 backdrops (calm prime-offset periods: 59s, 79s, 107s)
    // Staggered phases guarantee one bloom is always swelling while another ebbs softly (never dark)
    const focalConfigs = [
      { period: 59.0, phase: 0.15, falloff: 0.52, zoneIdx: 0 },
      { period: 79.0, phase: 0.48, falloff: 0.46, zoneIdx: 3 },
      { period: 107.0, phase: 0.81, falloff: 0.58, zoneIdx: 6 },
    ];
    this.bgFocals = focalConfigs.map((cfg) => {
      const z = BG_FOCAL_ZONES[cfg.zoneIdx];
      const sx = z.xMin + Math.random() * (z.xMax - z.xMin);
      const sy = z.yMin + Math.random() * (z.yMax - z.yMin);
      return {
        period: cfg.period,
        elapsed: cfg.period * cfg.phase,
        falloff: cfg.falloff,
        zoneIdx: cfg.zoneIdx,
        fromX: sx,
        fromY: sy,
        toX: sx,
        toY: sy,
        x: sx,
        y: sy,
        breath: 0.5,
        driftPhase: Math.random() * Math.PI * 2,
      };
    });
    this._subjAnchorA = new THREE.Vector2(-3.6, 1.8);
    this._subjAnchorB = new THREE.Vector2(3.6, -1.8);
    this._subjAnchorFallback = new THREE.Vector2(0.0, 0.0);

    let firstShaderId = null;
    if (initialBackdrop !== null && initialBackdrop !== undefined && String(initialBackdrop).trim() !== '') {
      const raw = String(initialBackdrop).trim().toLowerCase();
      const byNum = Number(raw);
      const matched = Number.isInteger(byNum) && byNum >= 0 && byNum < SHADER_WORLDS.length
        ? SHADER_WORLDS[byNum]
        : SHADER_WORLDS.find(
          (w) => w.key.toLowerCase() === raw || w.noun.toLowerCase() === raw || w.key.toLowerCase().includes(raw)
        );
      if (matched) firstShaderId = matched.id;
    }

    const initCanvasA = this._makeCanvasState(
      firstShaderId !== null ? firstShaderId : this.canvasDeck.next()
    );
    const initCanvasB = this._makeCanvasState(
      this.canvasDeck.next((id) => id === initCanvasA.shader)
    );
    const canvasDur = rollClockDuration(LAYER_CLOCK_SPEC.canvas);
    this.canvasClock = {
      current: initCanvasA,
      next: initCanvasB,
      elapsed: firstShaderId !== null ? 0.0 : canvasDur * (0.08 + Math.random() * 0.28),
      duration: canvasDur,
      fadeSec: LAYER_CLOCK_SPEC.canvas.fadeSec,
      blend: 0.0,
    };

    const initAtmosA = this.atmosDeck.next();
    const initAtmosB = this.atmosDeck.next((a) => a === initAtmosA);
    const atmosDur = rollClockDuration(LAYER_CLOCK_SPEC.atmos);
    this.atmosClock = {
      current: initAtmosA,
      next: initAtmosB,
      elapsed: atmosDur * (0.25 + Math.random() * 0.35),
      duration: atmosDur,
      fadeSec: LAYER_CLOCK_SPEC.atmos.fadeSec,
      blend: 0.0,
    };

    const initSubjectA = this._makeSubjectState(this.subjectDeck.next());
    const initSubjectB = this._makeSubjectState(this.subjectDeck.next((id) => id === initSubjectA.world3d), initSubjectA.endZoneIdx);
    const subjectDur = rollClockDuration(LAYER_CLOCK_SPEC.subject);
    this.subjectClock = {
      current: initSubjectA,
      next: initSubjectB,
      elapsed: subjectDur * (0.45 + Math.random() * 0.30),
      duration: subjectDur,
      fadeSec: LAYER_CLOCK_SPEC.subject.fadeSec,
      blend: 0.0,
    };

    const initPalA = this.paletteDeck.next();
    const initPalB = this.paletteDeck.next((idx) => PALETTES[idx].family === PALETTES[initPalA].family);
    const palDur = rollClockDuration(LAYER_CLOCK_SPEC.palette);
    this.paletteClock = {
      current: initPalA,
      next: initPalB,
      elapsed: palDur * (0.12 + Math.random() * 0.40),
      duration: palDur,
      fadeSec: LAYER_CLOCK_SPEC.palette.fadeSec,
      blend: 0.0,
    };

    this.modeNameIdx = Math.floor(Math.random() * MODE_NAMES.length);
    this.lastTitleKey = '';

    // Layer 3 Subject weights (0..20) & Layer 2 Atmosphere weights (0..10)
    this.worldWeights = new Array(THREE_WORLDS.length).fill(0);
    this.worldWeights[this.subjectClock.current.world3d] = 1.0;
    this.atmosWeights = {
      stars: 0,
      underwater: 0,
      forest: 0,
      snow: 0,
      rain: 0,
      embers: 0,
      comets: 0,
      mist: 0,
      pollen: 0,
      glyphDust: 0,
      goldLeaf: 0,
      pondRipples: 0,
      globeGrid: 0,
    };
    this.atmosWeights[this.atmosClock.current] = 1.0;
    this.warpClock = Math.random() * 110;

    this._initRenderer();
    this._initScene();
    this._initBackdrop();

    // Layer 2: 13 Modular Atmospheric Middle Layers
    this._initWarpStarfield();
    this._initUnderwaterFX();
    this._initForestFX();
    this._initSnowFX();
    this._initRainFX();
    this._initEmberFX();
    this._initCometFX();
    this._initMistFX();
    this._initPollenFX();
    this._initGlyphDustFX();
    this._initGoldLeafFX();
    this._initPondRipples();
    this._initGlobeGridFX();

    // Layer 3: 22 Active 3D Top Subjects (+ world 5 Open Vista = 23 cards)
    this._initSacredTunnel();
    this._initExoplanet();
    this._initBioluminescence();
    this._initSupernovaVortex();
    this._initCelestialOrrery();
    this._initMushroomGrove();
    this._initWillowVeil();
    this._initIcicleSanctuary();
    this._initSpiralGalaxy();
    this._initLuminousHearts();
    this._initConstellations();
    this._initSolarEclipse();
    this._initMantaRay();
    this._initMusicalNotes();
    this._initGlassFish();
    this._initDandelionClock();
    this._initSeashells();
    this._initWoodlandAutumn();
    this._initPlayingCards();
    this._initSoaringRaptors();
    this._initSkyLanterns();
    this._initWireframeEarth();

    this._onResize = this._handleResize.bind(this);
    window.addEventListener('resize', this._onResize);
    if (typeof ResizeObserver === 'function' && this.container) {
      this._resizeObserver = new ResizeObserver(() => this._handleResize());
      this._resizeObserver.observe(this.container);
    }

    // Avoid synchronous all-23-world shader compile spikes in OBS CEF off-screen rendering
    if (!this.isSoftwareGl && !this.isObs) {
      this.renderer.compile(this.scene, this.camera);
    }

    this._emitTitle(true);
  }

  _pickInitialTierIndex() {
    if (this.isSoftwareGl) {
      const idx = this.availableTiers.findIndex((r) => r >= 0.65);
      return idx >= 0 ? idx : 0;
    }
    const cores = navigator.hardwareConcurrency || 4;
    const largeScreen = Math.max(window.innerWidth, window.innerHeight) >= 1800;
    const targetStart = (cores <= 4 || largeScreen) ? 0.80 : Math.min(this.maxNativeDpr, 1.25);
    let bestIdx = 0;
    let bestDiff = Infinity;
    for (let i = 0; i < this.availableTiers.length; i++) {
      const diff = Math.abs(this.availableTiers[i] - targetStart);
      if (diff < bestDiff) {
        bestDiff = diff;
        bestIdx = i;
      }
    }
    return bestIdx;
  }

  _scaleToQuality(scale) {
    if (scale <= 0.48) return 0.22;
    if (scale <= 0.58) return 0.42;
    if (scale <= 0.70) return 0.68;
    return 1.0;
  }

  _applyRenderTier(newIdx) {
    const clamped = Math.max(0, Math.min(this.availableTiers.length - 1, newIdx));
    if (clamped === this.tierIdx) return;
    this.tierIdx = clamped;
    this.currentScale = this.availableTiers[this.tierIdx];
    this.targetShaderQuality = this._scaleToQuality(this.currentScale);
    if (this.renderer && !this.isDisposed) {
      const { w, h } = this._getViewportSize();
      this.renderer.setPixelRatio(this.currentScale);
      this.renderer.setSize(w, h, false);
    }
  }

  _monitorPerformance(rawDt) {
    if (this.isSoftwareGl || this.lockedDpr !== null || (document.hidden && !this.alwaysRender)) return;
    if (rawDt <= 0) return;

    // Clamp severe single-frame stalls so slow GPU frames still register and step down tier
    const sampledDt = Math.min(rawDt, 0.25);

    if (this.perfWarmupSec < 3.5) {
      this.perfWarmupSec += sampledDt;
      return;
    }

    this.perfWindowSec += sampledDt;
    this.perfWindowFrames += 1;

    if (this.perfWindowSec >= 2.2) {
      const avgFps = this.perfWindowFrames / this.perfWindowSec;
      this.perfWindowSec = 0;
      this.perfWindowFrames = 0;

      if (avgFps < 27.5) {
        this.lowFpsStreak += 1;
        this.highFpsStreak = 0;
        if (this.lowFpsStreak >= 2 && this.tierIdx > 0) {
          this.lowFpsStreak = 0;
          this._applyRenderTier(this.tierIdx - 1);
        }
      } else if (avgFps > 52.0) {
        this.highFpsStreak += 1;
        this.lowFpsStreak = 0;
        if (this.highFpsStreak >= 3 && this.tierIdx < this.availableTiers.length - 1 && this.upgradeCount < 2) {
          this.highFpsStreak = 0;
          this.upgradeCount += 1;
          this._applyRenderTier(this.tierIdx + 1);
        }
      } else {
        this.lowFpsStreak = 0;
        this.highFpsStreak = 0;
      }
    }
  }

  _makeCanvasState(shader) {
    // Keep architectural/horizon, painterly & splatter-vortex backdrops poised while letting fractals/fluid worlds gently swirl
    const twist = (shader === 13 || shader === 15 || shader === 16 || shader === 17 || shader === 21 || shader >= 24)
      ? 0.02 + Math.random() * 0.03
      : (shader === 4 || shader === 5 || shader === 9 || shader === 10 || shader === 11 || shader === 12 || shader === 14 || shader === 18 || shader === 19 || shader === 20 || shader === 23)
        ? 0.04 + Math.random() * 0.06
        : 0.12 + Math.random() * 0.22;
    const kaleido = shader === 1
      ? 0.65 + Math.random() * 0.35
      : (shader >= 23 ? 0.0 : (shader === 2 || shader === 7 ? Math.random() * 0.30 : (Math.random() < 0.12 ? 0.15 : 0.0)));
    return { shader, twist, kaleido };
  }

  _makeSubjectState(world3d, avoidZoneIdx = -1) {
    // Pick an off-center gallery start zone counter-balancing Layer 1's currently brightest breathing bloom
    let domFocal = this.bgFocals ? this.bgFocals[0] : null;
    if (this.bgFocals) {
      for (let i = 1; i < this.bgFocals.length; i++) {
        if (this.bgFocals[i].breath > domFocal.breath) domFocal = this.bgFocals[i];
      }
    }
    const domWorldX = domFocal ? domFocal.x * 4.5 : -2.0;
    const domWorldY = domFocal ? domFocal.y * 3.0 : 0.0;

    // Rank zones by separation from dominant Layer 1 bloom (and avoid repeating the previous zone)
    const candidates = [];
    for (let i = 0; i < SUBJECT_GALLERY_ZONES.length; i++) {
      if (i === avoidZoneIdx) continue;
      const z = SUBJECT_GALLERY_ZONES[i];
      const cx = (z.xMin + z.xMax) * 0.5;
      const cy = (z.yMin + z.yMax) * 0.5;
      const sep = Math.hypot(cx - domWorldX, cy - domWorldY) + Math.random() * 2.4;
      candidates.push({ idx: i, sep });
    }
    candidates.sort((a, b) => b.sep - a.sep);
    // Choose among the top 3 well-separated off-center zones for organic variety
    const startZoneIdx = candidates[Math.floor(Math.random() * Math.min(3, candidates.length))].idx;
    const sz = SUBJECT_GALLERY_ZONES[startZoneIdx];
    const startX = sz.xMin + Math.random() * (sz.xMax - sz.xMin);
    const startY = sz.yMin + Math.random() * (sz.yMax - sz.yMin);

    // Choose a distinct off-center end zone so the subject slowly glides across the wide frame
    let endZoneIdx = (startZoneIdx + 2) % SUBJECT_GALLERY_ZONES.length;
    const endCandidates = [];
    for (let i = 0; i < SUBJECT_GALLERY_ZONES.length; i++) {
      if (i === startZoneIdx) continue;
      const z = SUBJECT_GALLERY_ZONES[i];
      const cx = (z.xMin + z.xMax) * 0.5;
      const cy = (z.yMin + z.yMax) * 0.5;
      if (Math.hypot(cx - startX, cy - startY) >= 3.4) {
        endCandidates.push(i);
      }
    }
    if (endCandidates.length > 0) {
      endZoneIdx = endCandidates[Math.floor(Math.random() * endCandidates.length)];
    }
    const ez = SUBJECT_GALLERY_ZONES[endZoneIdx];
    const endX = ez.xMin + Math.random() * (ez.xMax - ez.xMin);
    const endY = ez.yMin + Math.random() * (ez.yMax - ez.yMin);

    return {
      world3d,
      startZoneIdx,
      endZoneIdx,
      startX,
      startY,
      endX,
      endY,
      arcBow: (Math.random() < 0.5 ? 1 : -1) * (0.45 + Math.random() * 0.55),
    };
  }

  _evalSubjectAnchor(state, progress, stageScaleX, outVec) {
    const p = THREE.MathUtils.clamp(progress, 0, 1);
    // Smooth continuous glide (never static at ends, never mechanical)
    const ease = p * 0.58 + THREE.MathUtils.smootherstep(p, 0, 1) * 0.42;
    const gx = THREE.MathUtils.lerp(state.startX, state.endX, ease);
    const gy = THREE.MathUtils.lerp(state.startY, state.endY, ease);
    // Gentle organic arc perpendicular to the glide vector
    const dx = state.endX - state.startX;
    const dy = state.endY - state.startY;
    const len = Math.hypot(dx, dy) + 0.001;
    const arc = Math.sin(ease * Math.PI) * state.arcBow;
    outVec.set(
      (gx + (-dy / len) * arc) * stageScaleX,
      gy + (dx / len) * arc * 0.55
    );
    return outVec;
  }

  _getWorldAnchor(worldId) {
    if (worldId === this.subjectClock.current.world3d) return this._subjAnchorA;
    if (worldId === this.subjectClock.next.world3d) return this._subjAnchorB;
    return this._subjAnchorFallback;
  }

  _advanceAsyncClock(clockObj, dt, spec, drawNextFn, onCommit) {
    clockObj.elapsed += dt;
    if (clockObj.elapsed >= clockObj.duration) {
      clockObj.elapsed = Math.min(clockObj.elapsed - clockObj.duration, 1.0);
      clockObj.current = clockObj.next;
      clockObj.next = drawNextFn(clockObj.current);
      clockObj.duration = rollClockDuration(spec);
      clockObj.blend = 0.0;
      if (onCommit) onCommit();
      return true;
    }
    const holdSec = Math.max(clockObj.duration - clockObj.fadeSec, 1.0);
    if (clockObj.elapsed <= holdSec) {
      clockObj.blend = 0.0;
    } else {
      const t = (clockObj.elapsed - holdSec) / Math.max(clockObj.fadeSec, 0.001);
      clockObj.blend = THREE.MathUtils.smootherstep(THREE.MathUtils.clamp(t, 0, 1), 0, 1);
    }
    return false;
  }

  _getViewportSize() {
    const w = Math.max(window.innerWidth || this.container?.clientWidth || 1920, 1);
    const h = Math.max(window.innerHeight || this.container?.clientHeight || 1080, 1);
    return { w, h };
  }

  _initRenderer() {
    const useAntialias = !this.isObs && !this.use2dBridge && this.currentScale >= 0.8;
    const primaryOpts = {
      antialias: useAntialias,
      alpha: false,
      preserveDrawingBuffer: true,
      powerPreference: this.isObs ? 'default' : 'high-performance',
    };
    try {
      this.renderer = new THREE.WebGLRenderer(primaryOpts);
    } catch (_err) {
      this.renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: false,
        preserveDrawingBuffer: true,
        powerPreference: 'default',
      });
    }

    // Inspect active GPU renderer directly from Three.js context (avoids sacrificial loseContext probes)
    try {
      const gl = this.renderer.getContext();
      if (gl) {
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        this._gpuRenderer = String(gl.getParameter(param) || 'unknown');
        this.isSoftwareGl = SOFTWARE_GL_PATTERN.test(this._gpuRenderer);
      }
    } catch (_err) {
      this._gpuRenderer = 'unknown';
      this.isSoftwareGl = false;
    }

    if (this.isSoftwareGl && this.lockedDpr === null) {
      this.tierIdx = this._pickInitialTierIndex();
      this.currentScale = this.availableTiers[this.tierIdx];
      this.shaderQuality = this._scaleToQuality(this.currentScale);
      this.targetShaderQuality = this.shaderQuality;
    }

    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.setPixelRatio(this.currentScale);
    const { w, h } = this._getViewportSize();
    this.renderer.setSize(w, h, false);
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    this._onContextLost = (e) => {
      e.preventDefault();
      this._contextLostCount += 1;
      this._wasRunningBeforeContextLoss = this.isRunning;
      this.pause();
    };
    this._onContextRestored = () => {
      this._lastResizeW = 0;
      this._handleResize();
      if (this._wasRunningBeforeContextLoss && !this.isDisposed) {
        this.start();
      }
    };
    this.renderer.domElement.addEventListener('webglcontextlost', this._onContextLost, false);
    this.renderer.domElement.addEventListener('webglcontextrestored', this._onContextRestored, false);

    // In OBS Browser Source (CEF OSR), presenting via a 2D canvas bridge avoids GPU WebGL layer drop-outs
    if (this.use2dBridge) {
      const bridgeCanvas = document.createElement('canvas');
      bridgeCanvas.style.display = 'block';
      bridgeCanvas.style.width = '100%';
      bridgeCanvas.style.height = '100%';
      const bridgeCtx = bridgeCanvas.getContext('2d', { alpha: false });
      if (bridgeCtx) {
        this._obs2dCanvas = bridgeCanvas;
        this._obs2dCtx = bridgeCtx;
        this._obs2dCanvas.width = Math.max(this.renderer.domElement.width, 1);
        this._obs2dCanvas.height = Math.max(this.renderer.domElement.height, 1);
        this.container.appendChild(this._obs2dCanvas);
      } else {
        this.container.appendChild(this.renderer.domElement);
      }
    } else {
      this.container.appendChild(this.renderer.domElement);
    }
  }

  _presentObsFrame() {
    if (!this._obs2dCanvas || !this._obs2dCtx || !this.renderer) return;
    const src = this.renderer.domElement;
    const sw = src.width;
    const sh = src.height;
    if (sw <= 0 || sh <= 0) return;
    if (this._obs2dCanvas.width !== sw || this._obs2dCanvas.height !== sh) {
      this._obs2dCanvas.width = sw;
      this._obs2dCanvas.height = sh;
    }
    this._obs2dCtx.drawImage(src, 0, 0, sw, sh);
  }

  _initScene() {
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x070914, 0.018);

    const { w, h } = this._getViewportSize();
    this.camera = new THREE.PerspectiveCamera(
      52,
      w / Math.max(h, 1),
      0.1,
      150
    );
    this.camera.position.set(0, 0, 12);

    try {
      const pmrem = new THREE.PMREMGenerator(this.renderer);
      this.envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
      this.scene.environment = this.envRT.texture;
      pmrem.dispose();
    } catch (err) {
      this._lastError = `pmrem: ${err?.message || err}`;
      this.envRT = null;
    }

    this.hemiLight = new THREE.HemisphereLight(0x88ccff, 0x1e1b4b, 0.85);
    this.scene.add(this.hemiLight);

    this.keyLight = new THREE.DirectionalLight(0xffd39e, 1.65);
    this.keyLight.position.set(-10, 7, 10);
    this.scene.add(this.keyLight);

    this.rimLight = new THREE.DirectionalLight(0x63b3ff, 1.1);
    this.rimLight.position.set(10, -5, -8);
    this.scene.add(this.rimLight);

    this.glowTex = createSoftGlowTexture();
  }

  _initBackdrop() {
    const geo = new THREE.PlaneGeometry(2, 2);
    this.backdropMat = new THREE.ShaderMaterial({
      vertexShader: BACKDROP_VERTEX_SHADER,
      fragmentShader: BACKDROP_FRAGMENT_SHADER,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uBgTime: { value: 0 },
        uColorTime: { value: 0 },
        uMoonPos: { value: new THREE.Vector2(0.45, 0.44) },
        uResolution: { value: new THREE.Vector2(window.innerWidth, Math.max(window.innerHeight, 1)) },
        uSceneA: { value: this.canvasClock.current.shader },
        uSceneB: { value: this.canvasClock.next.shader },
        uMorph: { value: 0 },
        uTwist: { value: 0.15 },
        uKaleido: { value: 0.0 },
        uQuality: { value: this.shaderQuality },
        uUnderwater: { value: 0.0 },
        uPalA: { value: new THREE.Vector3(0.18, 0.16, 0.28) },
        uPalB: { value: new THREE.Vector3(0.45, 0.36, 0.44) },
        uPalC: { value: new THREE.Vector3(1.0, 0.9, 0.85) },
        uPalD: { value: new THREE.Vector3(0.08, 0.26, 0.56) },
        uFocal0: { value: new THREE.Vector4(-0.85, 0.42, 0.85, 0.52) },
        uFocal1: { value: new THREE.Vector4(0.32, -0.45, 0.45, 0.46) },
        uFocal2: { value: new THREE.Vector4(0.95, 0.25, 0.62, 0.58) },
      },
    });
    this.backdropMesh = new THREE.Mesh(geo, this.backdropMat);
    this.backdropMesh.frustumCulled = false;
    this.backdropMesh.renderOrder = -100;
    this.scene.add(this.backdropMesh);
  }

  // ============================================================
  // LAYER 3: 6 MODULAR ATMOSPHERIC FX LAYERS
  // ============================================================

  // 3A: Slow Time-Warp 3D Starfield
  _initWarpStarfield() {
    this.starGroup = new THREE.Group();
    const count = 380;
    this.starCount = count;
    this.starData = [];

    const headPositions = new Float32Array(count * 3);
    const headColors = new Float32Array(count * 3);
    const streakPositions = new Float32Array(count * 2 * 3);
    const streakColors = new Float32Array(count * 2 * 3);

    const starTints = [
      new THREE.Color('#fff9eb'),
      new THREE.Color('#dbeafe'),
      new THREE.Color('#fde68a'),
      new THREE.Color('#e0e7ff'),
      new THREE.Color('#fbcfe8'),
    ];

    for (let i = 0; i < count; i++) {
      let x = (Math.random() - 0.5) * 62;
      let y = (Math.random() - 0.5) * 40;
      if (Math.hypot(x, y) < 2.2) x += (x >= 0 ? 2.5 : -2.5);
      const z = -Math.random() * 76 + 10;
      const speed = 0.65 + Math.random() * 0.95;
      const tint = starTints[i % starTints.length];

      this.starData.push({ x, y, z, speed });

      headPositions[i * 3] = x;
      headPositions[i * 3 + 1] = y;
      headPositions[i * 3 + 2] = z;

      headColors[i * 3] = tint.r;
      headColors[i * 3 + 1] = tint.g;
      headColors[i * 3 + 2] = tint.b;

      const s6 = i * 6;
      streakPositions[s6] = x;
      streakPositions[s6 + 1] = y;
      streakPositions[s6 + 2] = z;
      streakPositions[s6 + 3] = x;
      streakPositions[s6 + 4] = y;
      streakPositions[s6 + 5] = z - 0.5;

      streakColors[s6] = tint.r;
      streakColors[s6 + 1] = tint.g;
      streakColors[s6 + 2] = tint.b;
      streakColors[s6 + 3] = tint.r * 0.08;
      streakColors[s6 + 4] = tint.g * 0.12;
      streakColors[s6 + 5] = tint.b * 0.20;
    }

    this.starHeadPosAttr = new THREE.BufferAttribute(headPositions, 3);
    const headGeo = new THREE.BufferGeometry();
    headGeo.setAttribute('position', this.starHeadPosAttr);
    headGeo.setAttribute('color', new THREE.BufferAttribute(headColors, 3));

    this.starMat = new THREE.PointsMaterial({
      map: this.glowTex,
      size: 0.36,
      vertexColors: true,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.starField = new THREE.Points(headGeo, this.starMat);
    this.starField.frustumCulled = false;

    this.starStreakPosAttr = new THREE.BufferAttribute(streakPositions, 3);
    const streakGeo = new THREE.BufferGeometry();
    streakGeo.setAttribute('position', this.starStreakPosAttr);
    streakGeo.setAttribute('color', new THREE.BufferAttribute(streakColors, 3));

    this.starStreakMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.starStreaks = new THREE.LineSegments(streakGeo, this.starStreakMat);
    this.starStreaks.frustumCulled = false;

    this.starGroup.add(this.starField, this.starStreaks);
    this.scene.add(this.starGroup);
  }

  // 3B: Underwater Glass Bubbles & Swaying Abyssal Ribbons
  _initUnderwaterFX() {
    this.underwaterGroup = new THREE.Group();

    const bubbleCount = 145;
    const bubbleGeo = new THREE.SphereGeometry(0.28, 14, 10);
    this.bubbleMat = new THREE.ShaderMaterial({
      vertexShader: BUBBLE_VERTEX_SHADER,
      fragmentShader: BUBBLE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uColorA: { value: new THREE.Color('#67e8f9') },
        uColorB: { value: new THREE.Color('#c4b5fd') },
        uOpacity: { value: 0.0 },
      },
    });
    this.bubbleMesh = new THREE.InstancedMesh(bubbleGeo, this.bubbleMat, bubbleCount);
    this.bubbleMesh.frustumCulled = false;

    this.bubbleVents = [];
    for (let v = 0; v < 8; v++) {
      this.bubbleVents.push({
        baseX: -12 + v * 3.2 + (Math.random() - 0.5) * 1.4,
        z: -3 - Math.random() * 14,
        phase: Math.random() * Math.PI * 2,
      });
    }

    this.bubbleData = [];
    for (let i = 0; i < bubbleCount; i++) {
      const ventIdx = i % this.bubbleVents.length;
      const tier = Math.random();
      const radiusScale = tier < 0.58
        ? 0.18 + Math.random() * 0.24
        : (tier < 0.88 ? 0.45 + Math.random() * 0.42 : 0.95 + Math.random() * 0.72);

      this.bubbleData.push({
        ventIdx,
        offsetX: (Math.random() - 0.5) * 3.4,
        y: -11 + Math.random() * 22,
        offsetZ: (Math.random() - 0.5) * 3.0,
        scale: radiusScale,
        riseSpeed: (0.42 + Math.random() * 0.58) * (0.7 + 0.5 / Math.max(radiusScale, 0.35)),
        wobbleFreq: 0.7 + Math.random() * 1.1,
        wobbleAmp: 0.28 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        isHero: tier >= 0.88,
      });
    }
    this.underwaterGroup.add(this.bubbleMesh);

    this.abyssRibbons = [];
    const ribbonGeo = new THREE.PlaneGeometry(1.4, 15.5, 4, 20);
    for (let i = 0; i < 6; i++) {
      const mat = new THREE.ShaderMaterial({
        vertexShader: FLOW_RIBBON_VERTEX_SHADER,
        fragmentShader: FLOW_RIBBON_FRAGMENT_SHADER,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uPhase: { value: i * 1.37 },
          uSwayAmp: { value: 0.65 },
          uSpeed: { value: 0.17 },
          uAnchorTop: { value: 0.0 },
          uVeinsFreq: { value: 16.0 },
          uColorA: { value: new THREE.Color('#2dd4bf') },
          uColorB: { value: new THREE.Color('#38bdf8') },
          uOpacity: { value: 0.0 },
        },
      });
      const ribbon = new THREE.Mesh(ribbonGeo, mat);
      ribbon.position.set(
        -10.5 + i * 3.6 + (Math.random() - 0.5) * 1.4,
        -1.5 + (i % 2) * 1.4,
        -11.5 - (i % 3) * 3.5
      );
      ribbon.rotation.y = (Math.random() - 0.5) * 0.7;
      this.underwaterGroup.add(ribbon);
      this.abyssRibbons.push({ mesh: ribbon, mat });
    }

    this.underwaterGroup.visible = false;
    this.scene.add(this.underwaterGroup);
  }

  // 3C: Living Forest FX (Luminous Spores, Pulsing Fireflies & Floating Translucent Leaves/Petals)
  _initForestFX() {
    this.forestGroup = new THREE.Group();

    // 1. 120 Spores & Pulsing Fireflies
    const sporeCount = 120;
    const sporeGeo = new THREE.OctahedronGeometry(0.10, 0);
    this.sporeMat = new THREE.MeshBasicMaterial({
      color: 0xfde68a,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.sporeMesh = new THREE.InstancedMesh(sporeGeo, this.sporeMat, sporeCount);
    this.sporeMesh.frustumCulled = false;
    this.sporeData = [];

    for (let i = 0; i < sporeCount; i++) {
      const isFirefly = i < 38;
      this.sporeData.push({
        x: (Math.random() - 0.5) * 28 - 1.0,
        y: (Math.random() - 0.5) * 18,
        z: -Math.random() * 19 + 3,
        scale: isFirefly ? (0.85 + Math.random() * 0.85) : (0.32 + Math.random() * 0.45),
        riseSpeed: isFirefly ? (0.06 + Math.random() * 0.14) : (0.14 + Math.random() * 0.28),
        driftX: (Math.random() - 0.5) * 0.25,
        phase: Math.random() * Math.PI * 2,
        blinkRate: isFirefly ? (0.85 + Math.random() * 1.25) : (0.35 + Math.random() * 0.45),
        isFirefly,
      });
      this._tmpColor.setHSL(isFirefly ? (0.12 + Math.random() * 0.08) : (0.38 + Math.random() * 0.22), 0.9, 0.72);
      this.sporeMesh.setColorAt(i, this._tmpColor);
    }
    this.sporeMesh.instanceColor.needsUpdate = true;
    this.forestGroup.add(this.sporeMesh);

    // 2. 48 Floating Translucent Willow Leaves & Blossom Petals tumbling gently in 3D breeze
    const leafCount = 48;
    const leafGeo = createCurvedLeafGeometry();
    this.leafMat = new THREE.ShaderMaterial({
      vertexShader: LEAF_VERTEX_SHADER,
      fragmentShader: LEAF_FRAGMENT_SHADER,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uColorA: { value: new THREE.Color('#86efac') },
        uColorB: { value: new THREE.Color('#fbcfe8') },
        uOpacity: { value: 0.0 },
      },
    });
    this.leafMesh = new THREE.InstancedMesh(leafGeo, this.leafMat, leafCount);
    this.leafMesh.frustumCulled = false;
    this.leafData = [];

    for (let i = 0; i < leafCount; i++) {
      const isPetal = i % 3 === 0;
      this.leafData.push({
        x: (Math.random() - 0.5) * 30,
        y: (Math.random() - 0.5) * 20,
        z: -Math.random() * 16 + 2.5,
        scaleX: isPetal ? (0.85 + Math.random() * 0.55) : (0.55 + Math.random() * 0.4),
        scaleY: isPetal ? (0.65 + Math.random() * 0.4) : (0.95 + Math.random() * 0.65),
        fallSpeed: 0.28 + Math.random() * 0.36,
        glideX: 0.35 + Math.random() * 0.48,
        tumbleSpeedX: (Math.random() - 0.5) * 0.95,
        tumbleSpeedY: (Math.random() - 0.5) * 1.15,
        tumbleSpeedZ: (Math.random() - 0.5) * 0.75,
        phase: Math.random() * Math.PI * 2,
      });
    }
    this.forestGroup.add(this.leafMesh);

    this.forestGroup.visible = false;
    this.scene.add(this.forestGroup);
  }

  // 3D: Drifting Snowfall & Frost Motes
  _initSnowFX() {
    this.snowGroup = new THREE.Group();
    const count = 170;
    const flakeGeo = new THREE.OctahedronGeometry(0.11, 0);
    this.snowMat = new THREE.MeshBasicMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.snowMesh = new THREE.InstancedMesh(flakeGeo, this.snowMat, count);
    this.snowMesh.frustumCulled = false;
    this.snowData = [];

    for (let i = 0; i < count; i++) {
      this.snowData.push({
        x: (Math.random() - 0.5) * 30,
        y: (Math.random() - 0.5) * 22,
        z: -Math.random() * 20 + 3.5,
        scale: 0.35 + Math.random() * 1.05,
        fallSpeed: 0.48 + Math.random() * 0.65,
        swayFreq: 0.4 + Math.random() * 0.65,
        swayAmp: 0.6 + Math.random() * 1.1,
        phase: Math.random() * Math.PI * 2,
      });
    }
    this.snowGroup.add(this.snowMesh);
    this.snowGroup.visible = false;
    this.scene.add(this.snowGroup);
  }

  // 3E: Luminous Diagonal Rain Shower (ultra-lightweight LineSegments)
  _initRainFX() {
    this.rainGroup = new THREE.Group();
    const count = 175;
    this.rainCount = count;
    this.rainData = [];

    const positions = new Float32Array(count * 2 * 3);
    const colors = new Float32Array(count * 2 * 3);

    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 32;
      const y = (Math.random() - 0.5) * 22;
      const z = -Math.random() * 18 + 3.5;
      const speed = 7.5 + Math.random() * 5.5;
      const len = 0.85 + Math.random() * 1.15;
      this.rainData.push({ x, y, z, speed, len });

      const s6 = i * 6;
      positions[s6] = x;
      positions[s6 + 1] = y;
      positions[s6 + 2] = z;
      positions[s6 + 3] = x + len * 0.18;
      positions[s6 + 4] = y + len;
      positions[s6 + 5] = z;

      // Soft brighter droplet head, fading tail
      colors[s6] = 0.92;
      colors[s6 + 1] = 0.96;
      colors[s6 + 2] = 1.0;
      colors[s6 + 3] = 0.25;
      colors[s6 + 4] = 0.35;
      colors[s6 + 5] = 0.48;
    }

    this.rainPosAttr = new THREE.BufferAttribute(positions, 3);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', this.rainPosAttr);
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    this.rainMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      color: 0xbfe7ff,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.rainLines = new THREE.LineSegments(geo, this.rainMat);
    this.rainLines.frustumCulled = false;
    this.rainGroup.add(this.rainLines);
    this.rainGroup.visible = false;
    this.scene.add(this.rainGroup);
  }

  // 3F: Rising Fire Wisps & Swirling Glowing Embers
  _initEmberFX() {
    this.emberGroup = new THREE.Group();

    // 1. 110 Swirling glowing embers rising on warm thermal updrafts
    const emberCount = 110;
    const emberGeo = new THREE.OctahedronGeometry(0.095, 0);
    this.emberMat = new THREE.MeshBasicMaterial({
      color: 0xffb347,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.emberMesh = new THREE.InstancedMesh(emberGeo, this.emberMat, emberCount);
    this.emberMesh.frustumCulled = false;
    this.emberData = [];

    for (let i = 0; i < emberCount; i++) {
      this.emberData.push({
        x: (Math.random() - 0.5) * 28 - 1.0,
        y: -11 + Math.random() * 22,
        z: -Math.random() * 18 + 3,
        scale: 0.38 + Math.random() * 0.95,
        riseSpeed: 0.72 + Math.random() * 1.15,
        swirlRadius: 0.45 + Math.random() * 1.15,
        swirlFreq: 0.65 + Math.random() * 0.95,
        phase: Math.random() * Math.PI * 2,
      });
      this._tmpColor.copy(this._warmEmberA).lerp(this._warmEmberB, Math.random());
      this.emberMesh.setColorAt(i, this._tmpColor);
    }
    this.emberMesh.instanceColor.needsUpdate = true;
    this.emberGroup.add(this.emberMesh);

    // 2. 7 Gossamer curling flame/wisp ribbons rising lazily in the mist
    this.fireWisps = [];
    const wispGeo = new THREE.PlaneGeometry(1.15, 11.5, 4, 18);
    for (let i = 0; i < 7; i++) {
      const mat = new THREE.ShaderMaterial({
        vertexShader: FLOW_RIBBON_VERTEX_SHADER,
        fragmentShader: FLOW_RIBBON_FRAGMENT_SHADER,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uPhase: { value: i * 1.9 },
          uSwayAmp: { value: 0.95 },
          uSpeed: { value: 0.28 },
          uAnchorTop: { value: 0.0 },
          uVeinsFreq: { value: 12.0 },
          uColorA: { value: new THREE.Color('#ff6b6b') },
          uColorB: { value: new THREE.Color('#fde047') },
          uOpacity: { value: 0.0 },
        },
      });
      const wisp = new THREE.Mesh(wispGeo, mat);
      wisp.position.set(
        -9.5 + i * 2.9 + (Math.random() - 0.5) * 1.2,
        -2.5 + (i % 2) * 1.5,
        -9.0 - (i % 3) * 3.2
      );
      wisp.rotation.y = (Math.random() - 0.5) * 0.8;
      this.emberGroup.add(wisp);
      this.fireWisps.push({ mesh: wisp, mat });
    }

    this.emberGroup.visible = false;
    this.scene.add(this.emberGroup);
  }

  // ATMOS H: Slow Shooting Stars & Comets (sparse serene comets gliding lazily across open sky)
  _initCometFX() {
    this.cometGroup = new THREE.Group();
    const count = 14;

    const tailPositions = new Float32Array(count * 2 * 3);
    const tailColors = new Float32Array(count * 2 * 3);
    const tailGeo = new THREE.BufferGeometry();
    tailGeo.setAttribute('position', new THREE.BufferAttribute(tailPositions, 3));
    tailGeo.setAttribute('color', new THREE.BufferAttribute(tailColors, 3));
    this.cometTailPosAttr = tailGeo.attributes.position;
    this.cometTailColAttr = tailGeo.attributes.color;

    this.cometTailMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.cometTails = new THREE.LineSegments(tailGeo, this.cometTailMat);
    this.cometTails.frustumCulled = false;
    this.cometGroup.add(this.cometTails);

    const headPositions = new Float32Array(count * 3);
    const headGeo = new THREE.BufferGeometry();
    headGeo.setAttribute('position', new THREE.BufferAttribute(headPositions, 3));
    this.cometHeadPosAttr = headGeo.attributes.position;

    this.cometHeadMat = new THREE.PointsMaterial({
      map: this.glowTex,
      color: 0xffffff,
      size: 0.62,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.cometHeads = new THREE.Points(headGeo, this.cometHeadMat);
    this.cometHeads.frustumCulled = false;
    this.cometGroup.add(this.cometHeads);

    this.cometData = [];
    for (let i = 0; i < count; i++) {
      this.cometData.push(this._makeCometSpec(i, true));
    }

    this.cometGroup.visible = false;
    this.scene.add(this.cometGroup);
  }

  _makeCometSpec(idx, staggerInitial = false) {
    const dirSign = Math.random() > 0.25 ? 1 : -1;
    const startX = dirSign > 0 ? -16 - Math.random() * 8 : 14 + Math.random() * 8;
    const startY = 2.5 + Math.random() * 9.5;
    const startZ = -6.5 - Math.random() * 14;
    const vx = dirSign * (3.2 + Math.random() * 2.4);
    const vy = -(1.1 + Math.random() * 1.4);
    const vz = (Math.random() - 0.5) * 0.6;
    const duration = 3.8 + Math.random() * 2.6;
    const rest = 4.0 + Math.random() * 9.5;
    return {
      startX,
      startY,
      startZ,
      vx,
      vy,
      vz,
      tailLen: 2.2 + Math.random() * 2.4,
      duration,
      rest,
      age: staggerInitial ? -(Math.random() * (duration + rest) + idx * 0.45) : -rest,
    };
  }

  // ATMOS I: Drifting Mist & Cloud Wisps (18 layered translucent parallax fog banks)
  _initMistFX() {
    this.mistGroup = new THREE.Group();
    this.mistWisps = [];
    const geo = new THREE.PlaneGeometry(9.2, 4.6);

    for (let i = 0; i < 18; i++) {
      const mat = new THREE.ShaderMaterial({
        vertexShader: MIST_WISP_VERTEX_SHADER,
        fragmentShader: MIST_WISP_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uSeed: { value: i * 1.37 + Math.random() * 2.0 },
          uColorA: { value: new THREE.Color('#94a3b8') },
          uColorB: { value: new THREE.Color('#e2e8f0') },
          uOpacity: { value: 0 },
        },
      });
      const mesh = new THREE.Mesh(geo, mat);
      const scale = 0.72 + Math.random() * 0.95;
      mesh.scale.set(scale * 1.35, scale * 0.75, 1);
      const x = (Math.random() - 0.5) * 32;
      const y = (Math.random() - 0.5) * 12.5;
      const z = -4.5 - Math.random() * 14.5;
      mesh.position.set(x, y, z);
      this.mistGroup.add(mesh);
      this.mistWisps.push({
        mesh,
        mat,
        x,
        baseY: y,
        z,
        speed: (0.16 + Math.random() * 0.28) * (i % 3 === 0 ? -1 : 1),
        bobAmp: 0.25 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
      });
    }

    this.mistGroup.visible = false;
    this.scene.add(this.mistGroup);
  }

  // ATMOS J: Falling Golden Dust & Pollen (120 weightless warm sunlit motes drifting gently on air currents)
  _initPollenFX() {
    this.pollenGroup = new THREE.Group();
    const count = 120;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    this.pollenData = [];
    const c = new THREE.Color();

    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 28 - 1.0;
      const y = (Math.random() - 0.5) * 20;
      const z = -2.5 - Math.random() * 16;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      c.setHSL(0.11 + Math.random() * 0.05, 0.78, 0.72 + Math.random() * 0.22);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;

      this.pollenData.push({
        x,
        y,
        z,
        fallSpeed: 0.14 + Math.random() * 0.26,
        swayAmp: 0.35 + Math.random() * 0.75,
        swayFreq: 0.22 + Math.random() * 0.32,
        phase: Math.random() * Math.PI * 2,
      });
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    this.pollenPosAttr = geo.attributes.position;

    this.pollenMat = new THREE.PointsMaterial({
      map: this.glowTex,
      size: 0.24,
      sizeAttenuation: true,
      vertexColors: true,
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.pollenPoints = new THREE.Points(geo, this.pollenMat);
    this.pollenPoints.frustumCulled = false;
    this.pollenGroup.add(this.pollenPoints);

    this.pollenGroup.visible = false;
    this.scene.add(this.pollenGroup);
  }

  // ATMOS K: Faint Mathematical Glyph Stardust (42 whisper-soft translucent micro-glyphs in 1 InstancedMesh)
  _initGlyphDustFX() {
    this.glyphDustGroup = new THREE.Group();
    const count = 42;

    // Procedural 4x2 high-resolution CanvasTexture atlas of classic mathematical & scientific symbols
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, 512, 256);
    const glyphs = ['π', 'φ', '∞', 'Σ', 'Δ', 'Ω', '∫', '√'];
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '300 84px Georgia, "Times New Roman", serif';
    ctx.shadowColor = 'rgba(255, 255, 255, 0.85)';
    ctx.shadowBlur = 14;
    ctx.fillStyle = '#ffffff';

    for (let i = 0; i < glyphs.length; i++) {
      const col = i % 4;
      const row = Math.floor(i / 4);
      const cx = col * 128 + 64;
      const cy = row * 128 + 64;
      ctx.fillText(glyphs[i], cx, cy);
    }

    this.glyphAtlasTex = new THREE.CanvasTexture(canvas);
    this.glyphAtlasTex.colorSpace = THREE.SRGBColorSpace;
    this.glyphAtlasTex.anisotropy = Math.min(4, this.renderer.capabilities.getMaxAnisotropy());
    this.glyphAtlasTex.needsUpdate = true;

    const geo = new THREE.PlaneGeometry(0.54, 0.54);
    const cellOffsets = new Float32Array(count * 2);
    const seeds = new Float32Array(count);
    this.glyphDustData = [];

    for (let i = 0; i < count; i++) {
      const glyphIdx = i % glyphs.length;
      const col = glyphIdx % 4;
      const row = Math.floor(glyphIdx / 4);
      cellOffsets[i * 2] = col * 0.25;
      // Canvas row 0 is top -> flipY=true maps top to v=0.5..1.0
      cellOffsets[i * 2 + 1] = row === 0 ? 0.5 : 0.0;
      seeds[i] = Math.random();

      this.glyphDustData.push({
        x: (Math.random() - 0.5) * 26 - 1.0,
        y: (Math.random() - 0.5) * 18,
        z: -4.0 - Math.random() * 14.5,
        driftSpeed: 0.10 + Math.random() * 0.18,
        swayAmp: 0.35 + Math.random() * 0.55,
        scale: 0.55 + Math.random() * 0.82,
        tiltSpeed: (Math.random() - 0.5) * 0.16,
        phase: Math.random() * Math.PI * 2,
      });
    }

    geo.setAttribute('aCellOffset', new THREE.InstancedBufferAttribute(cellOffsets, 2));
    geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1));

    this.glyphDustMat = new THREE.ShaderMaterial({
      vertexShader: GLYPH_DUST_VERTEX_SHADER,
      fragmentShader: GLYPH_DUST_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uAtlas: { value: this.glyphAtlasTex },
        uTime: { value: 0 },
        uColorA: { value: new THREE.Color('#fef08a') },
        uColorB: { value: new THREE.Color('#bae6fd') },
        uOpacity: { value: 0 },
      },
    });

    this.glyphDustMesh = new THREE.InstancedMesh(geo, this.glyphDustMat, count);
    this.glyphDustMesh.frustumCulled = false;
    this.glyphDustGroup.add(this.glyphDustMesh);

    this.glyphDustGroup.visible = false;
    this.scene.add(this.glyphDustGroup);
  }

  // ATMOS L: Drifting Gold-Leaf Flecks (56 fluttering torn metallic gold-foil flakes in 1 InstancedMesh)
  _initGoldLeafFX() {
    this.goldLeafGroup = new THREE.Group();
    const count = 56;

    // Procedural torn-edge hammered gold-leaf foil texture
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, 128, 128);

    // Organic irregular torn gold-foil silhouette
    ctx.save();
    ctx.beginPath();
    const pts = 11;
    for (let i = 0; i < pts; i++) {
      const a = (i / pts) * Math.PI * 2;
      const r = 34 + Math.sin(i * 2.7 + 0.6) * 14 + Math.cos(i * 4.1) * 8;
      const px = 64 + Math.cos(a) * r;
      const py = 64 + Math.sin(a) * r * 0.84;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    const grad = ctx.createLinearGradient(18, 18, 110, 110);
    grad.addColorStop(0.0, '#fff7cc');
    grad.addColorStop(0.32, '#facc15');
    grad.addColorStop(0.68, '#eab308');
    grad.addColorStop(1.0, '#fef08a');
    ctx.fillStyle = grad;
    ctx.shadowColor = 'rgba(253, 224, 71, 0.55)';
    ctx.shadowBlur = 8;
    ctx.fill();
    ctx.clip();

    // Subtle hammered metallic leaf creases
    ctx.shadowBlur = 0;
    for (let k = 0; k < 28; k++) {
      const rx = 20 + Math.random() * 88;
      const ry = 20 + Math.random() * 88;
      ctx.fillStyle = k % 2 === 0 ? 'rgba(255,255,255,0.24)' : 'rgba(161,98,7,0.22)';
      ctx.fillRect(rx, ry, 8 + Math.random() * 14, 3 + Math.random() * 5);
    }
    ctx.restore();

    const goldLeafTex = new THREE.CanvasTexture(canvas);
    goldLeafTex.colorSpace = THREE.SRGBColorSpace;
    goldLeafTex.anisotropy = Math.min(4, this.renderer.capabilities.getMaxAnisotropy());
    goldLeafTex.needsUpdate = true;
    this._ownedTextures.push(goldLeafTex);

    const geo = new THREE.PlaneGeometry(0.36, 0.36);
    this.goldLeafMat = new THREE.MeshStandardMaterial({
      map: goldLeafTex,
      color: 0xfde047,
      emissive: 0xd97706,
      emissiveIntensity: 0.55,
      roughness: 0.22,
      metalness: 0.82,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
    });

    this.goldLeafMesh = new THREE.InstancedMesh(geo, this.goldLeafMat, count);
    this.goldLeafMesh.frustumCulled = false;

    this.goldLeafData = [];
    for (let i = 0; i < count; i++) {
      this.goldLeafData.push({
        x: (Math.random() - 0.5) * 28,
        y: (Math.random() - 0.5) * 19,
        z: -3.2 - Math.random() * 14.5,
        fallSpeed: 0.14 + Math.random() * 0.24,
        driftX: (Math.random() < 0.5 ? 1 : -1) * (0.08 + Math.random() * 0.16),
        swayAmp: 0.35 + Math.random() * 0.72,
        swayFreq: 0.24 + Math.random() * 0.34,
        flutterX: (Math.random() < 0.5 ? 1 : -1) * (0.45 + Math.random() * 0.65),
        flutterY: (Math.random() < 0.5 ? 1 : -1) * (0.35 + Math.random() * 0.55),
        flutterZ: (Math.random() < 0.5 ? 1 : -1) * (0.20 + Math.random() * 0.35),
        scale: 0.42 + Math.random() * 0.92,
        phase: Math.random() * Math.PI * 2,
      });
    }

    this.goldLeafGroup.add(this.goldLeafMesh);
    this.goldLeafGroup.visible = false;
    this.scene.add(this.goldLeafGroup);
  }

  // ATMOS M: Top-Down Pond Water Droplets & Ripples (full-stage calm pond surface with mixed concentric ripples & splashes)
  _initPondRipples() {
    const geo = new THREE.PlaneGeometry(2, 2);
    this.pondRippleMat = new THREE.ShaderMaterial({
      vertexShader: POND_RIPPLE_VERTEX_SHADER,
      fragmentShader: POND_RIPPLE_FRAGMENT_SHADER,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: new THREE.Vector2(window.innerWidth, Math.max(window.innerHeight, 1)) },
        uColorA: { value: new THREE.Color(0x93c5fd) },
        uColorB: { value: new THREE.Color(0xfef9c3) },
        uOpacity: { value: 0.0 },
      },
    });
    this.pondRippleMesh = new THREE.Mesh(geo, this.pondRippleMat);
    this.pondRippleMesh.frustumCulled = false;
    this.pondRippleMesh.renderOrder = -40;
    this.pondRippleMesh.visible = false;
    this.scene.add(this.pondRippleMesh);
  }

  // Shared Procedural 2048x1024 Equirectangular Real-World Cartography Texture
  // Encodes: R = crisp continent coastlines, G = country borders + lat/lon graticules, B = translucent landmass fill
  _getEarthCartographyTexture() {
    if (this._earthMapTex) return this._earthMapTex;

    const W = 2048;
    const H = 1024;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, W, H);

    const toXY = (lon, lat) => [((lon + 180) / 360) * W, ((90 - lat) / 180) * H];

    // 1. Delicate equirectangular latitude/longitude wireframe graticules (G channel)
    ctx.save();
    for (let lon = -180; lon <= 180; lon += 15) {
      const [x] = toXY(lon, 0);
      const isMajor = lon % 45 === 0;
      ctx.strokeStyle = isMajor ? 'rgba(0, 145, 0, 0.65)' : 'rgba(0, 95, 0, 0.36)';
      ctx.lineWidth = isMajor ? 1.4 : 0.9;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let lat = -75; lat <= 75; lat += 15) {
      const [, y] = toXY(0, lat);
      const isEq = lat === 0;
      ctx.strokeStyle = isEq ? 'rgba(0, 210, 0, 0.85)' : 'rgba(0, 105, 0, 0.42)';
      ctx.lineWidth = isEq ? 2.0 : 1.0;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
    // Subtle dashed Tropics of Cancer & Capricorn (±23.5°)
    ctx.setLineDash([8, 10]);
    ctx.strokeStyle = 'rgba(0, 150, 0, 0.45)';
    ctx.lineWidth = 1.1;
    for (const trop of [23.5, -23.5]) {
      const [, ty] = toXY(0, trop);
      ctx.beginPath();
      ctx.moveTo(0, ty);
      ctx.lineTo(W, ty);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.restore();

    // 2. Recognizable Real-World Continents & Major Islands ([lon, lat] polygons)
    const landmasses = [
      // North & Central America
      [
        [-166, 65], [-161, 70], [-141, 70], [-125, 70], [-110, 68], [-94, 69], [-83, 63],
        [-78, 53], [-75, 62], [-64, 60], [-55, 52], [-60, 46], [-67, 45], [-70, 42], [-75, 38],
        [-76, 35], [-81, 31], [-80, 25], [-82, 26], [-84, 30], [-90, 29], [-97, 26], [-96, 19],
        [-90, 21], [-87, 21], [-88, 16], [-83, 15], [-83, 10], [-78, 8], [-82, 8], [-86, 11],
        [-92, 15], [-104, 19], [-109, 25], [-114, 31], [-110, 23], [-112, 24], [-117, 32],
        [-121, 35], [-124, 41], [-124, 48], [-131, 55], [-138, 59], [-148, 60], [-156, 56],
        [-162, 55], [-166, 60],
      ],
      // Greenland
      [
        [-52, 60], [-42, 60], [-36, 66], [-22, 70], [-18, 77], [-25, 82], [-44, 83],
        [-62, 81], [-72, 77], [-58, 72], [-53, 66],
      ],
      // Cuba & Caribbean
      [[-85, 22], [-80, 23], [-74, 20], [-77, 20], [-82, 22]],
      // South America
      [
        [-78, 9], [-72, 12], [-62, 10], [-52, 5], [-49, 0], [-41, -3], [-35, -6], [-35, -10],
        [-39, -15], [-41, -22], [-48, -26], [-53, -34], [-58, -38], [-64, -42], [-66, -48],
        [-68, -54], [-73, -54], [-75, -46], [-72, -36], [-71, -24], [-70, -18], [-77, -12],
        [-81, -5], [-80, 1], [-78, 5],
      ],
      // Europe (Mainland + Iberia + Italy + Greece + Scandinavia)
      [
        [-9, 37], [-9, 43], [-2, 43], [-4, 48], [2, 51], [8, 54], [10, 57], [12, 56], [11, 58],
        [5, 61], [10, 64], [18, 69], [28, 71], [32, 69], [29, 66], [22, 65], [20, 60], [28, 60],
        [24, 57], [19, 54], [14, 54], [24, 59], [30, 60], [42, 66], [60, 68], [60, 50], [48, 46],
        [40, 45], [34, 45], [30, 46], [28, 42], [24, 40], [23, 37], [20, 39], [16, 43], [13, 45],
        [16, 40], [18, 40], [15, 38], [12, 42], [9, 44], [5, 43], [3, 42], [0, 39], [-5, 36],
      ],
      // United Kingdom & Ireland
      [[-5, 50], [1, 51], [1, 53], [-2, 56], [-3, 58], [-6, 58], [-5, 54], [-4, 52]],
      [[-10, 52], [-6, 52], [-6, 55], [-9, 55]],
      // Iceland
      [[-24, 64], [-15, 64], [-14, 66], [-22, 66]],
      // Africa
      [
        [-17, 15], [-16, 21], [-10, 31], [-6, 36], [3, 37], [11, 37], [11, 33], [20, 32],
        [25, 32], [32, 31], [35, 25], [40, 16], [43, 12], [51, 11], [49, 4], [41, -2],
        [40, -11], [35, -20], [32, -26], [28, -33], [20, -35], [18, -34], [15, -26],
        [12, -16], [12, -6], [9, 4], [2, 6], [-8, 5], [-14, 9], [-17, 12],
      ],
      // Madagascar
      [[44, -25], [47, -25], [50, -15], [49, -12], [44, -18]],
      // Asia (Arabia, India, SE Asia, China, Siberia, Kamchatka, Korea)
      [
        [27, 40], [36, 42], [42, 42], [48, 40], [54, 42], [60, 50], [60, 68], [72, 72],
        [88, 74], [105, 77], [128, 72], [148, 71], [168, 69], [178, 66], [170, 60], [162, 55],
        [156, 51], [154, 58], [142, 59], [140, 52], [135, 44], [129, 40], [129, 35], [126, 35],
        [126, 39], [122, 40], [122, 36], [120, 31], [122, 27], [115, 22], [109, 21], [109, 12],
        [104, 10], [100, 13], [103, 2], [100, 5], [98, 16], [92, 22], [88, 22], [80, 14],
        [77, 8], [73, 18], [68, 24], [61, 25], [56, 27], [51, 26], [56, 22], [59, 21],
        [52, 16], [44, 13], [39, 22], [35, 29], [35, 36], [30, 37],
      ],
      // Japan
      [[130, 31], [132, 34], [136, 34], [140, 36], [142, 41], [145, 44], [141, 45], [139, 39], [135, 36], [130, 34]],
      // Indonesia / Maritime SE Asia (Sumatra, Java, Borneo, New Guinea, Philippines)
      [[96, 5], [105, -5], [103, -6], [95, 2]],
      [[106, -6], [115, -8], [114, -9], [106, -7]],
      [[109, 1], [116, 6], [118, 1], [116, -3], [111, -3]],
      [[120, 18], [123, 15], [126, 7], [122, 7], [120, 13]],
      [[132, -1], [141, -3], [150, -10], [144, -9], [136, -5]],
      // Australia & Tasmania
      [
        [114, -22], [122, -18], [130, -12], [136, -12], [137, -15], [142, -11], [146, -18],
        [153, -26], [151, -34], [147, -38], [140, -38], [135, -34], [129, -32], [115, -34],
        [113, -27],
      ],
      [[145, -41], [148, -41], [147, -43], [145, -43]],
      // New Zealand
      [[173, -35], [178, -38], [175, -41], [172, -40]],
      [[167, -46], [171, -43], [174, -41], [171, -46]],
      // Antarctica
      [
        [-180, -72], [-150, -76], [-110, -73], [-75, -70], [-60, -64], [-55, -67], [-30, -72],
        [0, -70], [40, -68], [80, -68], [120, -67], [155, -70], [175, -75], [180, -72],
        [180, -88], [-180, -88],
      ],
    ];

    // Paint subtle translucent landmass interior fill (B channel)
    ctx.save();
    ctx.fillStyle = 'rgb(0, 0, 215)';
    for (let p = 0; p < landmasses.length; p++) {
      const poly = landmasses[p];
      ctx.beginPath();
      for (let k = 0; k < poly.length; k++) {
        const [x, y] = toXY(poly[k][0], poly[k][1]);
        if (k === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Paint major internal country / regional wireframe borders (G channel, clipped cleanly inside landmasses)
    const countryBorders = [
      // US / Canada & US / Mexico
      [[-124, 49], [-95, 49], [-83, 45], [-74, 45], [-67, 45]],
      [[-117, 32], [-108, 31], [-104, 29], [-97, 26]],
      // Alaska border
      [[-141, 70], [-141, 60]],
      // South America major borders (Brazil, Argentina, Chile, Peru, Colombia)
      [[-70, -18], [-68, -24], [-71, -36], [-72, -52]],
      [[-60, 4], [-70, 2], [-73, -4], [-70, -10], [-60, -16], [-58, -22], [-54, -27], [-53, -34]],
      [[-58, -22], [-66, -22], [-68, -32], [-58, -36]],
      // Europe regional borders (Iberia, France, Germany, Poland, Ukraine, Scandinavia)
      [[-2, 43], [3, 42]],
      [[2, 51], [6, 49], [7, 46], [5, 43]],
      [[8, 54], [14, 54], [15, 49], [10, 47], [7, 48]],
      [[14, 54], [23, 54], [24, 49], [17, 49]],
      [[24, 54], [36, 52], [40, 47], [30, 46]],
      [[11, 59], [14, 64], [20, 68]],
      [[21, 60], [25, 65], [28, 69]],
      // Africa major borders (Sahara, West, East, Central, Southern)
      [[-16, 21], [-6, 25], [10, 24], [25, 22], [35, 22]],
      [[-12, 12], [2, 14], [14, 13], [24, 15], [36, 15], [42, 12]],
      [[10, 2], [20, 3], [30, 2], [40, -1]],
      [[12, -16], [24, -18], [32, -18], [35, -20]],
      [[16, -28], [22, -26], [30, -25]],
      // Asia major borders (Russia/Kazakhstan/Mongolia/China, India, Middle East, SE Asia)
      [[48, 48], [62, 53], [80, 51], [95, 50], [116, 49], [134, 48]],
      [[52, 42], [68, 41], [80, 42], [90, 44], [105, 42], [120, 46]],
      [[70, 35], [78, 34], [88, 28], [97, 28], [100, 22], [108, 22]],
      [[61, 25], [66, 30], [72, 34]],
      [[36, 37], [44, 37], [48, 30], [54, 27]],
      [[38, 32], [45, 29], [52, 23], [56, 22]],
      // Australia state boundaries
      [[129, -15], [129, -32]],
      [[138, -17], [138, -26], [141, -26], [141, -38]],
      [[129, -26], [153, -26]],
      [[141, -34], [150, -37]],
    ];

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = 'rgba(0, 175, 0, 0.72)';
    ctx.lineWidth = 1.45;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    for (let b = 0; b < countryBorders.length; b++) {
      const line = countryBorders[b];
      ctx.beginPath();
      for (let k = 0; k < line.length; k++) {
        const [x, y] = toXY(line[k][0], line[k][1]);
        if (k === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // 3. Razor-Crisp Glowing Wireframe Coastlines (R channel — soft outer aura + crisp bright core line)
    for (let pass = 0; pass < 2; pass++) {
      ctx.strokeStyle = pass === 0 ? 'rgba(180, 0, 0, 0.42)' : 'rgba(255, 0, 0, 0.98)';
      ctx.lineWidth = pass === 0 ? 5.2 : 2.1;
      for (let p = 0; p < landmasses.length; p++) {
        const poly = landmasses[p];
        ctx.beginPath();
        for (let k = 0; k < poly.length; k++) {
          const [x, y] = toXY(poly[k][0], poly[k][1]);
          if (k === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
      }
    }
    ctx.restore();

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.colorSpace = THREE.NoColorSpace;
    tex.anisotropy = Math.min(4, this.renderer.capabilities.getMaxAnisotropy());
    tex.needsUpdate = true;
    this._ownedTextures.push(tex);
    this._earthMapTex = tex;
    return tex;
  }

  // Helper: Build crisp 3D vector wireframe meridian/parallel sphere cage
  _buildGlobeWireframeCage(radius, lonStepDeg, latStepDeg, segs = 72) {
    const pts = [];
    const DEG = Math.PI / 180;
    // Parallels (latitude rings)
    for (let lat = -90 + latStepDeg; lat <= 90 - latStepDeg; lat += latStepDeg) {
      const theta = (90 - lat) * DEG;
      const rLat = radius * Math.sin(theta);
      const y = radius * Math.cos(theta);
      for (let s = 0; s < segs; s++) {
        const a0 = (s / segs) * Math.PI * 2;
        const a1 = ((s + 1) / segs) * Math.PI * 2;
        pts.push(
          -rLat * Math.cos(a0), y, rLat * Math.sin(a0),
          -rLat * Math.cos(a1), y, rLat * Math.sin(a1)
        );
      }
    }
    // Meridians (longitude great-circle arcs)
    for (let lon = 0; lon < 180; lon += lonStepDeg) {
      const phi = lon * DEG;
      const cosP = Math.cos(phi);
      const sinP = Math.sin(phi);
      for (let s = 0; s < segs; s++) {
        const t0 = (s / segs) * Math.PI * 2;
        const t1 = ((s + 1) / segs) * Math.PI * 2;
        pts.push(
          -radius * cosP * Math.sin(t0), radius * Math.cos(t0), radius * sinP * Math.sin(t0),
          -radius * cosP * Math.sin(t1), radius * Math.cos(t1), radius * sinP * Math.sin(t1)
        );
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    return geo;
  }

  // ATMOS N: Ultra-Faint Giant Background Cartographic Globe (deep whispering architectural blueprint behind Layer 3)
  _initGlobeGridFX() {
    this.globeGridGroup = new THREE.Group();
    this.globeGridTilt = new THREE.Group();
    this.globeGridTilt.rotation.z = -23.5 * (Math.PI / 180); // Earth's authentic 23.5° axial tilt
    this.globeGridGroup.add(this.globeGridTilt);

    const earthTex = this._getEarthCartographyTexture();
    const R = 12.6;

    this.globeGridMat = new THREE.ShaderMaterial({
      vertexShader: WIREFRAME_EARTH_VERTEX_SHADER,
      fragmentShader: WIREFRAME_EARTH_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uEarthTex: { value: earthTex },
        uTime: { value: 0 },
        uColorLine: { value: new THREE.Color('#7dd3fc') },
        uColorFill: { value: new THREE.Color('#1e3a5f') },
        uColorRim: { value: new THREE.Color('#bae6fd') },
        uBackFade: { value: 0.28 },
        uOpacity: { value: 0.0 },
      },
    });
    this.globeGridSphere = new THREE.Mesh(new THREE.SphereGeometry(R, 56, 40), this.globeGridMat);
    this.globeGridTilt.add(this.globeGridSphere);

    this.globeGridCageMat = new THREE.LineBasicMaterial({
      color: new THREE.Color('#7dd3fc'),
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const cageGeo = this._buildGlobeWireframeCage(R * 1.003, 30, 30, 64);
    this.globeGridCage = new THREE.LineSegments(cageGeo, this.globeGridCageMat);
    this.globeGridTilt.add(this.globeGridCage);

    // Subtle inclined ecliptic/armillary halo ring
    this.globeGridRingMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#e0f2fe'),
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.globeGridRing = new THREE.Mesh(new THREE.TorusGeometry(R * 1.12, 0.022, 8, 128), this.globeGridRingMat);
    this.globeGridRing.rotation.x = Math.PI * 0.5;
    this.globeGridTilt.add(this.globeGridRing);

    this.globeGridGroup.position.set(-1.6, 0.25, -20.5);
    this.globeGridGroup.visible = false;
    this.scene.add(this.globeGridGroup);
  }

  // ============================================================
  // LAYER 3: TOP INTERCHANGEABLE 3D SUBJECTS (0..22)
  // ============================================================

  // 3D WORLD 0: Sacred Geometry Tunnel (7 varied gossamer polygon archetypes with shifting centers)
  _initSacredTunnel() {
    this.tunnelGroup = new THREE.Group();
    this.tunnelRings = [];

    const tetraEdges = new THREE.EdgesGeometry(new THREE.TetrahedronGeometry(3.25, 0));
    const octaEdges = new THREE.EdgesGeometry(new THREE.OctahedronGeometry(3.35, 0));
    const dodecaEdges = new THREE.EdgesGeometry(new THREE.DodecahedronGeometry(3.4, 0));
    const icosaEdges = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(3.45, 0));

    this.tunnelArchetypes = [
      { outer: new THREE.TorusGeometry(4.1, 0.028, 6, 3), inner: new THREE.TorusGeometry(3.35, 0.019, 6, 3), innerRot: Math.PI, filigree: tetraEdges },
      { outer: new THREE.TorusGeometry(4.2, 0.028, 6, 4), inner: new THREE.TorusGeometry(2.9, 0.019, 6, 4), innerRot: Math.PI / 4, filigree: octaEdges },
      { outer: new THREE.TorusGeometry(4.25, 0.027, 6, 5), inner: new THREE.TorusGeometry(2.8, 0.018, 6, 5), innerRot: Math.PI / 5, filigree: dodecaEdges },
      { outer: new THREE.TorusGeometry(4.3, 0.026, 6, 6), inner: new THREE.TorusGeometry(2.75, 0.018, 6, 6), innerRot: Math.PI / 6, filigree: icosaEdges },
      { outer: new THREE.TorusGeometry(4.25, 0.025, 6, 7), inner: new THREE.TorusGeometry(2.85, 0.017, 6, 7), innerRot: Math.PI / 7, filigree: dodecaEdges },
      { outer: new THREE.TorusGeometry(4.35, 0.025, 6, 8), inner: new THREE.TorusGeometry(2.95, 0.017, 6, 8), innerRot: Math.PI / 8, filigree: octaEdges },
      { outer: new THREE.TorusGeometry(4.4, 0.022, 6, 10), inner: new THREE.TorusKnotGeometry(2.55, 0.016, 64, 5, 2, 3), innerRot: 0, filigree: icosaEdges },
    ];

    this.tunnelOuterMat = new THREE.ShaderMaterial({
      vertexShader: ETHEREAL_POLY_VERTEX_SHADER,
      fragmentShader: ETHEREAL_POLY_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uColorA: { value: new THREE.Color('#93c5fd') },
        uColorB: { value: new THREE.Color('#38bdf8') },
        uOpacity: { value: 0.0 },
      },
    });

    this.tunnelInnerMat = new THREE.ShaderMaterial({
      vertexShader: ETHEREAL_POLY_VERTEX_SHADER,
      fragmentShader: ETHEREAL_POLY_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uColorA: { value: new THREE.Color('#f0abfc') },
        uColorB: { value: new THREE.Color('#ffd39e') },
        uOpacity: { value: 0.0 },
      },
    });

    this.tunnelLineMat = new THREE.ShaderMaterial({
      vertexShader: ETHEREAL_LINE_VERTEX_SHADER,
      fragmentShader: ETHEREAL_LINE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uColor: { value: new THREE.Color('#e0f2fe') },
        uOpacity: { value: 0.0 },
      },
    });

    const ringCount = 22;
    this.tunnelSpan = 66;
    const initialFamily = Math.floor(Math.random() * this.tunnelArchetypes.length);

    for (let i = 0; i < ringCount; i++) {
      const archIdx = (initialFamily + Math.floor(i / 4) + (i % 2)) % this.tunnelArchetypes.length;
      const arch = this.tunnelArchetypes[archIdx];

      const portal = new THREE.Group();
      const outer = new THREE.Mesh(arch.outer, this.tunnelOuterMat);
      const inner = new THREE.Mesh(arch.inner, this.tunnelInnerMat);
      inner.rotation.z = arch.innerRot;
      const lattice = new THREE.LineSegments(arch.filigree, this.tunnelLineMat);
      lattice.scale.set(0.95, 0.95, 0.14);

      portal.add(outer, inner, lattice);
      const zPos = -i * (this.tunnelSpan / ringCount) + 6;
      portal.position.set(0, 0, zPos);
      portal.rotation.z = i * 0.34;
      portal.userData = {
        index: i,
        outerMesh: outer,
        innerMesh: inner,
        latticeMesh: lattice,
        baseRot: i * 0.34,
        spinDir: i % 2 === 0 ? 1 : -1,
        spinSpeed: 0.035 + (i % 5) * 0.011,
        eccentricRadius: 0.55 + (i % 4) * 0.42,
        eccentricPhase: i * 1.17,
        tiltAmp: 0.08 + (i % 3) * 0.06,
      };
      this.tunnelGroup.add(portal);
      this.tunnelRings.push(portal);
    }

    this.tunnelGroup.visible = false;
    this.scene.add(this.tunnelGroup);
  }

  // 3D WORLD 1: Procedural Ringed Exoplanet & Moons (grand fly-by arc)
  _initExoplanet() {
    this.planetGroup = new THREE.Group();

    const planetGeo = new THREE.SphereGeometry(2.45, 44, 32);
    this.planetCoreMat = new THREE.ShaderMaterial({
      vertexShader: PLANET_VERTEX_SHADER,
      fragmentShader: PLANET_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: true,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uKeyColor: { value: new THREE.Color('#ffd39e') },
        uRimColor: { value: new THREE.Color('#63b3ff') },
        uAccentColor: { value: new THREE.Color('#e27d60') },
      },
    });
    this.planetSphere = new THREE.Mesh(planetGeo, this.planetCoreMat);
    this.planetGroup.add(this.planetSphere);

    const atmoGeo = new THREE.SphereGeometry(2.76, 36, 28);
    this.planetAtmoMat = new THREE.ShaderMaterial({
      vertexShader: FRESNEL_VERTEX_SHADER,
      fragmentShader: FRESNEL_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPulse: { value: 0 },
        uColorA: { value: new THREE.Color('#38bdf8') },
        uColorB: { value: new THREE.Color('#f0abfc') },
        uOpacity: { value: 0 },
        uPower: { value: 3.1 },
      },
    });
    this.planetAtmo = new THREE.Mesh(atmoGeo, this.planetAtmoMat);
    this.planetAtmo.renderOrder = 4;
    this.planetGroup.add(this.planetAtmo);

    const ringGeo = new THREE.PlaneGeometry(11.4, 11.4, 1, 1);
    this.planetRingMat = new THREE.ShaderMaterial({
      vertexShader: RING_VERTEX_SHADER,
      fragmentShader: RING_FRAGMENT_SHADER,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uKeyColor: { value: new THREE.Color('#ffd39e') },
        uRimColor: { value: new THREE.Color('#63b3ff') },
      },
    });
    this.planetRing = new THREE.Mesh(ringGeo, this.planetRingMat);
    this.planetRing.rotation.x = Math.PI * 0.42;
    this.planetRing.rotation.y = 0.24;
    this.planetRing.renderOrder = 3;
    this.planetGroup.add(this.planetRing);

    this.moonMatA = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.25,
      roughness: 0.72,
      metalness: 0.15,
      transparent: true,
      opacity: 0,
    });
    this.moonMatB = new THREE.MeshStandardMaterial({
      color: 0xfde68a,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.35,
      roughness: 0.35,
      metalness: 0.65,
      transparent: true,
      opacity: 0,
    });

    this.moonA = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 3), this.moonMatA);
    this.moonB = new THREE.Mesh(new THREE.IcosahedronGeometry(0.26, 2), this.moonMatB);
    this.planetGroup.add(this.moonA, this.moonB);

    this.planetGroup.position.set(-2.2, 0.2, -5.0);
    this.planetGroup.visible = false;
    this.scene.add(this.planetGroup);
  }

  // 3D WORLD 2: Underwater Bioluminescence Reef
  _initBioluminescence() {
    this.biolumGroup = new THREE.Group();
    this.jellies = [];

    const bellPts = [
      new THREE.Vector2(0.01, 1.05),
      new THREE.Vector2(0.42, 0.96),
      new THREE.Vector2(0.84, 0.68),
      new THREE.Vector2(1.06, 0.22),
      new THREE.Vector2(1.02, -0.18),
      new THREE.Vector2(0.82, -0.12),
    ];
    const bellGeo = new THREE.LatheGeometry(bellPts, 24);
    const coreGeo = new THREE.SphereGeometry(0.42, 18, 14);

    this.jellyBellMat = new THREE.ShaderMaterial({
      vertexShader: FRESNEL_VERTEX_SHADER,
      fragmentShader: FRESNEL_FRAGMENT_SHADER,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPulse: { value: 1.0 },
        uColorA: { value: new THREE.Color('#2dd4bf') },
        uColorB: { value: new THREE.Color('#a78bfa') },
        uOpacity: { value: 0 },
        uPower: { value: 2.1 },
      },
    });

    this.jellyCoreMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.1,
      roughness: 0.25,
      metalness: 0.1,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });

    this.tentacleMat = new THREE.MeshBasicMaterial({
      color: 0x5eead4,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const jellyConfigs = [
      { pos: [-6.8,  2.1, -4.2], scale: 1.24, phase: 0.0, speed: 0.16 },
      { pos: [ 2.8,  2.4, -7.0], scale: 0.98, phase: 2.1, speed: 0.14 },
      { pos: [-4.6, -2.5, -8.6], scale: 0.88, phase: 4.3, speed: 0.13 },
      { pos: [ 1.6, -2.3, -10.8], scale: 0.80, phase: 5.4, speed: 0.15 },
    ];

    jellyConfigs.forEach((cfg) => {
      const jelly = new THREE.Group();
      const bell = new THREE.Mesh(bellGeo, this.jellyBellMat);
      const core = new THREE.Mesh(coreGeo, this.jellyCoreMat);
      core.position.y = 0.25;
      core.scale.set(0.85, 1.15, 0.85);
      jelly.add(bell, core);

      for (let t = 0; t < 6; t++) {
        const ang = (t / 6) * Math.PI * 2;
        const rad = 0.35 + (t % 2) * 0.24;
        const curvePts = [];
        for (let k = 0; k <= 7; k++) {
          const frac = k / 7;
          curvePts.push(
            new THREE.Vector3(
              Math.cos(ang) * rad + Math.sin(frac * 4.5 + t) * 0.22 * frac,
              -0.1 - frac * 3.1,
              Math.sin(ang) * rad + Math.cos(frac * 4.0 + t) * 0.22 * frac
            )
          );
        }
        const curve = new THREE.CatmullRomCurve3(curvePts);
        const tubeGeo = new THREE.TubeGeometry(curve, 16, 0.022, 5, false);
        jelly.add(new THREE.Mesh(tubeGeo, this.tentacleMat));
      }

      jelly.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
      jelly.scale.setScalar(cfg.scale);
      jelly.userData = { ...cfg, basePos: new THREE.Vector3(...cfg.pos) };
      this.biolumGroup.add(jelly);
      this.jellies.push(jelly);
    });

    const planktonCount = 220;
    const moteGeo = new THREE.OctahedronGeometry(0.085, 1);
    this.planktonMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x2dd4bf,
      emissiveIntensity: 1.25,
      roughness: 0.3,
      metalness: 0.1,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.planktonMesh = new THREE.InstancedMesh(moteGeo, this.planktonMat, planktonCount);
    this.planktonMesh.frustumCulled = false;

    this.planktonData = [];
    for (let i = 0; i < planktonCount; i++) {
      this.planktonData.push({
        x: (Math.random() - 0.5) * 24 - 1.0,
        y: (Math.random() - 0.5) * 16,
        z: -Math.random() * 18 + 2,
        scale: 0.55 + Math.random() * 0.95,
        speed: 0.18 + Math.random() * 0.32,
        phase: Math.random() * Math.PI * 2,
      });
      this._tmpColor.setHSL(0.46 + Math.random() * 0.22, 0.85, 0.65);
      this.planktonMesh.setColorAt(i, this._tmpColor);
    }
    this.planktonMesh.instanceColor.needsUpdate = true;
    this.biolumGroup.add(this.planktonMesh);

    this.biolumGroup.visible = false;
    this.scene.add(this.biolumGroup);
  }

  // 3D WORLD 3: Supernova & Relativistic Accretion Vortex
  _initSupernovaVortex() {
    this.vortexGroup = new THREE.Group();

    const count = 1900;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const cInner = new THREE.Color('#fff5e6');
    const cMid = new THREE.Color('#38bdf8');
    const cOuter = new THREE.Color('#c084fc');

    for (let i = 0; i < count; i++) {
      const arm = i % 4;
      const radius = 0.8 + Math.pow(Math.random(), 1.35) * 9.5;
      const spin = radius * 0.85 + (arm * Math.PI * 2) / 4;
      const spread = (Math.random() - 0.5) * (0.28 + radius * 0.12);
      const ySpread = (Math.random() - 0.5) * (0.45 * Math.exp(-radius * 0.16) + 0.12);

      positions[i * 3] = Math.cos(spin) * radius + spread;
      positions[i * 3 + 1] = ySpread;
      positions[i * 3 + 2] = Math.sin(spin) * radius + spread;

      const t = THREE.MathUtils.clamp((radius - 0.8) / 9.5, 0, 1);
      if (t < 0.4) {
        this._tmpColor.copy(cInner).lerp(cMid, t / 0.4);
      } else {
        this._tmpColor.copy(cMid).lerp(cOuter, (t - 0.4) / 0.6);
      }
      colors[i * 3] = this._tmpColor.r;
      colors[i * 3 + 1] = this._tmpColor.g;
      colors[i * 3 + 2] = this._tmpColor.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    this.vortexPointsMat = new THREE.PointsMaterial({
      map: this.glowTex,
      size: 0.38,
      vertexColors: true,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.vortexPoints = new THREE.Points(pGeo, this.vortexPointsMat);
    this.vortexGroup.add(this.vortexPoints);

    this.vortexCoreMat = new THREE.ShaderMaterial({
      vertexShader: FRESNEL_VERTEX_SHADER,
      fragmentShader: FRESNEL_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPulse: { value: 0 },
        uColorA: { value: new THREE.Color('#ffbe76') },
        uColorB: { value: new THREE.Color('#c084fc') },
        uOpacity: { value: 0 },
        uPower: { value: 1.8 },
      },
    });
    this.vortexCore = new THREE.Mesh(new THREE.SphereGeometry(1.15, 28, 22), this.vortexCoreMat);

    this.vortexRingMat = new THREE.MeshStandardMaterial({
      color: 0xffd39e,
      emissive: 0xf472b6,
      emissiveIntensity: 0.9,
      metalness: 0.85,
      roughness: 0.2,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.vortexRingA = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.055, 10, 72), this.vortexRingMat);
    this.vortexRingB = new THREE.Mesh(new THREE.TorusGeometry(3.8, 0.04, 10, 84), this.vortexRingMat);
    this.vortexRingB.rotation.x = Math.PI * 0.46;

    this.vortexGroup.add(this.vortexCore, this.vortexRingA, this.vortexRingB);
    this.vortexGroup.position.set(-1.6, 0.1, -4.5);
    this.vortexGroup.rotation.x = 0.55;
    this.vortexGroup.visible = false;
    this.scene.add(this.vortexGroup);
  }

  // 3D WORLD 4: Celestial Crystal Orrery
  _initCelestialOrrery() {
    this.orreryGroup = new THREE.Group();

    this.orreryRingMat = new THREE.ShaderMaterial({
      vertexShader: ETHEREAL_POLY_VERTEX_SHADER,
      fragmentShader: ETHEREAL_POLY_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uColorA: { value: new THREE.Color('#fde68a') },
        uColorB: { value: new THREE.Color('#38bdf8') },
        uOpacity: { value: 0.0 },
      },
    });

    this.orreryRings = [];
    const ringRadii = [2.2, 3.35, 4.55, 5.75];
    for (let i = 0; i < ringRadii.length; i++) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(ringRadii[i], 0.026 - i * 0.002, 8, 96),
        this.orreryRingMat
      );
      ring.rotation.x = i * 0.72;
      ring.rotation.y = i * 0.55;
      this.orreryGroup.add(ring);
      this.orreryRings.push(ring);
    }

    this.orreryStarMatA = new THREE.ShaderMaterial({
      vertexShader: FRESNEL_VERTEX_SHADER,
      fragmentShader: FRESNEL_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPulse: { value: 0 },
        uColorA: { value: new THREE.Color('#fff5e6') },
        uColorB: { value: new THREE.Color('#ffd39e') },
        uOpacity: { value: 0.0 },
        uPower: { value: 1.6 },
      },
    });
    this.orreryStarMatB = new THREE.ShaderMaterial({
      vertexShader: FRESNEL_VERTEX_SHADER,
      fragmentShader: FRESNEL_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPulse: { value: 0 },
        uColorA: { value: new THREE.Color('#67e8f9') },
        uColorB: { value: new THREE.Color('#a78bfa') },
        uOpacity: { value: 0.0 },
        uPower: { value: 1.8 },
      },
    });
    this.orreryStarA = new THREE.Mesh(new THREE.SphereGeometry(0.62, 24, 18), this.orreryStarMatA);
    this.orreryStarB = new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 16), this.orreryStarMatB);
    this.orreryGroup.add(this.orreryStarA, this.orreryStarB);

    this.orreryShardMat = new THREE.ShaderMaterial({
      vertexShader: FRESNEL_VERTEX_SHADER,
      fragmentShader: FRESNEL_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPulse: { value: 0 },
        uColorA: { value: new THREE.Color('#f5d0fe') },
        uColorB: { value: new THREE.Color('#7dd3fc') },
        uOpacity: { value: 0.0 },
        uPower: { value: 2.0 },
      },
    });
    const shardGeo = new THREE.OctahedronGeometry(0.32, 0);
    this.orreryShards = [];
    for (let i = 0; i < 18; i++) {
      const shard = new THREE.Mesh(shardGeo, this.orreryShardMat);
      shard.scale.set(0.65, 1.75 + (i % 3) * 0.45, 0.65);
      shard.userData = {
        orbitRadius: 2.3 + (i % 5) * 0.92,
        orbitSpeed: (0.07 + (i % 4) * 0.03) * (i % 2 === 0 ? 1 : -1),
        inclination: (Math.random() - 0.5) * 1.15,
        phase: (i / 18) * Math.PI * 2,
      };
      this.orreryGroup.add(shard);
      this.orreryShards.push(shard);
    }

    this.orreryGroup.position.set(-1.8, 0.2, -5.0);
    this.orreryGroup.visible = false;
    this.scene.add(this.orreryGroup);
  }

  // 3D WORLD 6: Psychedelic Bioluminescent Mushroom Grove
  _initMushroomGrove() {
    this.mushroomGroup = new THREE.Group();
    this.mushrooms = [];

    // Sculpted graceful parasol mushroom cap profile
    const capPts = [
      new THREE.Vector2(0.01, 0.88),
      new THREE.Vector2(0.42, 0.82),
      new THREE.Vector2(0.95, 0.56),
      new THREE.Vector2(1.42, 0.16),
      new THREE.Vector2(1.56, -0.06),
      new THREE.Vector2(1.18, -0.02),
      new THREE.Vector2(0.45, 0.14),
      new THREE.Vector2(0.16, 0.04),
    ];
    const capGeo = new THREE.LatheGeometry(capPts, 32);

    this.mushroomCapMat = new THREE.ShaderMaterial({
      vertexShader: MUSHROOM_CAP_VERTEX_SHADER,
      fragmentShader: MUSHROOM_CAP_FRAGMENT_SHADER,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uColorA: { value: new THREE.Color('#c084fc') },
        uColorB: { value: new THREE.Color('#2dd4bf') },
        uColorC: { value: new THREE.Color('#fde047') },
        uOpacity: { value: 0.0 },
      },
    });

    this.mushroomStemMat = new THREE.ShaderMaterial({
      vertexShader: FRESNEL_VERTEX_SHADER,
      fragmentShader: FRESNEL_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPulse: { value: 0.0 },
        uColorA: { value: new THREE.Color('#86efac') },
        uColorB: { value: new THREE.Color('#f5d0fe') },
        uOpacity: { value: 0.0 },
        uPower: { value: 1.85 },
      },
    });

    const configs = [
      { pos: [-3.4, -3.2, -3.5], scale: 1.35, tilt: 0.14, phase: 0.0, bend: 0.55 },
      { pos: [-0.2, -3.8, -5.8], scale: 1.05, tilt: -0.18, phase: 1.7, bend: -0.45 },
      { pos: [-6.0, -2.9, -6.5], scale: 0.92, tilt: 0.22, phase: 3.1, bend: 0.62 },
      { pos: [2.2, -4.1, -8.2], scale: 0.85, tilt: -0.12, phase: 4.5, bend: -0.38 },
      { pos: [-1.8, -4.4, -1.8], scale: 0.72, tilt: 0.16, phase: 2.4, bend: 0.32 },
    ];

    configs.forEach((cfg) => {
      const shroom = new THREE.Group();

      // Organic curving stem rising from base up into cap underside
      const stemCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(cfg.bend * 0.45, 1.2, cfg.bend * 0.2),
        new THREE.Vector3(cfg.bend * 0.25, 2.5, -cfg.bend * 0.15),
        new THREE.Vector3(0, 3.6, 0),
      ]);
      const stemGeo = new THREE.TubeGeometry(stemCurve, 20, 0.14, 10, false);
      const stem = new THREE.Mesh(stemGeo, this.mushroomStemMat);

      const cap = new THREE.Mesh(capGeo, this.mushroomCapMat);
      cap.position.set(0, 3.52, 0);
      cap.rotation.z = cfg.tilt;

      shroom.add(stem, cap);
      shroom.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
      shroom.scale.setScalar(cfg.scale);
      shroom.userData = { ...cfg, basePos: new THREE.Vector3(...cfg.pos) };
      this.mushroomGroup.add(shroom);
      this.mushrooms.push(shroom);
    });

    this.mushroomGroup.visible = false;
    this.scene.add(this.mushroomGroup);
  }

  // 3D WORLD 7: Swaying Weeping Willow Veil & Unfurling Fractal Fern Fronds
  _initWillowVeil() {
    this.willowGroup = new THREE.Group();
    this.willowStrands = [];
    this.fernFronds = [];

    // 1. 12 Cascading translucent weeping willow curtains hanging from above
    const curtainGeo = new THREE.PlaneGeometry(0.95, 12.5, 4, 22);
    for (let i = 0; i < 12; i++) {
      const mat = new THREE.ShaderMaterial({
        vertexShader: FLOW_RIBBON_VERTEX_SHADER,
        fragmentShader: FLOW_RIBBON_FRAGMENT_SHADER,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uPhase: { value: i * 0.92 },
          uSwayAmp: { value: 0.78 + (i % 3) * 0.22 },
          uSpeed: { value: 0.15 + (i % 4) * 0.02 },
          uAnchorTop: { value: 1.0 },
          uVeinsFreq: { value: 22.0 },
          uColorA: { value: new THREE.Color('#34d399') },
          uColorB: { value: new THREE.Color('#fde68a') },
          uOpacity: { value: 0.0 },
        },
      });
      const strand = new THREE.Mesh(curtainGeo, mat);
      const xPos = -11.5 + i * 1.95 + (Math.random() - 0.5) * 0.65;
      const yPos = 3.2 + (i % 3) * 0.8;
      const zPos = -4.5 - (i % 4) * 2.8;
      strand.position.set(xPos, yPos, zPos);
      strand.rotation.y = (Math.random() - 0.5) * 0.5;
      strand.scale.set(0.65 + (i % 3) * 0.25, 0.85 + (i % 4) * 0.18, 1);
      this.willowGroup.add(strand);
      this.willowStrands.push({ mesh: strand, mat });
    }

    // 2. 4 Unfurling 3D Fibonacci Spiral Fern Fronds framing the lower-left foreground
    this.fernMat = new THREE.ShaderMaterial({
      vertexShader: ETHEREAL_POLY_VERTEX_SHADER,
      fragmentShader: ETHEREAL_POLY_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uColorA: { value: new THREE.Color('#86efac') },
        uColorB: { value: new THREE.Color('#38bdf8') },
        uOpacity: { value: 0.0 },
      },
    });

    const frondConfigs = [
      { pos: [-6.8, -5.2, -3.0], rotZ: -0.35, scale: 1.15, phase: 0.0 },
      { pos: [-4.0, -5.8, -5.5], rotZ: -0.15, scale: 1.35, phase: 1.5 },
      { pos: [-8.5, -4.4, -7.0], rotZ: -0.55, scale: 1.0, phase: 3.1 },
      { pos: [0.5, -6.0, -7.8], rotZ: 0.22, scale: 1.1, phase: 4.4 },
    ];

    frondConfigs.forEach((cfg) => {
      const frondGroup = new THREE.Group();
      // Main curving fiddlehead fern spiral spine
      const pts = [];
      for (let k = 0; k <= 24; k++) {
        const u = k / 24;
        const spiralAngle = u * Math.PI * 2.65;
        const curlAmt = Math.pow(u, 2.2) * 1.45;
        const x = Math.sin(u * 1.4) * 1.6 + Math.cos(spiralAngle) * curlAmt * 0.45;
        const y = u * 5.6 + Math.sin(spiralAngle) * curlAmt * 0.42;
        const z = Math.sin(u * Math.PI) * 0.45;
        pts.push(new THREE.Vector3(x, y, z));
      }
      const spineCurve = new THREE.CatmullRomCurve3(pts);
      const spineMesh = new THREE.Mesh(new THREE.TubeGeometry(spineCurve, 32, 0.045, 6, false), this.fernMat);
      frondGroup.add(spineMesh);

      // Pair of delicate branching fern pinnae along the spine
      for (let k = 3; k < 20; k += 2) {
        const u = k / 24;
        const pt = spineCurve.getPoint(u);
        const leafLen = (1.0 - u * 0.72) * 1.15;
        for (const side of [-1, 1]) {
          const pinnaCurve = new THREE.CatmullRomCurve3([
            pt,
            new THREE.Vector3(pt.x + side * leafLen * 0.55, pt.y + 0.22, pt.z + 0.1),
            new THREE.Vector3(pt.x + side * leafLen, pt.y + 0.38, pt.z - 0.08),
          ]);
          const pinnaMesh = new THREE.Mesh(new THREE.TubeGeometry(pinnaCurve, 8, 0.024, 5, false), this.fernMat);
          frondGroup.add(pinnaMesh);
        }
      }

      frondGroup.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
      frondGroup.rotation.z = cfg.rotZ;
      frondGroup.scale.setScalar(cfg.scale);
      frondGroup.userData = { ...cfg };
      this.willowGroup.add(frondGroup);
      this.fernFronds.push(frondGroup);
    });

    this.willowGroup.visible = false;
    this.scene.add(this.willowGroup);
  }

  // 3D WORLD 8: Crystalline Icicle Sanctuary (hanging glass icicles + floating ice prism shards)
  _initIcicleSanctuary() {
    this.icicleGroup = new THREE.Group();
    this.icicles = [];
    this.icePrisms = [];

    this.iceCrystalMat = new THREE.ShaderMaterial({
      vertexShader: ICE_CRYSTAL_VERTEX_SHADER,
      fragmentShader: ICE_CRYSTAL_FRAGMENT_SHADER,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uColorA: { value: new THREE.Color('#bae6fd') },
        uColorB: { value: new THREE.Color('#c4b5fd') },
        uOpacity: { value: 0.0 },
      },
    });

    // 1. 18 Hanging faceted icicle stalactites along the upper frozen canopy
    const icicleGeo = new THREE.ConeGeometry(0.28, 3.6, 6, 1, false);
    for (let i = 0; i < 18; i++) {
      const icicle = new THREE.Mesh(icicleGeo, this.iceCrystalMat);
      icicle.rotation.x = Math.PI; // Point downward
      const lenScale = 0.55 + Math.random() * 1.25;
      const radScale = 0.45 + Math.random() * 0.75;
      icicle.scale.set(radScale, lenScale, radScale);
      const x = -11.5 + i * 1.32 + (Math.random() - 0.5) * 0.5;
      const y = 6.2 - lenScale * 0.9 + (Math.random() - 0.5) * 0.8;
      const z = -2.5 - (i % 4) * 2.6;
      icicle.position.set(x, y, z);
      icicle.userData = { baseY: y, phase: i * 0.85 };
      this.icicleGroup.add(icicle);
      this.icicles.push(icicle);
    }

    // 2. 14 Slowly rotating floating faceted crystal ice prisms drifting in & out of depth
    const prismGeo = new THREE.CylinderGeometry(0.02, 0.36, 1.45, 6);
    for (let i = 0; i < 14; i++) {
      const prism = new THREE.Group();
      const top = new THREE.Mesh(prismGeo, this.iceCrystalMat);
      top.position.y = 0.72;
      const bot = new THREE.Mesh(prismGeo, this.iceCrystalMat);
      bot.rotation.x = Math.PI;
      bot.position.y = -0.72;
      prism.add(top, bot);

      const basePos = new THREE.Vector3(
        -8.5 + (i % 7) * 2.3 + (Math.random() - 0.5) * 1.2,
        -2.8 + Math.random() * 5.2,
        -3.5 - Math.random() * 11
      );
      prism.position.copy(basePos);
      prism.scale.setScalar(0.45 + Math.random() * 0.65);
      prism.userData = {
        basePos,
        spinX: (Math.random() - 0.5) * 0.18,
        spinY: (Math.random() - 0.5) * 0.25,
        phase: Math.random() * Math.PI * 2,
      };
      this.icicleGroup.add(prism);
      this.icePrisms.push(prism);
    }

    this.icicleGroup.visible = false;
    this.scene.add(this.icicleGroup);
  }

  // 3D WORLD 9: Grand Tilted Spiral Galaxy (2-arm barred spiral cloud + luminous core + outer dust halo)
  _initSpiralGalaxy() {
    this.galaxyGroup = new THREE.Group();
    this.galaxyPivot = new THREE.Group();
    this.galaxyPivot.rotation.set(1.08, 0.16, -0.22);
    this.galaxyGroup.add(this.galaxyPivot);

    // 1. 2,000-star 2-arm logarithmic spiral particle cloud
    const starCount = 2000;
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);
    const coreCol = new THREE.Color('#fff4d6');
    const armColA = new THREE.Color('#7dd3fc');
    const armColB = new THREE.Color('#c084fc');
    const c = new THREE.Color();

    for (let i = 0; i < starCount; i++) {
      const arm = i % 2;
      const rNorm = Math.pow(Math.random(), 1.35);
      const r = 0.25 + rNorm * 6.4;
      const spiralTwist = r * 0.92;
      const armAngle = arm * Math.PI + spiralTwist;
      const spread = (0.18 + rNorm * 0.92) * (Math.random() - 0.5) * 1.45;
      const angle = armAngle + spread;
      const diskThickness = (1.0 - rNorm * 0.72) * (Math.random() - 0.5) * 0.62;

      positions[i * 3] = Math.cos(angle) * r;
      positions[i * 3 + 1] = diskThickness;
      positions[i * 3 + 2] = Math.sin(angle) * r;

      c.copy(coreCol).lerp(arm === 0 ? armColA : armColB, Math.min(1, rNorm * 1.15));
      const lum = 0.55 + Math.random() * 0.45;
      colors[i * 3] = c.r * lum;
      colors[i * 3 + 1] = c.g * lum;
      colors[i * 3 + 2] = c.b * lum;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    this.galaxyStarsMat = new THREE.PointsMaterial({
      map: this.glowTex,
      size: 0.24,
      sizeAttenuation: true,
      vertexColors: true,
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.galaxyStars = new THREE.Points(starGeo, this.galaxyStarsMat);
    this.galaxyPivot.add(this.galaxyStars);

    // 2. Translucent glowing oblate galactic core bulge
    const coreGeo = new THREE.SphereGeometry(1.15, 28, 22);
    coreGeo.scale(1.35, 0.48, 1.0);
    this.galaxyCoreMat = new THREE.ShaderMaterial({
      vertexShader: ICE_CRYSTAL_VERTEX_SHADER,
      fragmentShader: `
        precision highp float;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        uniform float uOpacity;
        void main() {
          vec3 n = normalize(vNormal);
          vec3 v = normalize(vViewPos);
          float facing = pow(max(abs(dot(n, v)), 0.0), 1.45);
          vec3 col = mix(uColorB, uColorA, facing) * (0.7 + 0.8 * facing);
          float alpha = clamp(facing * 0.78 * uOpacity, 0.0, 0.85);
          gl_FragColor = vec4(col, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uColorA: { value: new THREE.Color('#fff7d6') },
        uColorB: { value: new THREE.Color('#818cf8') },
        uOpacity: { value: 0.0 },
      },
    });
    this.galaxyCore = new THREE.Mesh(coreGeo, this.galaxyCoreMat);
    this.galaxyPivot.add(this.galaxyCore);

    // 3. Soft outer gossamer halo ring
    const haloGeo = new THREE.TorusGeometry(4.4, 0.04, 10, 84);
    haloGeo.rotateX(Math.PI / 2);
    this.galaxyHaloMat = new THREE.MeshBasicMaterial({
      color: 0xa5b4fc,
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.galaxyHalo = new THREE.Mesh(haloGeo, this.galaxyHaloMat);
    this.galaxyPivot.add(this.galaxyHalo);

    this.galaxyGroup.visible = false;
    this.scene.add(this.galaxyGroup);
  }

  // 3D WORLD 10: Luminous Sculpted Hearts (3 translucent ribbon-light & crystalline sculpted hearts with calm heartbeat)
  _initLuminousHearts() {
    this.heartsGroup = new THREE.Group();
    this.sculptedHearts = [];

    // Smooth parametric 3D sculptural heart curve (classic curve + gentle 3D z-undulation)
    const outerPts = [];
    const innerPts = [];
    const steps = 64;
    for (let i = 0; i < steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const hx = 16 * Math.pow(Math.sin(a), 3) * 0.095;
      const hy = (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * 0.095;
      const hz = Math.sin(a * 2) * 0.22;
      outerPts.push(new THREE.Vector3(hx, hy, hz));
      innerPts.push(new THREE.Vector3(hx * 0.68, hy * 0.68, -hz * 0.85));
    }
    const outerCurve = new THREE.CatmullRomCurve3(outerPts, true);
    const innerCurve = new THREE.CatmullRomCurve3(innerPts, true);
    const outerTubeGeo = new THREE.TubeGeometry(outerCurve, 96, 0.055, 10, true);
    const innerTubeGeo = new THREE.TubeGeometry(innerCurve, 76, 0.032, 8, true);

    // Beveled translucent crystalline inner heart core
    const heartShape = new THREE.Shape();
    for (let i = 0; i <= 48; i++) {
      const a = (i / 48) * Math.PI * 2;
      const sx = 16 * Math.pow(Math.sin(a), 3) * 0.052;
      const sy = (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * 0.052;
      if (i === 0) heartShape.moveTo(sx, sy);
      else heartShape.lineTo(sx, sy);
    }
    const coreGeo = new THREE.ExtrudeGeometry(heartShape, {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.14,
      bevelSize: 0.10,
      bevelSegments: 3,
      curveSegments: 16,
    });
    coreGeo.center();

    this.heartRibbonMat = new THREE.ShaderMaterial({
      vertexShader: ICE_CRYSTAL_VERTEX_SHADER,
      fragmentShader: ICE_CRYSTAL_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uColorA: { value: new THREE.Color('#fb7185') },
        uColorB: { value: new THREE.Color('#fbcfe8') },
        uOpacity: { value: 0.0 },
      },
    });

    this.heartCoreMat = new THREE.MeshPhysicalMaterial({
      color: 0xfb7185,
      emissive: 0xec4899,
      emissiveIntensity: 0.42,
      roughness: 0.14,
      metalness: 0.1,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const configs = [
      { basePos: new THREE.Vector3(-1.4, 0.35, -7.2), scale: 1.38, phase: 0.0, rotSpeed: 0.13 },
      { basePos: new THREE.Vector3(-5.8, 2.25, -11.5), scale: 0.78, phase: 2.1, rotSpeed: -0.16 },
      { basePos: new THREE.Vector3(2.8, -1.95, -13.0), scale: 0.66, phase: 4.3, rotSpeed: 0.11 },
    ];

    for (let i = 0; i < configs.length; i++) {
      const cfg = configs[i];
      const holder = new THREE.Group();
      const outerMesh = new THREE.Mesh(outerTubeGeo, this.heartRibbonMat);
      const innerMesh = new THREE.Mesh(innerTubeGeo, this.heartRibbonMat);
      innerMesh.rotation.y = 0.28;
      const coreMesh = new THREE.Mesh(coreGeo, this.heartCoreMat);
      holder.add(outerMesh, innerMesh, coreMesh);
      holder.position.copy(cfg.basePos);
      holder.scale.setScalar(cfg.scale);
      holder.userData = {
        basePos: cfg.basePos,
        baseScale: cfg.scale,
        phase: cfg.phase,
        rotSpeed: cfg.rotSpeed,
        innerMesh,
      };
      this.heartsGroup.add(holder);
      this.sculptedHearts.push(holder);
    }

    this.heartsGroup.visible = false;
    this.scene.add(this.heartsGroup);
  }

  // 3D WORLD 11: Real-Sky Circumpolar Star-Map Constellations (8 iconic astronomically recognizable
  // constellations turning naturally in a loose celestial wheel centered on Polaris / North Star)
  _initConstellations() {
    this.constellationGroup = new THREE.Group();
    // Single celestial-dome pivot centered on Polaris so all constellations turn naturally with the sky wheel
    this.constellationWheel = new THREE.Group();
    this.constellationGroup.add(this.constellationWheel);
    this.constellationItems = [];

    // Authentic stellar spectral tints (O/B sapphire-white, A pure white, F cream-gold, K amber-orange, M ruby-orange)
    const S_BLUE   = '#b8dcff';
    const S_WHITE  = '#f4f8ff';
    const S_CREAM  = '#fff3d6';
    const S_GOLD   = '#ffd28a';
    const S_ORANGE = '#ff9c63';
    const S_RUBY   = '#ff744d';
    const S_NEBULA = '#f5b8e8';

    // 8 real constellations arranged loosely around Polaris (0, 0) at varied organic radii (never a rigid circle
    // and never rows): Little Dipper anchors directly on Polaris; Big Dipper & Cassiopeia sit opposite across
    // the pole (with Dubhe & Merak perpetually pointing straight at Polaris!); outer constellations sweep wide arcs.
    // Each star entry: [x, y, z, size(magnitude), hexColor, flare(0..1)]
    const DEG = Math.PI / 180;
    const defs = [
      {
        // The Little Dipper (Ursa Minor — Polaris sits at exact rotational hub (0, 0) while the cup pivots around it!)
        name: 'Little Dipper',
        orbitRadius: 0.0,
        orbitAngle: 0.0,
        zOffset: 0.25,
        baseRotZ: 0.0,
        scale: 1.05,
        stars: [
          [ 0.00,  0.00, 0.14, 1.50, S_CREAM,  1.00], // 0: Polaris (radiant North Star hub!)
          [ 0.78, -0.22, 0.04, 0.66, S_BLUE,   0.14], // 1: Yildun
          [ 1.46, -0.58, 0.00, 0.68, S_CREAM,  0.16], // 2: Epsilon UMi
          [ 2.08, -0.92, -0.02, 0.68, S_WHITE, 0.16], // 3: Zeta UMi
          [ 2.26, -1.62, -0.04, 0.58, S_CREAM, 0.10], // 4: Eta UMi (faintest bowl corner)
          [ 3.02, -1.44, 0.02, 0.86, S_WHITE,  0.34], // 5: Pherkad
          [ 2.94, -0.64, 0.06, 1.14, S_ORANGE, 0.74], // 6: Kochab (warm orange Guardian of the Pole!)
        ],
        edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]],
      },
      {
        // The Big Dipper (Ursa Major — inner-mid arc; Merak -> Dubhe pointer stars aimed straight at Polaris!)
        name: 'Big Dipper',
        orbitRadius: 5.5,
        orbitAngle: 218 * DEG,
        zOffset: 0.45,
        baseRotZ: -0.68, // Locks Merak -> Dubhe pointer vector directly toward Polaris (0, 0)
        scale: 1.12,
        stars: [
          [-2.35,  0.30, 0.04, 1.12, S_BLUE,   0.68], // 0: Alkaid (handle tip)
          [-1.50,  0.68, 0.05, 1.06, S_WHITE,  0.58], // 1: Mizar (handle bend)
          [-0.74,  0.50, 0.07, 1.20, S_WHITE,  0.78], // 2: Alioth (brightest Big Dipper star)
          [-0.02,  0.14, 0.02, 0.74, S_WHITE,  0.18], // 3: Megrez (famously dimmer bowl join)
          [ 0.30, -0.78, 0.00, 0.96, S_WHITE,  0.44], // 4: Phecda (lower inner bowl)
          [ 1.52, -0.66, 0.03, 1.04, S_BLUE,   0.56], // 5: Merak (lower pointer star)
          [ 1.76,  0.36, 0.08, 1.24, S_GOLD,   0.84], // 6: Dubhe (warm golden upper pointer star!)
        ],
        edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]],
      },
      {
        // Cassiopeia (The Queen — directly opposite Big Dipper across Polaris, crisp asymmetric "W")
        name: 'Cassiopeia',
        orbitRadius: 5.1,
        orbitAngle: 44 * DEG,
        zOffset: -0.35,
        baseRotZ: -0.72,
        scale: 1.06,
        stars: [
          [-2.08,  0.38, 0.03, 1.02, S_CREAM,  0.55], // 0: Caph
          [-1.08, -0.52, 0.06, 1.14, S_GOLD,   0.72], // 1: Schedar (warm K0 giant)
          [ 0.02,  0.24, 0.05, 1.10, S_BLUE,   0.68], // 2: Gamma Cassiopeiae
          [ 0.98, -0.58, 0.02, 0.94, S_WHITE,  0.42], // 3: Ruchbah
          [ 2.12,  0.16, 0.00, 0.84, S_BLUE,   0.26], // 4: Segin
        ],
        edges: [[0, 1], [1, 2], [2, 3], [3, 4]],
      },
      {
        // Cygnus (The Northern Cross / Celestial Swan — soaring along upper-left mid-outer Milky Way arc)
        name: 'Cygnus',
        orbitRadius: 7.4,
        orbitAngle: 116 * DEG,
        zOffset: -0.65,
        baseRotZ: -0.42,
        scale: 1.08,
        stars: [
          [ 0.00,  2.02, 0.08, 1.38, S_WHITE,  0.96], // 0: Deneb (brilliant luminous tail star!)
          [ 0.00,  0.42, 0.05, 1.08, S_CREAM,  0.62], // 1: Sadr (central heart)
          [ 0.00, -1.78, 0.03, 0.94, S_GOLD,   0.46], // 2: Albireo (warm golden beak)
          [-1.24,  0.66, 0.04, 0.98, S_GOLD,   0.48], // 3: Gienah (inner left wing)
          [-2.28,  0.18, 0.00, 0.76, S_CREAM,  0.18], // 4: Zeta Cygni (outer left wing)
          [ 1.22,  0.72, 0.04, 0.94, S_BLUE,   0.42], // 5: Fawaris / Delta (inner right wing)
          [ 2.22,  0.36, 0.00, 0.74, S_CREAM,  0.16], // 6: Kappa Cygni (outer right wing)
        ],
        edges: [[0, 1], [1, 2], [4, 3], [3, 1], [1, 5], [5, 6]],
      },
      {
        // Leo (The Lion — iconic backwards "?" Sickle & triangle hindquarters on a loose wide western arc)
        name: 'Leo',
        orbitRadius: 8.7,
        orbitAngle: 168 * DEG,
        zOffset: 0.70,
        baseRotZ: 0.24,
        scale: 1.06,
        stars: [
          [-1.38, -0.58, 0.06, 1.34, S_BLUE,   0.92], // 0: Regulus (bright sapphire heart)
          [-1.44,  0.08, 0.02, 0.76, S_WHITE,  0.18], // 1: Eta Leonis
          [-1.12,  0.64, 0.04, 1.08, S_GOLD,   0.62], // 2: Algieba (golden-orange giant)
          [-1.32,  1.18, 0.00, 0.74, S_CREAM,  0.15], // 3: Adhafera
          [-1.76,  1.38, -0.02, 0.78, S_GOLD,  0.20], // 4: Rasalas
          [-2.08,  1.02, -0.04, 0.82, S_GOLD,  0.24], // 5: Algenubi
          [ 0.64,  0.54, 0.03, 0.92, S_WHITE,  0.40], // 6: Zosma
          [ 0.60, -0.44, -0.02, 0.78, S_WHITE, 0.20], // 7: Chertan
          [ 2.02, -0.06, 0.05, 1.14, S_BLUE,   0.72], // 8: Denebola (bright tail star)
        ],
        edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [2, 6], [0, 7], [6, 7], [6, 8], [7, 8]],
      },
      {
        // Scorpius (The Scorpion — wide southern outer arc with fiery red Antares & sweeping J-hook stinger)
        name: 'Scorpius',
        orbitRadius: 9.6,
        orbitAngle: 266 * DEG,
        zOffset: -0.45,
        baseRotZ: 0.16,
        scale: 1.08,
        stars: [
          [-1.66,  1.38, 0.02, 0.90, S_BLUE,   0.35], // 0: Graffias (Acrab)
          [-1.92,  0.80, 0.04, 0.96, S_BLUE,   0.45], // 1: Dschubba
          [-1.76,  0.22, 0.00, 0.78, S_BLUE,   0.20], // 2: Pi Scorpii
          [-1.12,  0.84, 0.03, 0.78, S_WHITE,  0.20], // 3: Sigma Scorpii (Alniyat)
          [-0.60,  0.62, 0.08, 1.46, S_RUBY,   1.00], // 4: Antares (fiery red supergiant heart!)
          [-0.26,  0.20, 0.02, 0.80, S_BLUE,   0.22], // 5: Tau Scorpii
          [ 0.10, -0.46, 0.00, 0.94, S_GOLD,   0.42], // 6: Epsilon Scorpii (Larawag)
          [ 0.50, -1.24, -0.02, 0.82, S_CREAM, 0.22], // 7: Zeta Scorpii
          [ 1.18, -1.44, 0.02, 1.00, S_CREAM,  0.52], // 8: Sargas
          [ 1.82, -1.04, 0.06, 1.26, S_BLUE,   0.85], // 9: Shaula (bright stinger!)
          [ 1.58, -0.82, 0.03, 0.86, S_BLUE,   0.30], // 10: Lesath
        ],
        edges: [[0, 3], [1, 3], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10]],
      },
      {
        // Orion (The Hunter — Betelgeuse, Bellatrix, crisp 3-star Belt, rosy Sword Nebula & Rigel!)
        name: 'Orion',
        orbitRadius: 8.5,
        orbitAngle: 314 * DEG,
        zOffset: 0.55,
        baseRotZ: -0.28,
        scale: 1.10,
        stars: [
          [-1.08,  1.56, 0.08, 1.44, S_RUBY,   1.00], // 0: Betelgeuse (fiery red-orange shoulder!)
          [ 0.98,  1.32, 0.04, 1.08, S_BLUE,   0.64], // 1: Bellatrix (blue-white shoulder)
          [-0.08,  2.02, 0.00, 0.74, S_BLUE,   0.18], // 2: Meissa (head)
          [-0.46, -0.10, 0.05, 1.06, S_BLUE,   0.60], // 3: Alnitak (left belt)
          [ 0.02,  0.02, 0.06, 1.16, S_BLUE,   0.74], // 4: Alnilam (bright center belt)
          [ 0.48,  0.14, 0.04, 0.98, S_BLUE,   0.48], // 5: Mintaka (right belt)
          [-0.90, -1.62, 0.03, 1.00, S_BLUE,   0.52], // 6: Saiph (left foot)
          [ 1.14, -1.52, 0.09, 1.46, S_BLUE,   1.00], // 7: Rigel (brilliant sapphire-white foot!)
          [-0.18, -0.60, 0.04, 0.82, S_NEBULA, 0.34], // 8: Orion Nebula (M42 soft rosy sword glow)
          [-0.14, -0.94, 0.02, 0.74, S_BLUE,   0.18], // 9: Hatysa (sword tip)
        ],
        edges: [[0, 2], [1, 2], [0, 1], [0, 3], [1, 5], [3, 4], [4, 5], [3, 6], [5, 7], [6, 7], [4, 8], [8, 9]],
      },
      {
        // Crux (The Southern Cross — jewel-like kite cross in the open eastern mid-outer pocket)
        name: 'Crux',
        orbitRadius: 7.7,
        orbitAngle: 358 * DEG,
        zOffset: -0.25,
        baseRotZ: -0.18,
        scale: 1.02,
        stars: [
          [ 0.08,  1.48, 0.06, 1.24, S_ORANGE, 0.84], // 0: Gacrux (warm red-orange top!)
          [-0.14, -1.48, 0.08, 1.38, S_BLUE,   0.96], // 1: Acrux (brilliant blue-white foot!)
          [ 1.06,  0.24, 0.06, 1.28, S_BLUE,   0.88], // 2: Mimosa (bright east arm)
          [-0.98,  0.44, 0.03, 0.94, S_BLUE,   0.42], // 3: Imai (west arm)
          [-0.48, -0.36, 0.01, 0.70, S_GOLD,   0.16], // 4: Ginan (Epsilon Crucis tucked inside!)
        ],
        edges: [[0, 1], [2, 3]],
      },
    ];

    const c = new THREE.Color();

    for (let d = 0; d < defs.length; d++) {
      const def = defs[d];
      const itemGroup = new THREE.Group();
      const linePositions = [];
      const lineProgress = [];
      const lineSeeds = [];
      const starPositions = [];
      const starSizes = [];
      const starColors = [];
      const starPhases = [];
      const starFlares = [];

      for (let s = 0; s < def.stars.length; s++) {
        const [sx, sy, sz, sSize, sHex, sFlare] = def.stars[s];
        starPositions.push(sx, sy, sz);
        starSizes.push(sSize);
        c.set(sHex);
        starColors.push(c.r, c.g, c.b);
        starPhases.push(d * 2.13 + s * 1.37);
        starFlares.push(sFlare);
      }
      for (let e = 0; e < def.edges.length; e++) {
        const [aIdx, bIdx] = def.edges[e];
        const pa = def.stars[aIdx];
        const pb = def.stars[bIdx];
        const seed = (d * 0.23 + e * 0.11) % 1.0;
        linePositions.push(pa[0], pa[1], pa[2], pb[0], pb[1], pb[2]);
        lineProgress.push(0.0, 1.0);
        lineSeeds.push(seed, seed);
      }

      const lineGeo = new THREE.BufferGeometry();
      lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
      lineGeo.setAttribute('aProgress', new THREE.Float32BufferAttribute(lineProgress, 1));
      lineGeo.setAttribute('aSeed', new THREE.Float32BufferAttribute(lineSeeds, 1));

      const lineMat = new THREE.ShaderMaterial({
        vertexShader: CONSTELLATION_LINE_VERTEX_SHADER,
        fragmentShader: CONSTELLATION_LINE_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uColorA: { value: new THREE.Color('#fef08a') },
          uColorB: { value: new THREE.Color('#7dd3fc') },
          uOpacity: { value: 0.0 },
        },
      });
      const lines = new THREE.LineSegments(lineGeo, lineMat);
      itemGroup.add(lines);

      const starGeo = new THREE.BufferGeometry();
      starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPositions, 3));
      starGeo.setAttribute('aSize', new THREE.Float32BufferAttribute(starSizes, 1));
      starGeo.setAttribute('aColor', new THREE.Float32BufferAttribute(starColors, 3));
      starGeo.setAttribute('aPhase', new THREE.Float32BufferAttribute(starPhases, 1));
      starGeo.setAttribute('aFlare', new THREE.Float32BufferAttribute(starFlares, 1));

      const starMat = new THREE.ShaderMaterial({
        vertexShader: CONSTELLATION_STAR_VERTEX_SHADER,
        fragmentShader: CONSTELLATION_STAR_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uPixelRatio: { value: this.renderer ? this.renderer.getPixelRatio() : 1.0 },
          uOpacity: { value: 0.0 },
        },
      });
      const stars = new THREE.Points(starGeo, starMat);
      itemGroup.add(stars);

      const lx = Math.cos(def.orbitAngle) * def.orbitRadius;
      const ly = Math.sin(def.orbitAngle) * def.orbitRadius;
      itemGroup.position.set(lx, ly, def.zOffset);
      itemGroup.rotation.z = def.baseRotZ;
      itemGroup.scale.setScalar(def.scale);
      this.constellationWheel.add(itemGroup);
      this.constellationItems.push({
        name: def.name,
        group: itemGroup,
        lineMat,
        starMat,
        localX: lx,
        localY: ly,
        zOffset: def.zOffset,
        orbitRadius: def.orbitRadius,
        phase: d * 1.45 + 0.6,
        curMoonDim: 1.0,
      });
    }

    // Subtle background celestial astrolabe arcs centered right on Polaris
    this.astrolabeMat = new THREE.MeshBasicMaterial({
      color: 0xbae6fd,
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.astrolabeRingA = new THREE.Mesh(new THREE.TorusGeometry(6.8, 0.015, 8, 96), this.astrolabeMat);
    this.astrolabeRingA.position.set(-2.2, 0.45, -13.5);
    this.astrolabeRingB = new THREE.Mesh(new THREE.TorusGeometry(4.8, 0.013, 8, 84), this.astrolabeMat);
    this.astrolabeRingB.position.set(-2.2, 0.45, -13.5);
    this.astrolabeRingB.rotation.set(0.58, 0.42, 0.2);
    this.constellationGroup.add(this.astrolabeRingA, this.astrolabeRingB);

    this.constellationGroup.visible = false;
    this.scene.add(this.constellationGroup);
  }

  // 3D WORLD 12: Solar Eclipse & Diamond Corona (dark velvety moon + sweeping plasma corona + orbiting diamond flare)
  _initSolarEclipse() {
    this.eclipseGroup = new THREE.Group();

    // 1. Procedural solar corona streamer & diamond-ring disc
    const coronaGeo = new THREE.PlaneGeometry(11.6, 11.6);
    this.eclipseCoronaMat = new THREE.ShaderMaterial({
      vertexShader: ECLIPSE_CORONA_VERTEX_SHADER,
      fragmentShader: ECLIPSE_CORONA_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uColorCore: { value: new THREE.Color('#fef3c7') },
        uColorHalo: { value: new THREE.Color('#f59e0b') },
        uOpacity: { value: 0.0 },
      },
    });
    this.eclipseCorona = new THREE.Mesh(coronaGeo, this.eclipseCoronaMat);
    this.eclipseGroup.add(this.eclipseCorona);

    // 2. Dark velvety eclipsing lunar disc (deep twilight matte sphere so silhouette feels tactile)
    const moonGeo = new THREE.SphereGeometry(1.75, 40, 32);
    this.eclipseMoonMat = new THREE.MeshStandardMaterial({
      color: 0x05070e,
      emissive: 0x070a14,
      emissiveIntensity: 0.35,
      roughness: 0.92,
      metalness: 0.08,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
    });
    this.eclipseMoon = new THREE.Mesh(moonGeo, this.eclipseMoonMat);
    this.eclipseMoon.position.z = 0.06;
    this.eclipseGroup.add(this.eclipseMoon);

    // 3. Delicate prominence limb ring
    const rimGeo = new THREE.TorusGeometry(1.77, 0.024, 10, 80);
    this.eclipseRimMat = new THREE.MeshBasicMaterial({
      color: 0xfde68a,
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.eclipseRim = new THREE.Mesh(rimGeo, this.eclipseRimMat);
    this.eclipseRim.position.z = 0.08;
    this.eclipseGroup.add(this.eclipseRim);

    this.eclipseGroup.visible = false;
    this.scene.add(this.eclipseGroup);
  }

  // 3D WORLD 13: Gliding Bioluminescent Manta Ray (1 hero + 1 distant companion sculpting diamond wings & whip tail)
  _initMantaRay() {
    this.mantaGroup = new THREE.Group();
    this.mantas = [];

    // Sculpt a subdivided PlaneGeometry into a graceful diamond-wing manta ray with cephalic fins & whip tail
    const geo = new THREE.PlaneGeometry(5.6, 4.4, 34, 24);
    geo.rotateX(-Math.PI / 2); // Lie flat in XZ plane (+z nose, -z tail, +-x wings)
    const pos = geo.attributes.position;

    for (let i = 0; i < pos.count; i++) {
      const u = pos.getX(i) / 2.8; // -1..1 across wingspan
      const v = pos.getZ(i) / 2.2; // -1 (tail tip) .. +1 (cephalic nose)
      const au = Math.abs(u);

      // Compute graceful tapered wingspan silhouette along body length v
      let spanProfile = 0.0;
      if (v > 0.45) {
        // Forward head & twin cephalic horn fins
        const headT = (v - 0.45) / 0.55;
        const horn = Math.exp(-Math.pow((au - 0.24) * 5.2, 2)) * 0.22 * (1.0 - headT * 0.3);
        spanProfile = Math.max(0.06, (1.0 - headT * 0.72) * 0.38 + horn);
      } else if (v > -0.32) {
        // Swept diamond pectoral wings peaking near v = 0.08
        const wingT = (v + 0.32) / 0.77; // 0..1 back-to-front of wings
        spanProfile = 0.14 + Math.pow(Math.sin(wingT * Math.PI), 0.72) * 0.88;
      } else {
        // Slender tapering body transitioning into delicate whip tail
        const tailT = Math.max(0, (v + 1.0) / 0.68); // 0 at tip .. 1 at wing root
        spanProfile = 0.014 + Math.pow(tailT, 2.35) * 0.16;
      }

      const nx = u * 2.85 * spanProfile;
      // Sweep outer wingtips gracefully backward
      const sweepZ = -Math.pow(au, 1.55) * 0.55 * (v > -0.35 ? 1.0 : 0.0);
      const nz = v * 2.45 + sweepZ;
      // Subtle organic dorsal arch across central body spine
      const bodyArch = Math.exp(-au * au * 4.5) * Math.max(0, 1.0 - Math.abs(v - 0.08) * 1.6) * 0.22;
      pos.setXYZ(i, nx, bodyArch, nz);
    }
    geo.computeVertexNormals();

    // Subtle dorsal bioluminescent spine filament curve
    const spinePts = [
      new THREE.Vector3(0, 0.24, 1.15),
      new THREE.Vector3(0, 0.27, 0.25),
      new THREE.Vector3(0, 0.14, -0.85),
      new THREE.Vector3(0, 0.02, -2.35),
    ];
    const spineGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(spinePts), 32, 0.026, 6, false);

    const configs = [
      { scale: 1.12, phase: 0.0, offset: new THREE.Vector3(-2.4,  0.9, -7.8), radiusX: 5.2, radiusY: 1.9, radiusZ: 3.6, speed: 0.12 },
      { scale: 0.68, phase: Math.PI, offset: new THREE.Vector3( 2.2, -1.5, -13.2), radiusX: 5.8, radiusY: 1.7, radiusZ: 3.2, speed: 0.095 },
    ];

    for (let i = 0; i < configs.length; i++) {
      const cfg = configs[i];
      const mat = new THREE.ShaderMaterial({
        vertexShader: MANTA_VERTEX_SHADER,
        fragmentShader: MANTA_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        uniforms: {
          uTime: { value: 0 },
          uPhase: { value: cfg.phase },
          uColorBody: { value: new THREE.Color('#0284c7') },
          uColorGlow: { value: new THREE.Color('#38bdf8') },
          uOpacity: { value: 0.0 },
        },
      });
      const spineMat = new THREE.MeshBasicMaterial({
        color: 0x7dd3fc,
        transparent: true,
        opacity: 0.0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      const holder = new THREE.Group();
      const bodyMesh = new THREE.Mesh(geo, mat);
      const spineMesh = new THREE.Mesh(spineGeo, spineMat);
      holder.add(bodyMesh, spineMesh);
      holder.scale.setScalar(cfg.scale);
      holder.userData = { cfg, mat, spineMat };
      this.mantaGroup.add(holder);
      this.mantas.push(holder);
    }

    this.mantaGroup.visible = false;
    this.scene.add(this.mantaGroup);
  }

  // 3D WORLD 14: Floating Champagne-Gold Musical Notes (single, dual & triple staff notes drifting aimlessly into a loose heart)
  _initMusicalNotes() {
    this.melodyGroup = new THREE.Group();
    this.melodyNotes = [];
    this.melodyLocalTime = 0;

    // 1. Procedural satin-brushed champagne-gold metallic albedo texture
    const goldCanvas = document.createElement('canvas');
    goldCanvas.width = 256;
    goldCanvas.height = 256;
    const gCtx = goldCanvas.getContext('2d');
    const gGrad = gCtx.createLinearGradient(0, 0, 256, 256);
    gGrad.addColorStop(0.0, '#fffaf0');
    gGrad.addColorStop(0.28, '#f6dfb2');
    gGrad.addColorStop(0.58, '#e6c27a');
    gGrad.addColorStop(0.84, '#f3d8a0');
    gGrad.addColorStop(1.0, '#d8ae62');
    gCtx.fillStyle = gGrad;
    gCtx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 2) {
      const sheen = 0.04 + 0.05 * Math.sin(y * 0.22);
      gCtx.fillStyle = `rgba(255, 250, 238, ${sheen})`;
      gCtx.fillRect(0, y, 256, 1);
    }
    const champagneTex = new THREE.CanvasTexture(goldCanvas);
    champagneTex.colorSpace = THREE.SRGBColorSpace;
    champagneTex.anisotropy = Math.min(4, this.renderer.capabilities.getMaxAnisotropy());
    champagneTex.needsUpdate = true;
    this._ownedTextures.push(champagneTex);

    // 2. Sculpted champagne-gold body material + luminous pearl-gold Fresnel rim glow
    this.noteGoldMat = new THREE.MeshStandardMaterial({
      map: champagneTex,
      color: 0xfbe9c7,
      emissive: 0xd9a857,
      emissiveIntensity: 0.44,
      roughness: 0.24,
      metalness: 0.68,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
    });

    this.noteGlowMat = new THREE.ShaderMaterial({
      vertexShader: FRESNEL_VERTEX_SHADER,
      fragmentShader: FRESNEL_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.FrontSide,
      uniforms: {
        uTime: { value: 0 },
        uPulse: { value: 1.0 },
        uColorA: { value: new THREE.Color('#fff4d6') },
        uColorB: { value: new THREE.Color('#e8be72') },
        uOpacity: { value: 0.0 },
        uPower: { value: 2.35 },
      },
    });

    // 3. Shared calligraphic 3D note primitives (oval notehead, slender stem, curved S-flag, beveled beam)
    const headGeo = new THREE.SphereGeometry(0.24, 18, 14);
    headGeo.scale(1.32, 0.90, 0.62);
    headGeo.rotateZ(0.36);

    const stemGeo = new THREE.CylinderGeometry(0.036, 0.042, 1.0, 10);

    // Sculpted sweeping calligraphic eighth-note flag (origin at top of stem)
    const flagShape = new THREE.Shape();
    flagShape.moveTo(0.0, 0.02);
    flagShape.bezierCurveTo(0.24, -0.06, 0.56, -0.28, 0.50, -0.66);
    flagShape.bezierCurveTo(0.46, -0.84, 0.34, -0.96, 0.22, -1.02);
    flagShape.bezierCurveTo(0.32, -0.84, 0.38, -0.66, 0.34, -0.48);
    flagShape.bezierCurveTo(0.29, -0.30, 0.14, -0.18, 0.0, -0.15);
    flagShape.closePath();

    const flagGeo = new THREE.ExtrudeGeometry(flagShape, {
      depth: 0.05,
      bevelEnabled: true,
      bevelThickness: 0.022,
      bevelSize: 0.018,
      bevelSegments: 2,
      curveSegments: 14,
    });
    flagGeo.translate(0, 0, -0.025);

    const beamUnitGeo = new THREE.BoxGeometry(1.0, 0.145, 0.095);

    // Helper: add a gold solid mesh + subtle luminous champagne-pearl Fresnel rim shell
    const addGoldPart = (parent, geo, px, py, pz, sx = 1, sy = 1, sz = 1, rz = 0) => {
      const solid = new THREE.Mesh(geo, this.noteGoldMat);
      solid.position.set(px, py, pz);
      solid.scale.set(sx, sy, sz);
      solid.rotation.z = rz;
      parent.add(solid);

      const rim = new THREE.Mesh(geo, this.noteGlowMat);
      rim.position.set(px, py, pz);
      rim.scale.set(sx * 1.07, sy * 1.07, sz * 1.12);
      rim.rotation.z = rz;
      parent.add(rim);
    };

    // Helper: connect a sequence of noteheads [{x, y}] with vertical stems and a slanted top beam (plus optional sub-beam)
    const buildBeamedPhrase = (heads, stemBaseLen, addSubBeam = false) => {
      const g = new THREE.Group();
      const first = heads[0];
      const last = heads[heads.length - 1];
      const slope = (last.y - first.y) / Math.max(Math.abs(last.x - first.x), 0.001);
      // Ensure every stem clears its notehead comfortably even on arched middle notes
      let topOffset = stemBaseLen;
      for (let i = 0; i < heads.length; i++) {
        const lineY = first.y + (heads[i].x - first.x) * slope + topOffset;
        const needed = heads[i].y + 0.88 - lineY;
        if (needed > 0) topOffset += needed;
      }

      const stemOffsetX = 0.255;
      const topPts = [];
      for (let i = 0; i < heads.length; i++) {
        const h = heads[i];
        addGoldPart(g, headGeo, h.x, h.y, 0);
        const sx = h.x + stemOffsetX;
        const topY = first.y + (h.x - first.x) * slope + topOffset;
        const stemH = Math.max(0.75, topY - h.y);
        addGoldPart(g, stemGeo, sx, h.y + stemH * 0.5, 0, 1, stemH, 1, 0);
        topPts.push({ x: sx, y: topY });
      }

      const pA = topPts[0];
      const pB = topPts[topPts.length - 1];
      const dx = pB.x - pA.x;
      const dy = pB.y - pA.y;
      const beamLen = Math.hypot(dx, dy) + 0.085;
      const beamAng = Math.atan2(dy, dx);
      const midX = (pA.x + pB.x) * 0.5;
      const midY = (pA.y + pB.y) * 0.5;

      addGoldPart(g, beamUnitGeo, midX, midY, 0, beamLen, 1.0, 1.0, beamAng);
      if (addSubBeam) {
        addGoldPart(g, beamUnitGeo, midX, midY - 0.22, 0, beamLen * 0.96, 0.72, 0.92, beamAng);
      }

      // Re-center group visually around its bounding midpoint so 3D rotation pivots cleanly
      const centerX = (first.x + last.x) * 0.5 + 0.08;
      const centerY = ((first.y + last.y) * 0.5 + midY) * 0.5;
      g.children.forEach((child) => {
        child.position.x -= centerX;
        child.position.y -= centerY;
      });
      return g;
    };

    // Helper: assemble one of 6 sculpted note styles (single quarter, single flagged eighth, dual up/down, triple up/arched)
    const buildNoteByStyle = (styleIdx) => {
      if (styleIdx === 0) {
        // Single Quarter Note
        const g = new THREE.Group();
        addGoldPart(g, headGeo, 0, -0.58, 0);
        addGoldPart(g, stemGeo, 0.255, 0.08, 0, 1, 1.32, 1, 0);
        return g;
      }
      if (styleIdx === 1) {
        // Single Flagged Eighth Note
        const g = new THREE.Group();
        addGoldPart(g, headGeo, -0.10, -0.60, 0);
        addGoldPart(g, stemGeo, 0.155, 0.08, 0, 1, 1.36, 1, 0);
        addGoldPart(g, flagGeo, 0.165, 0.74, 0, 1.04, 1.04, 1.0, 0);
        return g;
      }
      if (styleIdx === 2) {
        // Dual Beamed Notes (Rising)
        return buildBeamedPhrase([{ x: -0.44, y: -0.15 }, { x: 0.44, y: 0.16 }], 1.24, false);
      }
      if (styleIdx === 3) {
        // Dual Beamed Notes (Falling with double-bar sixteenth accent)
        return buildBeamedPhrase([{ x: -0.44, y: 0.16 }, { x: 0.44, y: -0.15 }], 1.28, true);
      }
      if (styleIdx === 4) {
        // Triple Beamed Staff Phrase (Ascending Triplet)
        return buildBeamedPhrase(
          [{ x: -0.76, y: -0.22 }, { x: 0.0, y: 0.02 }, { x: 0.76, y: 0.24 }],
          1.28,
          false
        );
      }
      // Style 5: Triple Beamed Staff Phrase (Lyrical Arch / Cadence)
      return buildBeamedPhrase(
        [{ x: -0.76, y: -0.16 }, { x: 0.0, y: 0.18 }, { x: 0.76, y: -0.06 }],
        1.26,
        true
      );
    };

    // 4. Create 20 well-spaced sculpted notes (balanced mix of single, dual & triple phrases)
    //    Each note owns a non-overlapping wide-stage wander cell AND a loose organic heart slot
    const count = 20;
    const styleSequence = [
      1, 2, 0, 4, 1, 3, 5, 0, 2, 1,
      4, 3, 1, 5, 0, 2, 4, 1, 3, 5,
    ];

    // Pre-assign shuffled stratified 5x4 wander grid slots so aimless floating uses the entire canvas cleanly
    const gridSlots = [];
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 5; col++) {
        gridSlots.push({ col, row });
      }
    }
    // Deterministic harmonious permutation so adjacent heart notes disperse to opposite regions of the canvas
    for (let i = 0; i < count; i++) {
      const styleIdx = styleSequence[i % styleSequence.length];
      const noteMesh = buildNoteByStyle(styleIdx);

      // Evenly distributed loose heart silhouette (offset slightly off the exact 0/PI pinch points for airy spacing)
      const heartTheta = ((i + 0.5) / count) * Math.PI * 2;
      const hxNorm = 16 * Math.pow(Math.sin(heartTheta), 3);
      const hyNorm = 13 * Math.cos(heartTheta) - 5 * Math.cos(2 * heartTheta)
        - 2 * Math.cos(3 * heartTheta) - Math.cos(4 * heartTheta);

      // Loose organic radial variation so the gathered heart feels poetic & airy rather than rigid
      const looseScale = 0.90 + 0.20 * (0.5 + 0.5 * Math.sin(i * 2.71 + 0.8));
      const heartX = hxNorm * 0.295 * looseScale + Math.sin(i * 4.13) * 0.34;
      const heartY = (hyNorm + 1.8) * 0.265 * looseScale + Math.cos(i * 3.17) * 0.30;
      const heartZ = -8.6 + Math.sin(i * 1.9 + 0.4) * 1.7;

      // Stratified wide-canvas wander home cell (permuted across canvas so heart blooms from all directions)
      const slot = gridSlots[(i * 7 + 3) % count];
      const wanderX = -9.0 + (slot.col / 4) * 16.2 + ((i % 2 === 0 ? 1 : -1) * 0.45);
      const wanderY = -3.7 + (slot.row / 3) * 7.2 + ((i % 3 === 0 ? 1 : -1) * 0.28);
      const wanderZ = -11.6 + (i % 5) * 1.35;

      const baseScale = (styleIdx >= 4
        ? (0.68 + (i % 3) * 0.08)
        : (styleIdx >= 2 ? (0.78 + (i % 3) * 0.09) : (0.86 + (i % 3) * 0.10))) * 0.85;

      noteMesh.scale.setScalar(baseScale);
      noteMesh.position.set(wanderX, wanderY, wanderZ);
      this.melodyGroup.add(noteMesh);

      this.melodyNotes.push({
        mesh: noteMesh,
        styleIdx,
        baseScale,
        wanderX,
        wanderY,
        wanderZ,
        heartX,
        heartY,
        heartZ,
        phase: i * 1.17 + 0.4,
        driftFreqX: 0.085 + (i % 5) * 0.016,
        driftFreqY: 0.095 + (i % 4) * 0.018,
        driftFreqZ: 0.062 + (i % 3) * 0.015,
        wanderSpinX: (i % 2 === 0 ? 1 : -1) * (0.09 + (i % 3) * 0.03),
        wanderSpinY: (i % 3 === 0 ? -1 : 1) * (0.14 + (i % 4) * 0.03),
        wanderTiltZ: (i % 2 === 0 ? 1 : -1) * (0.14 + (i % 3) * 0.06),
        gatherDelay: ((i * 5) % count) / count * 0.12 - 0.06,
      });
    }

    this.melodyGroup.visible = false;
    this.scene.add(this.melodyGroup);
  }

  // 3D WORLD 19: Schools of Glass Fish (18 translucent glass fish weaving calmly in a single InstancedMesh)
  _initGlassFish() {
    this.fishGroup = new THREE.Group();
    const count = 12;

    // Sculpt a graceful fusiform glass fish with flared dorsal & forked caudal tail fin (nose at +z, tail at -z)
    const geo = new THREE.SphereGeometry(0.45, 18, 12);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const zn = z / 0.45; // -1 (tail) .. +1 (nose)
      let nx = x * 0.34;
      let ny = y * 0.78;
      let nz = zn * 0.88;

      if (zn < -0.35) {
        // Taper into narrow caudal peduncle, then flare into forked tail fin
        const tailT = (-zn - 0.35) / 0.65; // 0..1
        const pinch = 1.0 - Math.sin(Math.min(tailT * 1.4, 1.0) * Math.PI) * 0.72;
        const flare = Math.pow(tailT, 2.2) * 1.25;
        nx *= Math.max(0.18, 1.0 - tailT * 0.75);
        ny = ny * (pinch + flare);
        nz -= tailT * 0.28;
      } else if (zn > 0.35) {
        // Smooth tapered snout
        const snoutT = (zn - 0.35) / 0.65;
        ny *= (1.0 - snoutT * 0.42);
      }
      // Subtle dorsal crest ridge
      if (y > 0.16 && zn > -0.3 && zn < 0.35) {
        ny += (1.0 - Math.abs(zn) * 2.5) * 0.16;
      }
      pos.setXYZ(i, nx, ny, nz);
    }
    geo.computeVertexNormals();

    // Stratified wide-canvas lanes so every fish glides in open water instead of bunching in one knot
    const seeds = new Float32Array(count);
    this.fishData = [];
    for (let i = 0; i < count; i++) {
      seeds[i] = Math.random();
      const row = i % 3;
      const col = Math.floor(i / 3);
      const fracX = (col / 3) * 2.0 - 1.0; // -1 .. +1 across 4 wide columns
      const fracY = (row - 1);              // -1, 0, +1 across 3 heights
      this.fishData.push({
        phaseOffset: (i / count) * Math.PI * 2.0,
        laneX: fracX * 5.0 + ((i % 2 === 0 ? 1 : -1) * 0.45),
        laneY: fracY * 2.65 + ((col % 2 === 0 ? 1 : -1) * 0.22),
        laneZ: -3.2 + (i % 4) * 2.2,
        scale: 0.74 + (i % 4) * 0.14,
        speedScale: 0.94 + (i % 3) * 0.04,
      });
    }
    geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1));

    this.fishMat = new THREE.ShaderMaterial({
      vertexShader: GLASS_FISH_VERTEX_SHADER,
      fragmentShader: GLASS_FISH_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uColorA: { value: new THREE.Color('#38bdf8') },
        uColorB: { value: new THREE.Color('#e0f2fe') },
        uOpacity: { value: 0.0 },
      },
    });

    this.fishMesh = new THREE.InstancedMesh(geo, this.fishMat, count);
    this.fishMesh.frustumCulled = false;
    this.fishGroup.add(this.fishMesh);

    this.fishGroup.visible = false;
    this.scene.add(this.fishGroup);
  }

  // 3D WORLD 16: Fluffy Dandelion Seed Stage Clock (luminous Fibonacci puffball orb + drifting feathery pappus seeds)
  _initDandelionClock() {
    this.dandelionGroup = new THREE.Group();
    const maxAniso = Math.min(4, this.renderer.capabilities.getMaxAnisotropy());

    // 1. Procedural Radial Feathery Pappus Crown CanvasTexture (gossamer star filaments + delicate halo)
    const pappusCanvas = document.createElement('canvas');
    pappusCanvas.width = 256;
    pappusCanvas.height = 256;
    const pCtx = pappusCanvas.getContext('2d');
    pCtx.clearRect(0, 0, 256, 256);

    const coreGlow = pCtx.createRadialGradient(128, 128, 2, 128, 128, 118);
    coreGlow.addColorStop(0.0, 'rgba(255, 252, 238, 0.92)');
    coreGlow.addColorStop(0.18, 'rgba(255, 250, 230, 0.45)');
    coreGlow.addColorStop(0.55, 'rgba(235, 246, 255, 0.14)');
    coreGlow.addColorStop(0.84, 'rgba(255, 252, 240, 0.18)');
    coreGlow.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
    pCtx.fillStyle = coreGlow;
    pCtx.fillRect(0, 0, 256, 256);

    const rayCount = 34;
    for (let i = 0; i < rayCount; i++) {
      const a = (i / rayCount) * Math.PI * 2 + (i % 2) * 0.04;
      const len = 84 + (i % 3) * 14 + Math.sin(i * 2.7) * 8;
      const ex = 128 + Math.cos(a) * len;
      const ey = 128 + Math.sin(a) * len;
      const rayGrad = pCtx.createLinearGradient(128, 128, ex, ey);
      rayGrad.addColorStop(0.0, 'rgba(255, 253, 240, 0.92)');
      rayGrad.addColorStop(0.65, 'rgba(248, 252, 255, 0.55)');
      rayGrad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
      pCtx.strokeStyle = rayGrad;
      pCtx.lineWidth = i % 2 === 0 ? 1.8 : 1.1;
      pCtx.beginPath();
      pCtx.moveTo(128, 128);
      pCtx.lineTo(ex, ey);
      pCtx.stroke();

      // Tiny feathery barbule wisps near filament outer third
      const bx = 128 + Math.cos(a) * (len * 0.66);
      const by = 128 + Math.sin(a) * (len * 0.66);
      pCtx.strokeStyle = 'rgba(255, 253, 244, 0.34)';
      pCtx.lineWidth = 0.9;
      pCtx.beginPath();
      pCtx.moveTo(bx, by);
      pCtx.lineTo(bx + Math.cos(a + 0.55) * 16, by + Math.sin(a + 0.55) * 16);
      pCtx.moveTo(bx, by);
      pCtx.lineTo(bx + Math.cos(a - 0.55) * 16, by + Math.sin(a - 0.55) * 16);
      pCtx.stroke();
    }
    const pappusTex = new THREE.CanvasTexture(pappusCanvas);
    pappusTex.colorSpace = THREE.SRGBColorSpace;
    pappusTex.anisotropy = maxAniso;
    pappusTex.needsUpdate = true;
    this._ownedTextures.push(pappusTex);

    // 2. Procedural Side-Profile Drifting Parachute Seed CanvasTexture (fluffy V-fan plume + slender stem + teardrop achene)
    const seedCanvas = document.createElement('canvas');
    seedCanvas.width = 256;
    seedCanvas.height = 384;
    const sCtx = seedCanvas.getContext('2d');
    sCtx.clearRect(0, 0, 256, 384);

    // Soft glowing mist around upper feathery parachute fan
    const fanGlow = sCtx.createRadialGradient(128, 108, 8, 128, 108, 118);
    fanGlow.addColorStop(0.0, 'rgba(255, 252, 236, 0.55)');
    fanGlow.addColorStop(0.55, 'rgba(236, 248, 255, 0.16)');
    fanGlow.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
    sCtx.fillStyle = fanGlow;
    sCtx.fillRect(0, 0, 256, 240);

    // Slender translucent beak/stalk rising from teardrop seed to pappus crown
    const stemGrad = sCtx.createLinearGradient(128, 326, 128, 134);
    stemGrad.addColorStop(0.0, 'rgba(253, 230, 138, 0.95)');
    stemGrad.addColorStop(0.5, 'rgba(255, 251, 235, 0.72)');
    stemGrad.addColorStop(1.0, 'rgba(255, 255, 255, 0.95)');
    sCtx.strokeStyle = stemGrad;
    sCtx.lineWidth = 3.2;
    sCtx.beginPath();
    sCtx.moveTo(128, 324);
    sCtx.lineTo(128, 136);
    sCtx.stroke();

    // Warm golden teardrop achene (seed kernel) at bottom
    sCtx.fillStyle = 'rgba(254, 240, 138, 0.95)';
    sCtx.shadowColor = 'rgba(253, 224, 71, 0.85)';
    sCtx.shadowBlur = 10;
    sCtx.beginPath();
    sCtx.moveTo(128, 314);
    sCtx.quadraticCurveTo(141, 336, 128, 360);
    sCtx.quadraticCurveTo(115, 336, 128, 314);
    sCtx.fill();
    sCtx.shadowBlur = 0;

    // 22 delicate upward-flared feathery parachute filaments radiating from (128, 138)
    for (let i = 0; i < 22; i++) {
      const f = (i / 21) * 2.0 - 1.0; // -1..1 fan sweep
      const ang = -Math.PI * 0.5 + f * 1.18;
      const len = 96 + (1.0 - Math.abs(f) * 0.32) * 26;
      const cx = 128 + Math.cos(ang) * (len * 0.55);
      const cy = 138 + Math.sin(ang) * (len * 0.55) - 10;
      const ex = 128 + Math.cos(ang) * len;
      const ey = 138 + Math.sin(ang) * len;

      const fGrad = sCtx.createLinearGradient(128, 138, ex, ey);
      fGrad.addColorStop(0.0, 'rgba(255, 253, 242, 0.92)');
      fGrad.addColorStop(0.68, 'rgba(244, 250, 255, 0.58)');
      fGrad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
      sCtx.strokeStyle = fGrad;
      sCtx.lineWidth = i % 2 === 0 ? 2.0 : 1.25;
      sCtx.beginPath();
      sCtx.moveTo(128, 138);
      sCtx.quadraticCurveTo(cx, cy, ex, ey);
      sCtx.stroke();
    }
    const seedProfileTex = new THREE.CanvasTexture(seedCanvas);
    seedProfileTex.colorSpace = THREE.SRGBColorSpace;
    seedProfileTex.anisotropy = maxAniso;
    seedProfileTex.needsUpdate = true;
    this._ownedTextures.push(seedProfileTex);

    // 3. Shared Dandelion Materials
    this.dandCoreMat = new THREE.ShaderMaterial({
      vertexShader: FRESNEL_VERTEX_SHADER,
      fragmentShader: FRESNEL_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPulse: { value: 0.35 },
        uColorA: { value: new THREE.Color('#fef3c7') },
        uColorB: { value: new THREE.Color('#e0f2fe') },
        uOpacity: { value: 0.0 },
        uPower: { value: 1.85 },
      },
    });
    this.dandAuraMat = new THREE.ShaderMaterial({
      vertexShader: FRESNEL_VERTEX_SHADER,
      fragmentShader: FRESNEL_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uPulse: { value: 0.2 },
        uColorA: { value: new THREE.Color('#fffbeb') },
        uColorB: { value: new THREE.Color('#bae6fd') },
        uOpacity: { value: 0.0 },
        uPower: { value: 2.6 },
      },
    });
    this.dandStalkMat = new THREE.LineBasicMaterial({
      color: 0xfef9e7,
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.dandAcheneMat = new THREE.MeshBasicMaterial({
      color: 0xfde68a,
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.dandFluffMat = new THREE.MeshBasicMaterial({
      map: pappusTex,
      color: 0xffffff,
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.dandDriftProfileMat = new THREE.MeshBasicMaterial({
      map: seedProfileTex,
      color: 0xffffff,
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.dandDriftCapMat = new THREE.MeshBasicMaterial({
      map: pappusTex,
      color: 0xffffff,
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    // Helper to build a composite sculptural Dandelion Clock puffball (stem + reflexed calyx + core + Fibonacci radial stalks + achenes + feathery fluff crowns)
    const buildPuffball = (seedCount, orbRadius, includeStem) => {
      const grp = new THREE.Group();

      // Domed luminous receptacle core
      const coreMesh = new THREE.Mesh(new THREE.IcosahedronGeometry(0.30, 2), this.dandCoreMat);
      grp.add(coreMesh);

      // Soft translucent outer fluff halo shell
      const auraMesh = new THREE.Mesh(new THREE.SphereGeometry(orbRadius * 1.12, 24, 18), this.dandAuraMat);
      grp.add(auraMesh);

      if (includeStem) {
        // Graceful curving hollow botanical stem descending from receptacle
        const stemCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(0.0, -0.22, 0.0),
          new THREE.Vector3(-0.18, -1.65, 0.08),
          new THREE.Vector3(-0.55, -3.55, -0.10),
          new THREE.Vector3(-1.10, -5.60, -0.25),
        ]);
        const stemMesh = new THREE.Mesh(new THREE.TubeGeometry(stemCurve, 28, 0.055, 8, false), this.dandCoreMat);
        grp.add(stemMesh);

        // Reflexed downward sepal calyx ring tucked beneath seedhead
        const calyxPts = [
          new THREE.Vector2(0.08, -0.20),
          new THREE.Vector2(0.28, -0.26),
          new THREE.Vector2(0.42, -0.44),
          new THREE.Vector2(0.32, -0.68),
          new THREE.Vector2(0.14, -0.56),
        ];
        const calyxMesh = new THREE.Mesh(new THREE.LatheGeometry(calyxPts, 14), this.dandCoreMat);
        grp.add(calyxMesh);
      }

      // Golden-angle Fibonacci sphere distribution (skip tiny bottom stem socket cone)
      const goldenAngle = Math.PI * (3.0 - Math.sqrt(5.0));
      const lineVerts = [];
      const acheneGeo = new THREE.ConeGeometry(0.032, 0.14, 5);
      const fluffGeo = new THREE.PlaneGeometry(0.68, 0.68);
      const acheneInst = new THREE.InstancedMesh(acheneGeo, this.dandAcheneMat, seedCount);
      const fluffInst = new THREE.InstancedMesh(fluffGeo, this.dandFluffMat, seedCount);

      const dir = new THREE.Vector3();
      const upVec = new THREE.Vector3(0, 1, 0);
      const zVec = new THREE.Vector3(0, 0, 1);
      const q = new THREE.Quaternion();
      const m = new THREE.Matrix4();
      const sVec = new THREE.Vector3();
      const pVec = new THREE.Vector3();

      let placed = 0;
      for (let i = 0; i < seedCount; i++) {
        const y = 1.0 - ((i + 0.5) / seedCount) * 1.84; // leaves delicate socket open at bottom
        const rSlice = Math.sqrt(Math.max(0, 1.0 - y * y));
        const theta = goldenAngle * i;
        dir.set(Math.cos(theta) * rSlice, y, Math.sin(theta) * rSlice).normalize();

        // Leave 2–3 airy natural "already blown away" gaps on the windward upper-right cheek
        const windGap = dir.x > 0.55 && dir.y > 0.25 && (i % 3 === 0);
        if (windGap) {
          sVec.set(0.0001, 0.0001, 0.0001);
          m.compose(pVec.set(0, 0, 0), q.identity(), sVec);
          acheneInst.setMatrixAt(placed, m);
          fluffInst.setMatrixAt(placed, m);
          placed += 1;
          continue;
        }

        const rInner = 0.26;
        const rOuter = orbRadius * (0.94 + (i % 5) * 0.025);
        lineVerts.push(
          dir.x * rInner, dir.y * rInner, dir.z * rInner,
          dir.x * rOuter, dir.y * rOuter, dir.z * rOuter
        );

        // Achene seed kernel nestled near receptacle
        pVec.copy(dir).multiplyScalar(0.36);
        q.setFromUnitVectors(upVec, dir);
        sVec.set(1, 1, 1);
        m.compose(pVec, q, sVec);
        acheneInst.setMatrixAt(placed, m);

        // Tangential feathery pappus crown disc perched at outer tip of stalk
        pVec.copy(dir).multiplyScalar(rOuter);
        q.setFromUnitVectors(zVec, dir);
        const fScale = 0.85 + (i % 4) * 0.11;
        sVec.set(fScale, fScale, fScale);
        m.compose(pVec, q, sVec);
        fluffInst.setMatrixAt(placed, m);

        placed += 1;
      }

      acheneInst.instanceMatrix.needsUpdate = true;
      fluffInst.instanceMatrix.needsUpdate = true;

      const stalkGeo = new THREE.BufferGeometry();
      stalkGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineVerts, 3));
      const stalks = new THREE.LineSegments(stalkGeo, this.dandStalkMat);

      grp.add(stalks, acheneInst, fluffInst);
      return grp;
    };

    this.dandelionHero = buildPuffball(108, 1.52, true);
    this.dandelionHero.scale.setScalar(1.12);

    this.dandelionEcho = buildPuffball(64, 1.32, true);
    this.dandelionEcho.scale.setScalar(0.54);

    // 4. 28 Free-Floating 3D Dandelion Parachute Seeds peeling off into the breeze
    // Build a 2-plane crossed vertical profile geometry (for true 3D silhouette from every angle)
    const buildCrossedProfileGeo = (w, h) => {
      const hw = w * 0.5;
      const hh = h * 0.5;
      const positions = new Float32Array([
        // Plane 1 (XY)
        -hw, -hh, 0,   hw, -hh, 0,   hw, hh, 0,
        -hw, -hh, 0,   hw,  hh, 0,  -hw, hh, 0,
        // Plane 2 (ZY, rotated 90 deg around Y)
        0, -hh, -hw,   0, -hh,  hw,  0, hh,  hw,
        0, -hh, -hw,   0,  hh,  hw,  0, hh, -hw,
      ]);
      const uvs = new Float32Array([
        0, 0,  1, 0,  1, 1,   0, 0,  1, 1,  0, 1,
        0, 0,  1, 0,  1, 1,   0, 0,  1, 1,  0, 1,
      ]);
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      g.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
      return g;
    };

    const driftCount = 28;
    const driftProfileGeo = buildCrossedProfileGeo(0.74, 1.12);
    const driftCapGeo = new THREE.PlaneGeometry(0.68, 0.68);
    driftCapGeo.rotateX(-Math.PI / 2);
    driftCapGeo.translate(0, 0.28, 0);

    this.dandDriftProfileMesh = new THREE.InstancedMesh(driftProfileGeo, this.dandDriftProfileMat, driftCount);
    this.dandDriftProfileMesh.frustumCulled = false;
    this.dandDriftCapMesh = new THREE.InstancedMesh(driftCapGeo, this.dandDriftCapMat, driftCount);
    this.dandDriftCapMesh.frustumCulled = false;

    this.dandSeeds = [];
    for (let i = 0; i < driftCount; i++) {
      this.dandSeeds.push({
        age: (i / driftCount), // staggered 0..1 lifecycle across the breeze stream
        speed: 0.036 + Math.random() * 0.028,
        driftX: 5.5 + Math.random() * 7.5,
        driftY: -1.4 + Math.random() * 4.8,
        driftZ: -2.2 + Math.random() * 5.2,
        launchAngle: -0.35 + Math.random() * 1.5,
        launchZ: (Math.random() - 0.5) * 1.2,
        swayFreq: 0.45 + Math.random() * 0.55,
        swayAmp: 0.35 + Math.random() * 0.55,
        spinSpeed: (Math.random() < 0.5 ? 1 : -1) * (0.18 + Math.random() * 0.25),
        scale: 0.52 + Math.random() * 0.64,
        phase: Math.random() * Math.PI * 2,
      });
    }

    this.dandelionGroup.add(
      this.dandelionHero,
      this.dandelionEcho,
      this.dandDriftProfileMesh,
      this.dandDriftCapMesh
    );
    this.dandelionGroup.visible = false;
    this.scene.add(this.dandelionGroup);
  }

  // 3D WORLD 18: Drifting Ribbed Seashells (mixed hinged fluted scallops, ribbed clams opening/closing & tumbling spiral conches)
  _initSeashells() {
    this.seashellGroup = new THREE.Group();
    this.seashellHeroes = [];
    const maxAniso = Math.min(4, this.renderer.capabilities.getMaxAnisotropy());

    // 1. Shared linear bump map for crisp sculpted radial ribs & concentric growth ridges
    const bCanvas = document.createElement('canvas');
    bCanvas.width = 512;
    bCanvas.height = 512;
    const bCtx = bCanvas.getContext('2d');
    bCtx.fillStyle = '#808080';
    bCtx.fillRect(0, 0, 512, 512);

    const ribCount = 15;
    for (let x = 0; x < 512; x += 2) {
      const u = x / 512;
      const rib = Math.cos(u * ribCount * Math.PI * 2);
      const fineStriation = Math.sin(u * ribCount * 6 * Math.PI * 2) * 0.25;
      const h = rib * 0.72 + fineStriation * 0.28;
      const bv = Math.max(0, Math.min(255, Math.floor(128 + h * 76)));
      bCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
      bCtx.fillRect(x, 0, 2, 512);
    }
    for (let y = 0; y < 512; y += 2) {
      const v = y / 512;
      const band = Math.sin(v * 34 * Math.PI) * 0.55 + Math.sin(v * 92 * Math.PI) * 0.30 + Math.sin(v * 11 * Math.PI) * 0.35;
      const majorRing = Math.pow(Math.max(0, Math.sin(v * 14 * Math.PI + 0.4)), 6.0);
      const ringBump = Math.max(0, Math.min(255, Math.floor(128 + band * 44 - majorRing * 54)));
      bCtx.fillStyle = `rgba(${ringBump},${ringBump},${ringBump}, 0.55)`;
      bCtx.fillRect(0, y, 512, 2);
    }
    const shellBumpTex = new THREE.CanvasTexture(bCanvas);
    shellBumpTex.wrapS = THREE.RepeatWrapping;
    shellBumpTex.wrapT = THREE.ClampToEdgeWrapping;
    shellBumpTex.needsUpdate = true;
    this._ownedTextures.push(shellBumpTex);

    // Helper: create rich, high-contrast natural coastal shell albedo texture (coral, tawny-sienna, mahogany-rose, abalone)
    const createShellAlbedoTex = (stops, grooveRgba, ringRgba, crestRgba, chevronTint = null) => {
      const sCanvas = document.createElement('canvas');
      sCanvas.width = 512;
      sCanvas.height = 512;
      const sCtx = sCanvas.getContext('2d');

      const baseGrad = sCtx.createLinearGradient(0, 0, 0, 512);
      baseGrad.addColorStop(0.0, stops[0]);
      baseGrad.addColorStop(0.35, stops[1]);
      baseGrad.addColorStop(0.72, stops[2]);
      baseGrad.addColorStop(1.0, stops[3]);
      sCtx.fillStyle = baseGrad;
      sCtx.fillRect(0, 0, 512, 512);

      // Rich radial flute shading (darker grooves & sunlit rib crests so intricate flutes stand out sharply)
      for (let x = 0; x < 512; x += 2) {
        const u = x / 512;
        const rib = Math.cos(u * ribCount * Math.PI * 2);
        const fine = Math.sin(u * ribCount * 6 * Math.PI * 2) * 0.24;
        const h = rib * 0.76 + fine * 0.24;
        if (h > 0) {
          sCtx.fillStyle = crestRgba(h * 0.30);
        } else {
          sCtx.fillStyle = grooveRgba(-h * 0.42);
        }
        sCtx.fillRect(x, 0, 2, 512);
      }

      // Organic concentric growth-ring color bands & natural shell mottling
      for (let y = 0; y < 512; y += 2) {
        const v = y / 512;
        const band = Math.sin(v * 32 * Math.PI) * 0.55 + Math.sin(v * 86 * Math.PI) * 0.28 + Math.sin(v * 11 * Math.PI) * 0.38;
        const majorRing = Math.pow(Math.max(0, Math.sin(v * 14 * Math.PI + 0.4)), 5.0);
        if (majorRing > 0.28) {
          sCtx.fillStyle = ringRgba(majorRing * 0.54);
          sCtx.fillRect(0, y, 512, 4);
        } else if (band > 0.12) {
          sCtx.fillStyle = crestRgba(band * 0.20);
          sCtx.fillRect(0, y, 512, 2);
        } else {
          sCtx.fillStyle = grooveRgba(-band * 0.24);
          sCtx.fillRect(0, y, 512, 2);
        }
      }

      // Optional natural tiger/chevron speckle bands (authentic coastal cockle & conch markings)
      if (chevronTint) {
        sCtx.strokeStyle = chevronTint;
        sCtx.lineWidth = 4.5;
        for (let row = 0; row < 9; row++) {
          const yBase = 48 + row * 50;
          sCtx.beginPath();
          for (let x = 0; x <= 512; x += 16) {
            const zig = ((x / 16) % 2 === 0 ? -10 : 10) + Math.sin(row * 1.9 + x * 0.04) * 5;
            if (x === 0) sCtx.moveTo(x, yBase + zig);
            else sCtx.lineTo(x, yBase + zig);
          }
          sCtx.stroke();
        }
      }

      const tex = new THREE.CanvasTexture(sCanvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      tex.anisotropy = maxAniso;
      tex.needsUpdate = true;
      this._ownedTextures.push(tex);
      return tex;
    };

    // 4 Authentic Natural Coastal Shell Finishes (Sunset Coral, Tawny Sienna, Mahogany Rose Conch, Abalone Sea-Lavender)
    const coralScallopTex = createShellAlbedoTex(
      ['#f7e2d0', '#e89b78', '#c96248', '#8f3828'],
      (a) => `rgba(92, 32, 22, ${a})`,
      (a) => `rgba(116, 40, 26, ${a})`,
      (a) => `rgba(255, 240, 224, ${a})`
    );
    const tawnyClamTex = createShellAlbedoTex(
      ['#f2dec2', '#d49d6a', '#a86234', '#6b381a'],
      (a) => `rgba(74, 38, 16, ${a})`,
      (a) => `rgba(88, 44, 18, ${a})`,
      (a) => `rgba(252, 236, 206, ${a})`,
      'rgba(96, 42, 16, 0.34)'
    );
    const roseConchTex = createShellAlbedoTex(
      ['#eed4c8', '#d08b7a', '#9e4c42', '#5c2424'],
      (a) => `rgba(68, 22, 24, ${a})`,
      (a) => `rgba(84, 30, 28, ${a})`,
      (a) => `rgba(252, 232, 222, ${a})`,
      'rgba(108, 44, 34, 0.28)'
    );

    // Authentic Tiger-Striped Chambered Nautilus Texture (warm ivory cream with burnt-sienna flame stripes along the spiral)
    const createNautilusTex = () => {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 512;
      const ctx = c.getContext('2d');
      const g = ctx.createLinearGradient(0, 0, 512, 0);
      g.addColorStop(0.0, '#d8b496');
      g.addColorStop(0.45, '#f2e0ca');
      g.addColorStop(0.85, '#f8efe2');
      g.addColorStop(1.0, '#fbf6ee');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 512, 512);

      // Flame-shaped burnt-sienna & mahogany tiger stripes sweeping across the outer spiral (u = x along spiral)
      for (let i = 0; i < 34; i++) {
        const x0 = (i / 34) * 512;
        const stripeW = 5 + (i % 3) * 2.5;
        ctx.beginPath();
        ctx.moveTo(x0, 0);
        for (let y = 0; y <= 512; y += 32) {
          const wave = Math.sin(y * 0.024 + i * 0.7) * 9.0;
          ctx.lineTo(x0 + wave + stripeW, y);
        }
        for (let y = 512; y >= 0; y -= 32) {
          const wave = Math.sin(y * 0.024 + i * 0.7) * 9.0;
          ctx.lineTo(x0 + wave - stripeW * 0.55, y);
        }
        ctx.closePath();
        const sg = ctx.createLinearGradient(0, 0, 0, 512);
        sg.addColorStop(0.0, 'rgba(138, 52, 24, 0.86)');
        sg.addColorStop(0.32, 'rgba(168, 72, 34, 0.78)');
        sg.addColorStop(0.62, 'rgba(182, 92, 48, 0.42)');
        sg.addColorStop(0.84, 'rgba(182, 92, 48, 0.08)');
        sg.addColorStop(1.0, 'rgba(248, 238, 224, 0.0)');
        ctx.fillStyle = sg;
        ctx.fill();
      }

      // Fine coastal growth lines along spiral length
      for (let x = 0; x < 512; x += 4) {
        ctx.fillStyle = x % 8 === 0 ? 'rgba(110, 58, 32, 0.14)' : 'rgba(255, 252, 246, 0.14)';
        ctx.fillRect(x, 0, 2, 512);
      }

      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.anisotropy = maxAniso;
      tex.needsUpdate = true;
      this._ownedTextures.push(tex);
      return tex;
    };
    const nautilusTigerTex = createNautilusTex();

    // 2. Procedural silky iridescent mother-of-pearl nacre interior texture
    const nCanvas = document.createElement('canvas');
    nCanvas.width = 256;
    nCanvas.height = 256;
    const nCtx = nCanvas.getContext('2d');
    const nGrad = nCtx.createLinearGradient(0, 0, 256, 256);
    nGrad.addColorStop(0.0, '#ffedd5');
    nGrad.addColorStop(0.28, '#fbcfe8');
    nGrad.addColorStop(0.56, '#bae6fd');
    nGrad.addColorStop(0.82, '#fde68a');
    nGrad.addColorStop(1.0, '#e9d5ff');
    nCtx.fillStyle = nGrad;
    nCtx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 3) {
      const shimmer = 0.08 + 0.08 * Math.sin(y * 0.16);
      nCtx.fillStyle = `rgba(255,255,255,${shimmer})`;
      nCtx.fillRect(0, y, 256, 2);
    }
    const shellNacreTex = new THREE.CanvasTexture(nCanvas);
    shellNacreTex.colorSpace = THREE.SRGBColorSpace;
    shellNacreTex.anisotropy = maxAniso;
    shellNacreTex.needsUpdate = true;
    this._ownedTextures.push(shellNacreTex);

    const makeOuterShellMat = (albedoTex, baseHex, doubleSided = false) => ({
      baseColor: new THREE.Color(baseHex),
      mat: new THREE.MeshStandardMaterial({
        map: albedoTex,
        bumpMap: shellBumpTex,
        bumpScale: 0.085,
        color: baseHex,
        emissive: 0x2c1e24,
        emissiveIntensity: 0.22,
        roughness: 0.42,
        metalness: 0.10,
        side: doubleSided ? THREE.DoubleSide : THREE.FrontSide,
        transparent: true,
        opacity: 0.0,
        depthWrite: false,
      }),
    });

    this.shellVariantMats = [
      makeOuterShellMat(coralScallopTex, '#f4d2c4', false),
      makeOuterShellMat(tawnyClamTex, '#ecd2b4', false),
      makeOuterShellMat(roseConchTex, '#e8c4b8', true),
      makeOuterShellMat(nautilusTigerTex, '#f4e4d2', false),
    ];

    this.shellInnerMat = new THREE.MeshStandardMaterial({
      map: shellNacreTex,
      color: 0xffeef4,
      emissive: 0xf9a8d4,
      emissiveIntensity: 0.30,
      roughness: 0.16,
      metalness: 0.36,
      side: THREE.BackSide,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
    });

    this.shellPearlMat = new THREE.MeshStandardMaterial({
      color: 0xfff7e6,
      emissive: 0xfde68a,
      emissiveIntensity: 0.62,
      roughness: 0.08,
      metalness: 0.28,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
    });

    // Species A: Sculpted Fluted Scallop Valve (hinge at origin, fan along +Y, convex outside at +Z)
    const buildScallopValveGeo = () => {
      const uSegs = 40;
      const vSegs = 22;
      const verts = [];
      const uvs = [];
      const indices = [];
      const maxAng = 1.24; // ~71 deg each side = 142 deg fan

      for (let j = 0; j <= vSegs; j++) {
        const v = j / vSegs; // 0 = umbo hinge, 1 = scalloped outer margin
        for (let i = 0; i <= uSegs; i++) {
          const u = i / uSegs;
          const ang = (u - 0.5) * 2.0 * maxAng;

          // Classic scallop profile with delicate hinge ears (auricles) near v < 0.22
          const fanOutline = 0.94 + 0.10 * Math.cos(ang * 1.15);
          const scallopWave = 0.042 * Math.cos(u * 15.0 * Math.PI * 2.0) * Math.pow(v, 1.4);
          let r = (0.04 + v * 1.18) * (fanOutline + scallopWave);

          // Small wing-like auricles right beside the hinge
          const earMask = Math.exp(-Math.pow((v - 0.12) / 0.10, 2.0)) * Math.pow(Math.abs(u - 0.5) * 2.0, 2.4);
          const x = Math.sin(ang) * r + Math.sign(ang || 1) * earMask * 0.24;
          const y = Math.cos(ang) * r;

          // Domed convex cup + 15 real 3D radial flutes + subtle concentric growth steps
          const dome = Math.sin(v * Math.PI * 0.92) * (0.28 + 0.08 * Math.cos(ang * 1.2)) * (1.0 - 0.35 * Math.pow(Math.abs(u - 0.5) * 2.0, 2.0));
          const flutes = Math.cos(u * 15.0 * Math.PI * 2.0) * 0.046 * Math.pow(v, 0.9) * (1.0 - earMask * 0.7);
          const growthRings = Math.sin(v * 24.0 * Math.PI) * 0.009 * v;
          const z = Math.max(0.0, dome + flutes + growthRings);

          verts.push(x, y, z);
          uvs.push(u, v);
        }
      }

      const row = uSegs + 1;
      for (let j = 0; j < vSegs; j++) {
        for (let i = 0; i < uSegs; i++) {
          const a = j * row + i;
          const b = j * row + (i + 1);
          const c = (j + 1) * row + (i + 1);
          const d = (j + 1) * row + i;
          // CCW winding: (+u = +X) x (+v = +Y) = +Z outward normal
          indices.push(a, b, d, b, c, d);
        }
      }

      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      g.setIndex(indices);
      g.computeVertexNormals();
      return g;
    };

    // Species B: Deeper-Cupped Ribbed Cockle / Heart Clam Valve (hinge at origin, convex outside at +Z)
    const buildClamValveGeo = () => {
      const uSegs = 36;
      const vSegs = 22;
      const verts = [];
      const uvs = [];
      const indices = [];
      const maxAng = 1.38;

      for (let j = 0; j <= vSegs; j++) {
        const v = j / vSegs;
        for (let i = 0; i <= uSegs; i++) {
          const u = i / uSegs;
          const ang = (u - 0.5) * 2.0 * maxAng;
          const edgeShape = 0.88 + 0.16 * Math.cos(ang * 0.95);
          const r = (0.04 + Math.pow(v, 0.92) * 1.06) * edgeShape;
          const x = Math.sin(ang) * r * 1.08;
          const y = Math.cos(ang) * r * 0.96;

          // Plumper, heart-like dome with 18 softer radial ribs & pronounced concentric growth bands
          const dome = Math.sin(Math.pow(v, 0.78) * Math.PI * 0.96) * 0.42 * (0.68 + 0.32 * Math.cos(ang * 1.1));
          const ribs = Math.cos(u * 18.0 * Math.PI * 2.0) * 0.024 * Math.pow(v, 0.85);
          const bands = Math.sin(v * 18.0 * Math.PI) * 0.015 * v;
          const z = Math.max(0.0, dome + ribs + bands);

          verts.push(x, y, z);
          uvs.push(u, v);
        }
      }

      const row = uSegs + 1;
      for (let j = 0; j < vSegs; j++) {
        for (let i = 0; i < uSegs; i++) {
          const a = j * row + i;
          const b = j * row + (i + 1);
          const c = (j + 1) * row + (i + 1);
          const d = (j + 1) * row + i;
          indices.push(a, b, d, b, c, d);
        }
      }

      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      g.setIndex(indices);
      g.computeVertexNormals();
      return g;
    };

    // Species C: Sculpted Spiral Ribbed Auger / Whelk Conch Shell (4.4 whorls tapering to spire point)
    const buildSpiralConchGeo = () => {
      const uSegs = 92; // along spiral length
      const vSegs = 16; // around whorl tube
      const maxTurns = 4.35;
      const verts = [];
      const uvs = [];
      const indices = [];

      for (let i = 0; i <= uSegs; i++) {
        const u = i / uSegs; // 0 = sharp spire apex, 1 = wide aperture lip
        const theta = u * maxTurns * Math.PI * 2.0;
        const axisY = -1.05 + u * 2.05;
        const coilR = 0.02 + Math.pow(u, 1.45) * 0.44;
        const tubeR = 0.018 + Math.pow(u, 1.50) * 0.40;
        // Slight flared aperture lip at very end
        const flare = u > 0.88 ? 1.0 + Math.pow((u - 0.88) / 0.12, 2.0) * 0.28 : 1.0;

        const cx = Math.cos(theta) * coilR;
        const cz = Math.sin(theta) * coilR;
        const rx = Math.cos(theta);
        const rz = Math.sin(theta);

        // Sculpted axial growth ribs around each whorl
        const axialRib = 1.0 + 0.095 * Math.sin(theta * 8.0) * Math.pow(u, 0.5);

        for (let j = 0; j <= vSegs; j++) {
          const v = j / vSegs;
          const phi = v * Math.PI * 2.0;
          const spiralCord = 1.0 + 0.055 * Math.sin(phi * 5.0);
          const rr = tubeR * flare * axialRib * spiralCord;

          const px = cx + rx * Math.cos(phi) * rr;
          const py = axisY + Math.sin(phi) * rr * 0.88;
          const pz = cz + rz * Math.cos(phi) * rr;

          verts.push(px, py, pz);
          uvs.push(v, u);
        }
      }

      const row = vSegs + 1;
      for (let i = 0; i < uSegs; i++) {
        for (let j = 0; j < vSegs; j++) {
          const a = i * row + j;
          const b = (i + 1) * row + j;
          const c = (i + 1) * row + (j + 1);
          const d = i * row + (j + 1);
          // Outward CCW winding around the spiral tube
          indices.push(a, d, b, b, d, c);
        }
      }

      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      g.setIndex(indices);
      g.computeVertexNormals();
      return g;
    };

    // Species D: Sculpted Chambered Nautilus Shell (smooth logarithmic spiral matching our coastal shell aesthetic)
    const buildNautilusShellGeo = () => {
      const a = 0.036;
      const b = 0.195;
      const uSegs = 88;
      const vSegs = 24;
      const maxTheta = Math.PI * 5.65;
      const verts = [];
      const uvs = [];
      const indices = [];

      for (let i = 0; i <= uSegs; i++) {
        const u = i / uSegs;
        const theta = u * maxTheta;
        const rCenter = a * Math.exp(b * theta);
        const tubeR = rCenter * 0.58;
        const cx = Math.cos(theta) * rCenter;
        const cy = Math.sin(theta) * rCenter;
        const rx = Math.cos(theta);
        const ry = Math.sin(theta);

        for (let j = 0; j <= vSegs; j++) {
          const v = j / vSegs;
          const phi = v * Math.PI * 2.0;
          const cosP = Math.cos(phi);
          const sinP = Math.sin(phi);
          const px = cx + rx * (cosP * tubeR);
          const py = cy + ry * (cosP * tubeR);
          const pz = sinP * tubeR * 0.72;
          verts.push(px, py, pz);
          uvs.push(u, v);
        }
      }

      const row = vSegs + 1;
      for (let i = 0; i < uSegs; i++) {
        for (let j = 0; j < vSegs; j++) {
          const aIdx = i * row + j;
          const bIdx = (i + 1) * row + j;
          const cIdx = (i + 1) * row + (j + 1);
          const dIdx = i * row + (j + 1);
          // Outward CCW winding around the logarithmic spiral whorl
          indices.push(aIdx, bIdx, dIdx, bIdx, cIdx, dIdx);
        }
      }

      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      g.setIndex(indices);
      g.computeVertexNormals();
      return g;
    };

    const scallopGeo = buildScallopValveGeo();
    const clamGeo = buildClamValveGeo();
    const conchGeo = buildSpiralConchGeo();
    const nautilusGeo = buildNautilusShellGeo();
    const pearlGeo = new THREE.SphereGeometry(0.115, 14, 12);

    // Helper: Assemble a hinged bivalve (upper + lower valve pivoting cleanly around hinge X-axis + inner pearl)
    const createBivalve = (valveGeo, outerMat, hasPearl) => {
      const root = new THREE.Group();

      const topHinge = new THREE.Group();
      const topOuter = new THREE.Mesh(valveGeo, outerMat);
      const topInner = new THREE.Mesh(valveGeo, this.shellInnerMat);
      topHinge.add(topOuter, topInner);

      const botHinge = new THREE.Group();
      const botWrap = new THREE.Group();
      botWrap.rotation.y = Math.PI; // Flips convex outside to -Z and concave nacre inside to +Z while preserving +Y fan
      const botOuter = new THREE.Mesh(valveGeo, outerMat);
      const botInner = new THREE.Mesh(valveGeo, this.shellInnerMat);
      botWrap.add(botOuter, botInner);
      botHinge.add(botWrap);

      // Center visual pivot slightly forward along the fan so spin/flip looks balanced around the shell's center of mass
      topHinge.position.y = -0.52;
      botHinge.position.y = -0.52;
      root.add(topHinge, botHinge);

      if (hasPearl) {
        const pearl = new THREE.Mesh(pearlGeo, this.shellPearlMat);
        pearl.position.set(0, -0.10, 0);
        root.add(pearl);
      }

      return { root, topHinge, botHinge };
    };

    const createConch = (outerMat) => {
      const root = new THREE.Group();
      const mesh = new THREE.Mesh(conchGeo, outerMat);
      root.add(mesh);
      return { root, topHinge: null, botHinge: null };
    };

    const createNautilus = (outerMat) => {
      const root = new THREE.Group();
      const outerMesh = new THREE.Mesh(nautilusGeo, outerMat);
      const innerMesh = new THREE.Mesh(nautilusGeo, this.shellInnerMat);
      root.add(outerMesh, innerMesh);
      return { root, topHinge: null, botHinge: null };
    };

    // 4 Widely Separated Sculpted Coastal Seashell Species in 4 distinct quadrants (Sunset-Coral Scallop,
    // Tawny-Sienna Cockle Clam, Mahogany-Rose Spiral Conch & Tiger-Striped Chambered Nautilus)
    const heroSpecs = [
      { kind: 'scallop',  matIdx: 0, scale: 1.76, ox: -5.45, oy:  2.15, oz:  0.65, phase: 0.0, spinX:  0.07, spinY:  0.15, spinZ:  0.04, breatheFreq: 0.30, maxOpen: 0.68 },
      { kind: 'clam',     matIdx: 1, scale: 1.66, ox:  4.65, oy: -2.05, oz: -0.75, phase: 1.8, spinX:  0.08, spinY: -0.13, spinZ:  0.05, breatheFreq: 0.26, maxOpen: 0.62 },
      { kind: 'conch',    matIdx: 2, scale: 1.78, ox: -4.15, oy: -2.25, oz: -1.35, phase: 3.5, spinX:  0.06, spinY:  0.17, spinZ: -0.07, breatheFreq: 0.0,  maxOpen: 0.0  },
      { kind: 'nautilus', matIdx: 3, scale: 1.48, ox:  2.35, oy:  2.05, oz: -0.55, phase: 5.1, spinX: -0.06, spinY: -0.14, spinZ:  0.05, breatheFreq: 0.0,  maxOpen: 0.0  },
    ];
    for (let i = 0; i < heroSpecs.length; i++) {
      const sp = heroSpecs[i];
      const outerMat = this.shellVariantMats[sp.matIdx].mat;
      const built = sp.kind === 'scallop'
        ? createBivalve(scallopGeo, outerMat, true)
        : sp.kind === 'clam'
          ? createBivalve(clamGeo, outerMat, true)
          : sp.kind === 'conch'
            ? createConch(outerMat)
            : createNautilus(outerMat);
      built.root.scale.setScalar(sp.scale);
      this.seashellGroup.add(built.root);
      this.seashellHeroes.push({ ...built, ...sp });
    }

    this.seashellGroup.visible = false;
    this.scene.add(this.seashellGroup);
  }

  // 3D WORLD 19: Woodland Autumn (sculpted 3D maple leaves, oak & birch leaves, and capped acorns
  // in natural burnished autumn colors softly tinted by the active palette across wide non-overlapping lanes)
  _initWoodlandAutumn() {
    this.woodlandGroup = new THREE.Group();
    const maxAniso = Math.min(4, this.renderer.capabilities.getMaxAnisotropy());

    // Helper: create procedural veined autumn leaf CanvasTexture (palmate for maple, pinnate for oak/birch)
    const createLeafTexture = (baseHex, edgeHex, veinHex, palmate) => {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 256;
      const ctx = c.getContext('2d');

      // Rich radial/linear autumn pigment blend with warm mottling
      const bg = ctx.createRadialGradient(128, 178, 14, 128, 120, 155);
      bg.addColorStop(0.0, baseHex);
      bg.addColorStop(0.68, baseHex);
      bg.addColorStop(1.0, edgeHex);
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 256, 256);

      // Subtle sun-dappled autumnal color mottling
      for (let i = 0; i < 42; i++) {
        const px = ((i * 73) % 240) + 8;
        const py = ((i * 137) % 240) + 8;
        const r = 14 + (i % 5) * 7;
        const g = ctx.createRadialGradient(px, py, 2, px, py, r);
        g.addColorStop(0, i % 2 === 0 ? 'rgba(255, 226, 140, 0.16)' : 'rgba(92, 24, 8, 0.16)');
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(px - r, py - r, r * 2, r * 2);
      }

      // Crisp botanical venation
      ctx.strokeStyle = veinHex;
      ctx.lineCap = 'round';
      if (palmate) {
        const rays = [
          { x: 128, y: 18, w: 3.4 },
          { x: 42, y: 84, w: 2.8 },
          { x: 214, y: 84, w: 2.8 },
          { x: 34, y: 174, w: 2.2 },
          { x: 222, y: 174, w: 2.2 },
        ];
        for (let i = 0; i < rays.length; i++) {
          const ray = rays[i];
          ctx.lineWidth = ray.w;
          ctx.beginPath();
          ctx.moveTo(128, 224);
          ctx.lineTo(ray.x, ray.y);
          ctx.stroke();

          // Fine branching lateral veins off each palmate rib
          ctx.lineWidth = 1.25;
          for (let k = 1; k <= 4; k++) {
            const frac = k * 0.20;
            const bx = 128 + (ray.x - 128) * frac;
            const by = 224 + (ray.y - 224) * frac;
            const dx = (ray.x - 128) * 0.16;
            const dy = (ray.y - 224) * 0.16;
            ctx.beginPath();
            ctx.moveTo(bx, by);
            ctx.lineTo(bx - dy * 0.85 + dx * 0.55, by + dx * 0.85 + dy * 0.55);
            ctx.moveTo(bx, by);
            ctx.lineTo(bx + dy * 0.85 + dx * 0.55, by - dx * 0.85 + dy * 0.55);
            ctx.stroke();
          }
        }
      } else {
        // Central midrib + graceful pinnate branching veins
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(128, 236);
        ctx.lineTo(128, 20);
        ctx.stroke();

        ctx.lineWidth = 1.65;
        for (let k = 0; k < 7; k++) {
          const y0 = 208 - k * 26;
          const span = 78 * Math.sin(((k + 1) / 8) * Math.PI);
          ctx.beginPath();
          ctx.moveTo(128, y0);
          ctx.quadraticCurveTo(128 - span * 0.55, y0 - 10, 128 - span, y0 - 26);
          ctx.moveTo(128, y0);
          ctx.quadraticCurveTo(128 + span * 0.55, y0 - 10, 128 + span, y0 - 26);
          ctx.stroke();
        }
      }

      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAniso;
      tex.needsUpdate = true;
      this._ownedTextures.push(tex);
      return tex;
    };

    // Helper: create procedural acorn nut-grain & cross-hatched cupule cap CanvasTextures
    const createAcornNutTex = () => {
      const c = document.createElement('canvas');
      c.width = 128;
      c.height = 128;
      const ctx = c.getContext('2d');
      const g = ctx.createLinearGradient(0, 0, 0, 128);
      g.addColorStop(0.0, '#6b2f10');
      g.addColorStop(0.42, '#92400e');
      g.addColorStop(0.85, '#78350f');
      g.addColorStop(1.0, '#451a03');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 128, 128);
      // Subtle vertical oak-nut luster striations
      for (let i = 0; i < 36; i++) {
        const x = (i / 36) * 128;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 224, 178, 0.10)' : 'rgba(38, 14, 4, 0.14)';
        ctx.fillRect(x, 0, 2, 128);
      }
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAniso;
      tex.needsUpdate = true;
      this._ownedTextures.push(tex);
      return tex;
    };

    const createAcornCapTex = () => {
      const c = document.createElement('canvas');
      c.width = 128;
      c.height = 128;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#4a2511';
      ctx.fillRect(0, 0, 128, 128);
      // Tactile diamond-scale cupule weave
      ctx.strokeStyle = 'rgba(20, 8, 2, 0.65)';
      ctx.lineWidth = 2.0;
      for (let y = -128; y < 256; y += 14) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(128, y + 96);
        ctx.moveTo(128, y);
        ctx.lineTo(0, y + 96);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(180, 118, 68, 0.24)';
      for (let row = 0; row < 12; row++) {
        for (let col = 0; col < 12; col++) {
          const cx = col * 11 + (row % 2) * 5.5;
          const cy = row * 11;
          ctx.beginPath();
          ctx.arc(cx, cy, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.anisotropy = maxAniso;
      tex.needsUpdate = true;
      this._ownedTextures.push(tex);
      return tex;
    };

    // Helper: normalize planar ShapeGeometry UVs to [0,1] and add organic 3D leaf camber/wind-cupping
    const sculptCurvedLeafGeo = (shape, cupAmp = 0.095, archAmp = 0.08) => {
      const geo = new THREE.ShapeGeometry(shape, 10);
      geo.computeBoundingBox();
      const bb = geo.boundingBox;
      const sx = Math.max(bb.max.x - bb.min.x, 0.001);
      const sy = Math.max(bb.max.y - bb.min.y, 0.001);
      const pos = geo.attributes.position;
      const uvs = new Float32Array(pos.count * 2);
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const u = (x - bb.min.x) / sx;
        const v = (y - bb.min.y) / sy;
        uvs[i * 2] = u;
        uvs[i * 2 + 1] = v;
        const nx = (u - 0.5) * 2.0;
        const ny = v;
        const z = Math.sin(ny * Math.PI) * archAmp
          - (nx * nx) * cupAmp
          + Math.sin(nx * 4.2 + ny * 2.4) * 0.025;
        pos.setZ(i, z);
      }
      geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
      geo.computeVertexNormals();
      return geo;
    };

    // Species A: Authentic 5-Lobed Sugar Maple Leaf silhouette
    const buildMapleLeafGeo = () => {
      const s = new THREE.Shape();
      s.moveTo(0.0, 0.0);
      // Right lower lobe
      s.lineTo(0.24, 0.02);
      s.lineTo(0.50, -0.05);
      s.lineTo(0.38, 0.12);
      s.lineTo(0.64, 0.24);
      s.lineTo(0.42, 0.30);
      s.lineTo(0.32, 0.34);
      // Right main lateral lobe
      s.lineTo(0.62, 0.44);
      s.lineTo(0.56, 0.56);
      s.lineTo(0.84, 0.72);
      s.lineTo(0.58, 0.76);
      s.lineTo(0.62, 0.90);
      s.lineTo(0.34, 0.80);
      s.lineTo(0.25, 0.74);
      // Center tall crown lobe
      s.lineTo(0.36, 1.04);
      s.lineTo(0.20, 1.02);
      s.lineTo(0.24, 1.24);
      s.lineTo(0.10, 1.18);
      s.lineTo(0.0, 1.44);
      // Mirror left half symmetrically
      s.lineTo(-0.10, 1.18);
      s.lineTo(-0.24, 1.24);
      s.lineTo(-0.20, 1.02);
      s.lineTo(-0.36, 1.04);
      s.lineTo(-0.25, 0.74);
      s.lineTo(-0.34, 0.80);
      s.lineTo(-0.62, 0.90);
      s.lineTo(-0.58, 0.76);
      s.lineTo(-0.84, 0.72);
      s.lineTo(-0.56, 0.56);
      s.lineTo(-0.62, 0.44);
      s.lineTo(-0.32, 0.34);
      s.lineTo(-0.42, 0.30);
      s.lineTo(-0.64, 0.24);
      s.lineTo(-0.38, 0.12);
      s.lineTo(-0.50, -0.05);
      s.lineTo(-0.24, 0.02);
      s.closePath();
      return sculptCurvedLeafGeo(s, 0.10, 0.09);
    };

    // Species B: Deeply Scalloped Autumn Oak Leaf silhouette
    const buildOakLeafGeo = () => {
      const s = new THREE.Shape();
      s.moveTo(0.0, 0.0);
      s.bezierCurveTo(0.18, 0.06, 0.32, 0.14, 0.28, 0.24);
      s.bezierCurveTo(0.22, 0.30, 0.15, 0.34, 0.20, 0.40);
      s.bezierCurveTo(0.38, 0.44, 0.52, 0.54, 0.44, 0.66);
      s.bezierCurveTo(0.36, 0.72, 0.20, 0.72, 0.24, 0.80);
      s.bezierCurveTo(0.44, 0.86, 0.54, 0.98, 0.42, 1.10);
      s.bezierCurveTo(0.34, 1.16, 0.18, 1.14, 0.20, 1.22);
      s.bezierCurveTo(0.30, 1.32, 0.18, 1.48, 0.0, 1.52);
      // Left mirror
      s.bezierCurveTo(-0.18, 1.48, -0.30, 1.32, -0.20, 1.22);
      s.bezierCurveTo(-0.18, 1.14, -0.34, 1.16, -0.42, 1.10);
      s.bezierCurveTo(-0.54, 0.98, -0.44, 0.86, -0.24, 0.80);
      s.bezierCurveTo(-0.20, 0.72, -0.36, 0.72, -0.44, 0.66);
      s.bezierCurveTo(-0.52, 0.54, -0.38, 0.44, -0.20, 0.40);
      s.bezierCurveTo(-0.15, 0.34, -0.22, 0.30, -0.28, 0.24);
      s.bezierCurveTo(-0.32, 0.14, -0.18, 0.06, 0.0, 0.0);
      return sculptCurvedLeafGeo(s, 0.085, 0.08);
    };

    // Species C: Graceful Tapered Golden Birch Leaf silhouette
    const buildBirchLeafGeo = () => {
      const s = new THREE.Shape();
      s.moveTo(0.0, 0.0);
      s.bezierCurveTo(0.34, 0.08, 0.54, 0.36, 0.44, 0.68);
      s.bezierCurveTo(0.36, 0.96, 0.16, 1.22, 0.0, 1.42);
      s.bezierCurveTo(-0.16, 1.22, -0.36, 0.96, -0.44, 0.68);
      s.bezierCurveTo(-0.54, 0.36, -0.34, 0.08, 0.0, 0.0);
      return sculptCurvedLeafGeo(s, 0.075, 0.07);
    };

    // Curved slender botanical petiole stem for leaves
    const petioleCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.0, 0.05, 0.0),
      new THREE.Vector3(0.03, -0.16, -0.02),
      new THREE.Vector3(0.09, -0.36, -0.05),
    ]);
    const petioleGeo = new THREE.TubeGeometry(petioleCurve, 10, 0.018, 6, false);

    // Sculpted 3D Acorn Lathe Geometries (smooth pointed nut + wider textured cupule cap + curved twig)
    const nutPts = [
      new THREE.Vector2(0.001, -0.50), // sharp bottom nib
      new THREE.Vector2(0.055, -0.44),
      new THREE.Vector2(0.18, -0.32),
      new THREE.Vector2(0.29, -0.10),
      new THREE.Vector2(0.31, 0.12),
      new THREE.Vector2(0.27, 0.28),
      new THREE.Vector2(0.001, 0.30),
    ];
    const acornNutGeo = new THREE.LatheGeometry(nutPts, 24);

    const capPts = [
      new THREE.Vector2(0.325, 0.08),
      new THREE.Vector2(0.355, 0.16),
      new THREE.Vector2(0.345, 0.27),
      new THREE.Vector2(0.285, 0.37),
      new THREE.Vector2(0.16, 0.44),
      new THREE.Vector2(0.045, 0.47),
      new THREE.Vector2(0.001, 0.47),
    ];
    const acornCapGeo = new THREE.LatheGeometry(capPts, 24);

    const acornTwigCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.0, 0.45, 0.0),
      new THREE.Vector3(0.02, 0.58, 0.01),
      new THREE.Vector3(0.08, 0.72, -0.02),
    ]);
    const acornTwigGeo = new THREE.TubeGeometry(acornTwigCurve, 8, 0.028, 6, false);

    const mapleGeo = buildMapleLeafGeo();
    const oakGeo = buildOakLeafGeo();
    const birchGeo = buildBirchLeafGeo();

    // Rich natural autumn textures & shared materials (burnished amber, crimson, russet, golden ochre, oak brown)
    const mapleCrimsonTex = createLeafTexture('#c8281c', '#7c1212', 'rgba(255, 206, 128, 0.58)', true);
    const mapleAmberTex = createLeafTexture('#e07b16', '#9a2f08', 'rgba(255, 232, 165, 0.62)', true);
    const oakRussetTex = createLeafTexture('#b54714', '#6d2409', 'rgba(248, 198, 130, 0.52)', false);
    const birchGoldTex = createLeafTexture('#d89c14', '#9a5b0c', 'rgba(255, 244, 186, 0.58)', false);
    const acornNutTex = createAcornNutTex();
    const acornCapTex = createAcornCapTex();

    this.woodlandLeafMats = [
      {
        baseHex: new THREE.Color('#dc3826'),
        emissiveHex: new THREE.Color('#991b1b'),
        mat: new THREE.MeshStandardMaterial({
          map: mapleCrimsonTex,
          color: 0xdc3826,
          emissive: 0x991b1b,
          emissiveIntensity: 0.30,
          roughness: 0.44,
          metalness: 0.06,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.0,
          depthWrite: false,
        }),
      },
      {
        baseHex: new THREE.Color('#ea8c1e'),
        emissiveHex: new THREE.Color('#b45309'),
        mat: new THREE.MeshStandardMaterial({
          map: mapleAmberTex,
          color: 0xea8c1e,
          emissive: 0xb45309,
          emissiveIntensity: 0.32,
          roughness: 0.42,
          metalness: 0.08,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.0,
          depthWrite: false,
        }),
      },
      {
        baseHex: new THREE.Color('#c25018'),
        emissiveHex: new THREE.Color('#7c2d12'),
        mat: new THREE.MeshStandardMaterial({
          map: oakRussetTex,
          color: 0xc25018,
          emissive: 0x7c2d12,
          emissiveIntensity: 0.28,
          roughness: 0.48,
          metalness: 0.05,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.0,
          depthWrite: false,
        }),
      },
      {
        baseHex: new THREE.Color('#e0a61c'),
        emissiveHex: new THREE.Color('#a16207'),
        mat: new THREE.MeshStandardMaterial({
          map: birchGoldTex,
          color: 0xe0a61c,
          emissive: 0xa16207,
          emissiveIntensity: 0.30,
          roughness: 0.40,
          metalness: 0.08,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.0,
          depthWrite: false,
        }),
      },
    ];

    this.woodlandStemMat = new THREE.MeshStandardMaterial({
      color: 0x5c2e14,
      emissive: 0x2b1206,
      emissiveIntensity: 0.20,
      roughness: 0.78,
      metalness: 0.04,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
    });

    this.acornNutMat = new THREE.MeshStandardMaterial({
      map: acornNutTex,
      color: 0xa85520,
      emissive: 0x451a03,
      emissiveIntensity: 0.24,
      roughness: 0.24,
      metalness: 0.10,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
    });

    this.acornCapMat = new THREE.MeshStandardMaterial({
      map: acornCapTex,
      color: 0x6b3a1e,
      emissive: 0x271005,
      emissiveIntensity: 0.20,
      roughness: 0.84,
      metalness: 0.02,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
    });

    // 12 Free-wandering woodland elements (5 Maple, 2 Oak, 2 Birch, 3 Capped Acorns) with varied sizes,
    // random initial orientations & organic non-gridded scatter across the full canvas
    const woodlandSpecs = [
      { kind: 'maple', matIdx: 0, scale: 1.18 },
      { kind: 'acorn', matIdx: 0, scale: 0.94 },
      { kind: 'birch', matIdx: 3, scale: 0.84 },
      { kind: 'maple', matIdx: 1, scale: 0.92 },
      { kind: 'oak',   matIdx: 2, scale: 1.14 },
      { kind: 'maple', matIdx: 1, scale: 1.24 },
      { kind: 'acorn', matIdx: 0, scale: 1.10 },
      { kind: 'birch', matIdx: 3, scale: 1.06 },
      { kind: 'acorn', matIdx: 0, scale: 0.82 },
      { kind: 'maple', matIdx: 0, scale: 0.80 },
      { kind: 'oak',   matIdx: 2, scale: 0.96 },
      { kind: 'maple', matIdx: 1, scale: 1.08 },
    ];

    this.woodlandItems = [];
    for (let i = 0; i < woodlandSpecs.length; i++) {
      const cfg = woodlandSpecs[i];
      const root = new THREE.Group();

      if (cfg.kind === 'acorn') {
        const nut = new THREE.Mesh(acornNutGeo, this.acornNutMat);
        const cap = new THREE.Mesh(acornCapGeo, this.acornCapMat);
        const twig = new THREE.Mesh(acornTwigGeo, this.woodlandStemMat);
        root.add(nut, cap, twig);
      } else {
        const leafGeo = cfg.kind === 'maple' ? mapleGeo : (cfg.kind === 'oak' ? oakGeo : birchGeo);
        const blade = new THREE.Mesh(leafGeo, this.woodlandLeafMats[cfg.matIdx].mat);
        blade.position.y = -0.52;
        const stem = new THREE.Mesh(petioleGeo, this.woodlandStemMat);
        stem.position.y = -0.52;
        root.add(blade, stem);
      }

      root.scale.setScalar(cfg.scale);
      this.woodlandGroup.add(root);

      // Organic non-gridded starting scatter (rejection-spaced so nothing starts overlapping)
      let sx = (Math.random() - 0.5) * 14.0;
      let sy = (Math.random() - 0.5) * 7.2;
      for (let attempt = 0; attempt < 24; attempt++) {
        let ok = true;
        for (let j = 0; j < this.woodlandItems.length; j++) {
          if (Math.hypot(sx - this.woodlandItems[j].x, sy - this.woodlandItems[j].y) < 2.35) {
            ok = false;
            break;
          }
        }
        if (ok) break;
        sx = (Math.random() - 0.5) * 14.4;
        sy = (Math.random() - 0.5) * 7.4;
      }

      const isAcorn = cfg.kind === 'acorn';
      const dirAng = Math.random() * Math.PI * 2;
      const speed = isAcorn ? (0.20 + Math.random() * 0.14) : (0.24 + Math.random() * 0.18);
      this.woodlandItems.push({
        root,
        isAcorn,
        x: sx,
        y: sy,
        z: (Math.random() - 0.5) * 2.6,
        vx: Math.cos(dirAng) * speed,
        vy: Math.sin(dirAng) * speed,
        speed,
        baseScale: cfg.scale,
        radius: 1.18 * cfg.scale,
        baseAngleZ: (Math.random() - 0.5) * Math.PI * 1.6,
        phase: Math.random() * Math.PI * 2,
        wanderFreq: 0.14 + Math.random() * 0.14,
        spinX: (Math.random() < 0.5 ? 1 : -1) * (isAcorn ? 0.12 : 0.18),
        spinY: (Math.random() < 0.5 ? 1 : -1) * (isAcorn ? 0.18 : 0.24),
        spinZ: (Math.random() < 0.5 ? 1 : -1) * (isAcorn ? 0.08 : 0.14),
      });
    }

    this.woodlandGroup.visible = false;
    this.scene.add(this.woodlandGroup);
  }

  // 3D WORLD 20: Paper-Thin Translucent Playing Cards (8 flat glass A/K/Q/J cards wandering freely
  // at varied sizes & angles with occasional weightless flat flips and zero card back)
  _initPlayingCards() {
    this.arcanaGroup = new THREE.Group();
    const maxAniso = Math.min(4, this.renderer.capabilities.getMaxAnisotropy());

    // Paper-thin flat rounded-rectangle outline & single flat card plane (zero 3D slab thickness)
    const cardW = 1.24;
    const cardH = 1.78;
    const cardR = 0.12;
    const makeRoundedRectShape = (w, h, r) => {
      const hw = w * 0.5;
      const hh = h * 0.5;
      const s = new THREE.Shape();
      s.moveTo(-hw + r, -hh);
      s.lineTo(hw - r, -hh);
      s.quadraticCurveTo(hw, -hh, hw, -hh + r);
      s.lineTo(hw, hh - r);
      s.quadraticCurveTo(hw, hh, hw - r, hh);
      s.lineTo(-hw + r, hh);
      s.quadraticCurveTo(-hw, hh, -hw, hh - r);
      s.lineTo(-hw, -hh + r);
      s.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
      return s;
    };

    const rimShape = makeRoundedRectShape(cardW, cardH, cardR);
    const rimPts2D = rimShape.getSpacedPoints(56);
    const rimPts3D = rimPts2D.map((pt) => new THREE.Vector3(pt.x, pt.y, 0.0));
    const rimLineGeo = new THREE.BufferGeometry().setFromPoints(rimPts3D);

    const facePlaneGeo = new THREE.PlaneGeometry(cardW, cardH);

    // Crisp vector Bezier suit renderer (Hearts, Diamonds, Spades, Clubs — identical on every OS/browser)
    const drawSuitPath = (ctx, suit, cx, cy, size) => {
      ctx.beginPath();
      if (suit === 'hearts') {
        const topY = cy - size * 0.24;
        ctx.moveTo(cx, cy + size * 0.62);
        ctx.bezierCurveTo(cx - size * 0.12, cy + size * 0.42, cx - size * 0.62, cy + size * 0.12, cx - size * 0.62, topY);
        ctx.bezierCurveTo(cx - size * 0.62, cy - size * 0.66, cx - size * 0.08, cy - size * 0.66, cx, cy - size * 0.28);
        ctx.bezierCurveTo(cx + size * 0.08, cy - size * 0.66, cx + size * 0.62, cy - size * 0.66, cx + size * 0.62, topY);
        ctx.bezierCurveTo(cx + size * 0.62, cy + size * 0.12, cx + size * 0.12, cy + size * 0.42, cx, cy + size * 0.62);
        ctx.closePath();
      } else if (suit === 'diamonds') {
        ctx.moveTo(cx, cy - size * 0.66);
        ctx.quadraticCurveTo(cx + size * 0.24, cy - size * 0.22, cx + size * 0.56, cy);
        ctx.quadraticCurveTo(cx + size * 0.24, cy + size * 0.22, cx, cy + size * 0.66);
        ctx.quadraticCurveTo(cx - size * 0.24, cy + size * 0.22, cx - size * 0.56, cy);
        ctx.quadraticCurveTo(cx - size * 0.24, cy - size * 0.22, cx, cy - size * 0.66);
        ctx.closePath();
      } else if (suit === 'spades') {
        // Inverted heart blade + tapered royal stem base
        ctx.moveTo(cx, cy - size * 0.66);
        ctx.bezierCurveTo(cx + size * 0.14, cy - size * 0.42, cx + size * 0.60, cy - size * 0.10, cx + size * 0.60, cy + size * 0.18);
        ctx.bezierCurveTo(cx + size * 0.60, cy + size * 0.46, cx + size * 0.18, cy + size * 0.48, cx + size * 0.09, cy + size * 0.26);
        ctx.quadraticCurveTo(cx + size * 0.12, cy + size * 0.48, cx + size * 0.26, cy + size * 0.64);
        ctx.lineTo(cx - size * 0.26, cy + size * 0.64);
        ctx.quadraticCurveTo(cx - size * 0.12, cy + size * 0.48, cx - size * 0.09, cy + size * 0.26);
        ctx.bezierCurveTo(cx - size * 0.18, cy + size * 0.48, cx - size * 0.60, cy + size * 0.46, cx - size * 0.60, cy + size * 0.18);
        ctx.bezierCurveTo(cx - size * 0.60, cy - size * 0.10, cx - size * 0.14, cy - size * 0.42, cx, cy - size * 0.66);
        ctx.closePath();
      } else {
        // Clubs: 3 sculpted trefoil lobes + tapered royal base
        const r = size * 0.285;
        ctx.arc(cx, cy - size * 0.28, r, 0, Math.PI * 2);
        ctx.moveTo(cx - size * 0.30 + r, cy + size * 0.10);
        ctx.arc(cx - size * 0.30, cy + size * 0.10, r, 0, Math.PI * 2);
        ctx.moveTo(cx + size * 0.30 + r, cy + size * 0.10);
        ctx.arc(cx + size * 0.30, cy + size * 0.10, r, 0, Math.PI * 2);
        ctx.moveTo(cx, cy + size * 0.06);
        ctx.lineTo(cx + size * 0.24, cy + size * 0.64);
        ctx.lineTo(cx - size * 0.24, cy + size * 0.64);
        ctx.closePath();
      }
    };

    const fillSuitStyled = (ctx, suit, cx, cy, size, isRed, isHero) => {
      ctx.save();
      drawSuitPath(ctx, suit, cx, cy, size);
      const grad = ctx.createLinearGradient(cx - size * 0.5, cy - size * 0.6, cx + size * 0.5, cy + size * 0.6);
      if (isRed) {
        grad.addColorStop(0.0, 'rgba(255, 72, 102, 0.90)');
        grad.addColorStop(0.5, 'rgba(220, 24, 62, 0.86)');
        grad.addColorStop(1.0, 'rgba(154, 14, 42, 0.90)');
      } else {
        grad.addColorStop(0.0, 'rgba(42, 48, 64, 0.90)');
        grad.addColorStop(0.5, 'rgba(14, 17, 26, 0.92)');
        grad.addColorStop(1.0, 'rgba(4, 6, 10, 0.94)');
      }
      ctx.fillStyle = grad;
      ctx.fill();

      // Luminous rim outline so both crimson & obsidian suits stay jewel-crisp over dark or bright backdrops
      ctx.lineWidth = isHero ? 3.2 : 1.6;
      ctx.strokeStyle = isRed
        ? 'rgba(255, 214, 220, 0.72)'
        : 'rgba(248, 230, 188, 0.88)';
      ctx.stroke();

      // Subtle glossy specular crescent glint on the hero emblem
      if (isHero) {
        ctx.save();
        ctx.clip();
        const spec = ctx.createLinearGradient(cx - size * 0.6, cy - size * 0.6, cx + size * 0.2, cy + size * 0.2);
        spec.addColorStop(0.0, 'rgba(255, 255, 255, 0.30)');
        spec.addColorStop(0.55, 'rgba(255, 255, 255, 0.05)');
        spec.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
        ctx.fillStyle = spec;
        ctx.fillRect(cx - size, cy - size, size * 2, size * 2);
        ctx.restore();
      }
      ctx.restore();
    };

    const roundedRectPath2D = (ctx, x, y, w, h, r) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    };

    // High-resolution procedural translucent glass playing card face CanvasTexture
    const createCardFaceTexture = (rank, suit) => {
      const W = 320;
      const H = 448;
      const c = document.createElement('canvas');
      c.width = W;
      c.height = H;
      const ctx = c.getContext('2d');
      ctx.clearRect(0, 0, W, H);

      const isRed = suit === 'hearts' || suit === 'diamonds';

      // Soft translucent frosted-glass card silhouette wash
      ctx.save();
      roundedRectPath2D(ctx, 6, 6, W - 12, H - 12, 28);
      const glassGrad = ctx.createLinearGradient(0, 0, W, H);
      glassGrad.addColorStop(0.0, 'rgba(255, 252, 246, 0.26)');
      glassGrad.addColorStop(0.45, 'rgba(235, 242, 255, 0.11)');
      glassGrad.addColorStop(1.0, 'rgba(248, 232, 200, 0.20)');
      ctx.fillStyle = glassGrad;
      ctx.fill();

      // Subtle diagonal glass reflection sheen streak
      ctx.clip();
      const sheen = ctx.createLinearGradient(0, 40, W, H - 80);
      sheen.addColorStop(0.0, 'rgba(255,255,255,0.0)');
      sheen.addColorStop(0.42, 'rgba(255,255,255,0.14)');
      sheen.addColorStop(0.50, 'rgba(255,255,255,0.03)');
      sheen.addColorStop(1.0, 'rgba(255,255,255,0.0)');
      ctx.fillStyle = sheen;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();

      // Outer beveled glass border + delicate inner filigree hairline frame
      roundedRectPath2D(ctx, 8, 8, W - 16, H - 16, 26);
      ctx.strokeStyle = 'rgba(252, 238, 208, 0.72)';
      ctx.lineWidth = 2.6;
      ctx.stroke();

      roundedRectPath2D(ctx, 20, 20, W - 40, H - 40, 18);
      ctx.strokeStyle = isRed
        ? 'rgba(255, 168, 182, 0.42)'
        : 'rgba(240, 224, 184, 0.44)';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Subtle translucent ornamental halo ring behind the center suit
      ctx.save();
      ctx.strokeStyle = isRed
        ? 'rgba(255, 180, 194, 0.34)'
        : 'rgba(248, 230, 188, 0.36)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(W * 0.5, H * 0.5, 92, 0, Math.PI * 2);
      ctx.stroke();
      if (rank === 'A') {
        // Ornate rotated diamond halo for Aces
        ctx.beginPath();
        ctx.moveTo(W * 0.5, H * 0.5 - 114);
        ctx.lineTo(W * 0.5 + 88, H * 0.5);
        ctx.lineTo(W * 0.5, H * 0.5 + 114);
        ctx.lineTo(W * 0.5 - 88, H * 0.5);
        ctx.closePath();
        ctx.stroke();
      }
      ctx.restore();

      // Corner indices helper (top-left upright & bottom-right inverted 180 deg)
      const drawCorner = () => {
        ctx.font = '700 48px Georgia, "Times New Roman", serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = isRed ? 'rgba(235, 34, 72, 0.94)' : 'rgba(16, 20, 30, 0.95)';
        ctx.strokeStyle = isRed ? 'rgba(255, 218, 224, 0.72)' : 'rgba(248, 232, 194, 0.90)';
        ctx.lineWidth = 2.0;
        ctx.strokeText(rank, 54, 62);
        ctx.fillText(rank, 54, 62);
        fillSuitStyled(ctx, suit, 54, 108, 23, isRed, false);
      };

      drawCorner();
      ctx.save();
      ctx.translate(W, H);
      ctx.rotate(Math.PI);
      drawCorner();
      ctx.restore();

      // Large sculptural center suit emblem
      fillSuitStyled(ctx, suit, W * 0.5, H * 0.5, 88, isRed, true);

      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAniso;
      tex.needsUpdate = true;
      this._ownedTextures.push(tex);
      return tex;
    };

    // 8 Paper-thin translucent playing cards (A, K, Q, J x Hearts, Diamonds, Spades, Clubs)
    // Varied natural sizes, varied random angles, free-wandering trajectories & occasional weightless flat flips
    const cardDeckSpec = [
      { rank: 'A', suit: 'spades',   scale: 1.16 },
      { rank: 'K', suit: 'hearts',   scale: 0.86 },
      { rank: 'Q', suit: 'diamonds', scale: 1.04 },
      { rank: 'J', suit: 'clubs',    scale: 0.78 },
      { rank: 'A', suit: 'hearts',   scale: 0.94 },
      { rank: 'K', suit: 'clubs',    scale: 1.12 },
      { rank: 'Q', suit: 'spades',   scale: 0.82 },
      { rank: 'J', suit: 'diamonds', scale: 1.00 },
    ];

    this.arcanaCards = [];
    this.arcanaFaceMats = [];
    this.arcanaRimMats = [];

    for (let i = 0; i < cardDeckSpec.length; i++) {
      const spec = cardDeckSpec[i];
      const tex = createCardFaceTexture(spec.rank, spec.suit);
      // Unlit flat translucent material so cards always read crisp and paper-thin (never shaded like a 3D block)
      const faceMat = new THREE.MeshBasicMaterial({
        map: tex,
        color: 0xffffff,
        side: THREE.FrontSide,
        transparent: true,
        opacity: 0.0,
        depthWrite: false,
      });
      this.arcanaFaceMats.push(faceMat);

      const rimMat = new THREE.LineBasicMaterial({
        color: 0xf7e3b5,
        transparent: true,
        opacity: 0.0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      this.arcanaRimMats.push(rimMat);

      const root = new THREE.Group();
      root.rotation.order = 'ZYX';

      // Razor-coplanar front & reverse faces (zero thickness, zero card back, A/K/Q/J readable on both sides when flipped)
      const frontFace = new THREE.Mesh(facePlaneGeo, faceMat);
      frontFace.position.z = 0.0005;
      root.add(frontFace);

      const backFace = new THREE.Mesh(facePlaneGeo, faceMat);
      backFace.position.z = -0.0005;
      backFace.rotation.y = Math.PI;
      root.add(backFace);

      const flatRim = new THREE.LineLoop(rimLineGeo, rimMat);
      root.add(flatRim);

      root.scale.setScalar(spec.scale);
      this.arcanaGroup.add(root);

      // Rejection-spaced organic starting scatter across the canvas (zero grid/rows)
      let sx = (Math.random() - 0.5) * 14.0;
      let sy = (Math.random() - 0.5) * 6.8;
      for (let attempt = 0; attempt < 28; attempt++) {
        let ok = true;
        for (let j = 0; j < this.arcanaCards.length; j++) {
          if (Math.hypot(sx - this.arcanaCards[j].x, sy - this.arcanaCards[j].y) < 3.1) {
            ok = false;
            break;
          }
        }
        if (ok) break;
        sx = (Math.random() - 0.5) * 14.4;
        sy = (Math.random() - 0.5) * 7.0;
      }

      const dirAng = Math.random() * Math.PI * 2;
      const speed = 0.22 + Math.random() * 0.18;
      this.arcanaCards.push({
        root,
        faceMat,
        rimMat,
        x: sx,
        y: sy,
        z: (Math.random() - 0.5) * 1.4,
        vx: Math.cos(dirAng) * speed,
        vy: Math.sin(dirAng) * speed,
        speed,
        baseScale: spec.scale,
        radius: 1.42 * spec.scale,
        baseAngleZ: (Math.random() - 0.5) * 1.15,
        tiltFreq: 0.12 + Math.random() * 0.10,
        tiltAmp: 0.14 + Math.random() * 0.14,
        wanderFreq: 0.13 + Math.random() * 0.12,
        phase: Math.random() * Math.PI * 2,
        // Staggered asynchronous flat flip cadence (~18..30s between flips, smooth ~2.8s flip duration)
        flipPeriod: 18.0 + i * 2.1 + Math.random() * 4.0,
        flipOffset: i * 3.7 + Math.random() * 6.0,
        flipDir: i % 2 === 0 ? 1 : -1,
      });
    }

    this.arcanaGroup.visible = false;
    this.scene.add(this.arcanaGroup);
  }

  // 3D WORLD 20: Twilight Ink-Wash Soaring Raptors (Golden Eagle, Red-Tailed Hawk & Peregrine Falcon
  // wheeling lazily on wide thermals with splayed primary wingtip feathers, sunlit translucent rims & rare slow wingbeats)
  _initSoaringRaptors() {
    this.raptorGroup = new THREE.Group();
    this.raptors = [];

    // Helper: Paint crisp 1024x512 procedural feather atlas encoding:
    //   R = ink-wash plumage density (high in torso/coverts, soft at outer wingtips/tail)
    //   G = feather barb/shaft striations & natural underwing twilight barring
    //   B = sunlit translucent backlight mask (strong along splayed primary fingers, trailing edge & fanned tail)
    //   A = razor-sharp feathered raptor silhouette alpha mask
    const createRaptorFeatherTex = (variant) => {
      const W = 1024;
      const H = 512;
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, W, H);

      const cx = W * 0.5;
      const isFalcon = variant === 'falcon';

      // Helper to paint one tapered individual feather (quill + translucent sunlit edges)
      const drawFeather = (x0, y0, angle, len, halfW, inkR, grainG, rimB, alpha = 1.0) => {
        ctx.save();
        ctx.translate(x0, y0);
        ctx.rotate(angle);
        const grad = ctx.createLinearGradient(0, 0, len, 0);
        const r0 = Math.round(inkR * 255);
        const r1 = Math.round(Math.max(22, inkR * 0.42 * 255));
        const g0 = Math.round(grainG * 255);
        const b0 = Math.round(Math.min(255, rimB * 0.55 * 255));
        const b1 = Math.round(Math.min(255, Math.max(150, rimB * 255)));
        grad.addColorStop(0.0, `rgba(${r0}, ${g0}, ${b0}, ${alpha})`);
        grad.addColorStop(0.62, `rgba(${Math.round((r0 + r1) * 0.5)}, ${Math.min(255, g0 + 24)}, ${Math.round((b0 + b1) * 0.6)}, ${alpha})`);
        grad.addColorStop(1.0, `rgba(${r1}, ${Math.min(255, g0 + 38)}, ${b1}, ${alpha * 0.92})`);
        ctx.fillStyle = grad;

        ctx.beginPath();
        ctx.moveTo(0, -halfW * 0.72);
        ctx.bezierCurveTo(len * 0.35, -halfW * 1.06, len * 0.78, -halfW * 0.85, len, 0);
        ctx.bezierCurveTo(len * 0.78, halfW * 0.85, len * 0.35, halfW * 1.06, 0, halfW * 0.72);
        ctx.closePath();
        ctx.fill();

        // Delicate sunlit feather rachis (central quill shaft)
        ctx.strokeStyle = `rgba(${Math.max(15, r1 - 15)}, 228, ${Math.min(255, b1 + 20)}, ${alpha * 0.34})`;
        ctx.lineWidth = Math.max(1.2, halfW * 0.14);
        ctx.beginPath();
        ctx.moveTo(len * 0.08, 0);
        ctx.lineTo(len * 0.92, 0);
        ctx.stroke();
        ctx.restore();
      };

      // 1. Fanned Raptor Tail (9 overlapping fanned rectrices for eagle/hawk; sleek 7-feather tapered wedge for falcon)
      const tailRootY = isFalcon ? 318 : 326;
      const tailCount = isFalcon ? 7 : 9;
      const tailSpread = isFalcon ? 0.34 : 0.78;
      const tailLenBase = isFalcon ? 168 : 158;
      for (let i = 0; i < tailCount; i++) {
        const u = tailCount > 1 ? (i / (tailCount - 1)) * 2 - 1 : 0; // -1..1
        const ang = Math.PI * 0.5 + u * tailSpread;
        const fLen = tailLenBase * (1.0 - Math.abs(u) * (isFalcon ? 0.10 : 0.13));
        const fW = isFalcon ? 13.5 : 19.5;
        const rimGlow = 0.74 + Math.abs(u) * 0.22;
        drawFeather(cx + u * (isFalcon ? 8 : 14), tailRootY, ang, fLen, fW, 0.58, 0.56 + (i % 2) * 0.12, rimGlow, 0.96);
      }

      // 2. Sculpted Wings (symmetric left & right)
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(cx, 0);
        ctx.scale(side, 1);

        if (!isFalcon) {
          // --- Broad Thermal Soarer (Golden Eagle / Red-Tailed Hawk) ---
          // Main broad plank-wing silhouette
          const wGrad = ctx.createLinearGradient(0, 125, 0, 295);
          wGrad.addColorStop(0.0, 'rgba(235, 130, 55, 0.98)');   // Dense dark leading covert edge
          wGrad.addColorStop(0.54, 'rgba(162, 165, 125, 0.96)'); // Translucent underwing flight feathers
          wGrad.addColorStop(0.84, 'rgba(110, 195, 198, 0.94)'); // Sunlit backlit secondary feather band
          wGrad.addColorStop(1.0, 'rgba(72, 220, 248, 0.92)');   // Glowing translucent trailing tips
          ctx.fillStyle = wGrad;

          ctx.beginPath();
          ctx.moveTo(14, 146);
          ctx.bezierCurveTo(108, 128, 224, 108, 326, 120);
          ctx.bezierCurveTo(366, 125, 396, 138, 412, 154);
          ctx.bezierCurveTo(404, 196, 386, 232, 356, 256);
          ctx.bezierCurveTo(286, 282, 178, 292, 86, 286);
          ctx.bezierCurveTo(48, 282, 24, 272, 12, 258);
          ctx.closePath();
          ctx.fill();

          // Scalloped secondary trailing-edge feathers (individual rounded tips along the back of the wing)
          const secCount = 11;
          for (let s = 0; s < secCount; s++) {
            const st = s / (secCount - 1); // 0 inner .. 1 outer
            const sx = 46 + st * 298;
            const sy = 258 - Math.pow(st, 1.45) * 28 + Math.sin(st * Math.PI) * 10;
            const sLen = 42 + Math.sin(st * Math.PI) * 14;
            const sAng = Math.PI * 0.5 + 0.14 - st * 0.24;
            drawFeather(sx, sy, sAng, sLen, 16.5, 0.48, 0.62 + (s % 2) * 0.10, 0.88, 0.95);
          }

          // 6 Iconic Splayed Primary Wingtip "Finger" Feathers (clean open sky gaps between each feather!)
          const primaries = [
            { x: 374, y: 134, ang: -0.22, len: 108, w: 11.0 },
            { x: 386, y: 150, ang: -0.09, len: 120, w: 11.8 },
            { x: 386, y: 170, ang:  0.04, len: 122, w: 12.0 },
            { x: 378, y: 192, ang:  0.17, len: 116, w: 11.8 },
            { x: 365, y: 214, ang:  0.31, len: 104, w: 11.5 },
            { x: 348, y: 234, ang:  0.46, len:  90, w: 11.2 },
          ];
          for (let p = 0; p < primaries.length; p++) {
            const pr = primaries[p];
            drawFeather(pr.x, pr.y, pr.ang, pr.len, pr.w, 0.44, 0.66, 0.98, 0.97);
          }

          // Subtle ink-wash underwing covert depth & dark carpal leading-edge shoulder bar
          const covGrad = ctx.createLinearGradient(0, 118, 0, 218);
          covGrad.addColorStop(0.0, 'rgba(245, 115, 36, 0.65)');
          covGrad.addColorStop(1.0, 'rgba(180, 140, 80, 0.0)');
          ctx.fillStyle = covGrad;
          ctx.beginPath();
          ctx.moveTo(16, 146);
          ctx.bezierCurveTo(118, 128, 232, 110, 344, 126);
          ctx.bezierCurveTo(306, 184, 182, 208, 18, 210);
          ctx.closePath();
          ctx.fill();
        } else {
          // --- Sleek Swept Scythe Wings (Peregrine Falcon) ---
          const fGrad = ctx.createLinearGradient(0, 118, 460, 255);
          fGrad.addColorStop(0.0, 'rgba(232, 132, 58, 0.98)');
          fGrad.addColorStop(0.55, 'rgba(148, 178, 142, 0.95)');
          fGrad.addColorStop(1.0, 'rgba(72, 224, 246, 0.93)');
          ctx.fillStyle = fGrad;

          ctx.beginPath();
          ctx.moveTo(12, 148);
          // Sharp forward carpal wrist sweeping straight back into a razor-tapered scythe wingtip
          ctx.bezierCurveTo(92, 124, 168, 108, 224, 122);
          ctx.bezierCurveTo(316, 146, 412, 184, 492, 236);
          // Clean swept concave falcon trailing edge
          ctx.bezierCurveTo(398, 232, 304, 224, 216, 242);
          ctx.bezierCurveTo(136, 258, 62, 266, 12, 250);
          ctx.closePath();
          ctx.fill();

          // Subtle tapered outer primary feather striations along the swept blade
          for (let p = 0; p < 5; p++) {
            const pt = p / 4;
            const px = 278 + pt * 124;
            const py = 186 + pt * 32;
            drawFeather(px, py, 0.34 + pt * 0.05, 86 - pt * 10, 9.5, 0.48, 0.72, 0.95, 0.84);
          }
        }

        // Delicate underwing twilight feather-barb striations across both wing styles
        ctx.strokeStyle = 'rgba(42, 215, 195, 0.22)';
        ctx.lineWidth = 2.0;
        for (let b = 0; b < 14; b++) {
          const bt = b / 13;
          const bx = 42 + bt * (isFalcon ? 320 : 310);
          ctx.beginPath();
          ctx.moveTo(bx, 144 + bt * (isFalcon ? 45 : 8));
          ctx.lineTo(bx + (isFalcon ? 36 : 10), 270 - bt * (isFalcon ? 32 : 24));
          ctx.stroke();
        }
        ctx.restore();
      }

      // 3. Sculpted Muscular Raptor Torso, Neck & Proud Hooked-Beak Head
      const bodyGrad = ctx.createLinearGradient(0, 62, 0, 355);
      bodyGrad.addColorStop(0.0, 'rgba(235, 138, 92, 0.99)');
      bodyGrad.addColorStop(0.28, 'rgba(250, 122, 42, 1.0)');
      bodyGrad.addColorStop(0.76, 'rgba(225, 140, 66, 0.98)');
      bodyGrad.addColorStop(1.0, 'rgba(165, 165, 122, 0.95)');
      ctx.fillStyle = bodyGrad;

      const bodyHalfW = isFalcon ? 26 : 33;
      ctx.beginPath();
      // Hooked raptor beak tip (subtle proud turn so the raptor head silhouette reads unmistakably!)
      ctx.moveTo(cx + 3, 56);
      ctx.bezierCurveTo(cx + 12, 66, cx + 16, 86, cx + 15, 108);
      ctx.bezierCurveTo(cx + bodyHalfW * 0.95, 134, cx + bodyHalfW, 198, cx + bodyHalfW * 0.72, 276);
      ctx.bezierCurveTo(cx + 18, 316, cx + 14, 338, cx, 348);
      ctx.bezierCurveTo(cx - 14, 338, cx - 18, 316, cx - bodyHalfW * 0.72, 276);
      ctx.bezierCurveTo(cx - bodyHalfW, 198, cx - bodyHalfW * 0.95, 134, cx - 15, 108);
      ctx.bezierCurveTo(cx - 16, 84, cx - 10, 68, cx - 3, 62);
      ctx.quadraticCurveTo(cx + 0, 56, cx + 3, 56);
      ctx.closePath();
      ctx.fill();

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.NoColorSpace; // Raw linear data channels (R=density, G=grain, B=sunlit rim, A=mask)
      tex.anisotropy = Math.min(4, this.renderer.capabilities.getMaxAnisotropy());
      tex.needsUpdate = true;
      this._ownedTextures.push(tex);
      return tex;
    };

    const broadTex = createRaptorFeatherTex('broad');
    const falconTex = createRaptorFeatherTex('falcon');

    // Sculpted 3D aerodynamic wing-and-body mesh (2:1 wingspan-to-length matching the 1024x512 feather atlas)
    // Local axes: +Y = beak/forward, -Y = fanned tail, +-X = wingspan, +Z = ventral underside facing viewer
    const buildRaptorGeo = (dihedralCurl, camberDepth) => {
      const geo = new THREE.PlaneGeometry(5.2, 2.6, 44, 24);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const ax = Math.abs(x) / 2.6; // 0 centerline .. 1 wingtip
        const ny = y / 1.3;           // -1 tail .. +1 head
        // Subtle aerodynamic breast/spine fullness on ventral side (+Z) + proud upward thermal wingtip curl (-Z)
        const breast = Math.exp(-ax * ax * 9.0) * Math.exp(-Math.pow((ny - 0.10) * 2.1, 2)) * camberDepth;
        const wingCamber = Math.exp(-Math.pow((ny - 0.16) * 2.4, 2)) * (1.0 - ax * 0.65) * 0.08;
        const wingDihedral = -Math.pow(ax, 1.85) * dihedralCurl;
        const tipUpcurl = -Math.pow(Math.max(0, ax - 0.68) / 0.32, 2.0) * 0.16;
        pos.setZ(i, breast + wingCamber + wingDihedral + tipUpcurl);
      }
      geo.computeVertexNormals();
      return geo;
    };

    const broadGeo = buildRaptorGeo(0.24, 0.18);
    const falconGeo = buildRaptorGeo(0.14, 0.14);

    // 3 Distinct Soaring Raptors at staggered altitudes, depths & thermal rhythms (zero collisions!)
    const raptorSpecs = [
      {
        name: 'Golden Eagle',
        geo: broadGeo,
        tex: broadTex,
        scale: 1.18,
        centerX: -2.2,
        centerY: 0.45,
        baseZ: -7.4,
        radiusX: 5.8,
        radiusY: 3.0,
        radiusZ: 1.4,
        speed: 0.135,       // ~46s majestic full thermal circle
        dir: 1,             // Counter-clockwise thermal soar
        phase: 0.4,
        beatPeriod: 14.5,   // Soars calmly ~11s, then 1 slow deep 3.4s wingbeat
        beatDur: 3.4,
        beatOffset: 2.2,
        baseOpacity: 0.86,
        coreHex: '#1b1411', // Deep smoky twilight umber-charcoal
        midHex:  '#3a2920',
        rimHex:  '#f4be74', // Warm gilded sunset wingtip light
      },
      {
        name: 'Red-Tailed Hawk',
        geo: broadGeo,
        tex: broadTex,
        scale: 0.84,
        centerX: -0.6,
        centerY: -0.55,
        baseZ: -10.8,
        radiusX: 7.0,
        radiusY: 3.4,
        radiusZ: 1.6,
        speed: 0.112,       // ~56s unhurried wide thermal circle
        dir: -1,            // Clockwise opposing thermal
        phase: 2.65,
        beatPeriod: 16.5,
        beatDur: 3.2,
        beatOffset: 8.4,
        baseOpacity: 0.72,
        coreHex: '#211514', // Warm twilight sepia-slate
        midHex:  '#4b2a22', // Whisper of warm rufous hawk underwing
        rimHex:  '#e88b5a', // Backlit russet-amber tail & feather glow
      },
      {
        name: 'Peregrine Falcon',
        geo: falconGeo,
        tex: falconTex,
        scale: 0.62,
        centerX: -1.4,
        centerY: 1.05,
        baseZ: -14.2,
        radiusX: 8.2,
        radiusY: 2.8,
        radiusZ: 1.8,
        speed: 0.162,       // Sleeker high-altitude figure-8 thermal glide
        dir: 1,
        figureEight: true,
        phase: 4.5,
        beatPeriod: 12.8,
        beatDur: 2.6,
        beatOffset: 5.5,
        baseOpacity: 0.60,
        coreHex: '#171b24', // Cool high-altitude twilight ink-slate
        midHex:  '#2e3848',
        rimHex:  '#d9c6a3', // Pale sunlit silver-gold feather rim
      },
    ];

    for (let i = 0; i < raptorSpecs.length; i++) {
      const spec = raptorSpecs[i];
      const mat = new THREE.ShaderMaterial({
        vertexShader: RAPTOR_VERTEX_SHADER,
        fragmentShader: RAPTOR_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
        side: THREE.DoubleSide,
        uniforms: {
          uTime: { value: 0 },
          uPhase: { value: spec.phase },
          uBeat: { value: 0 },
          uBeatVel: { value: 0 },
          uBank: { value: 0 },
          uTex: { value: spec.tex },
          uColorCore: { value: new THREE.Color(spec.coreHex) },
          uColorMid: { value: new THREE.Color(spec.midHex) },
          uColorRim: { value: new THREE.Color(spec.rimHex) },
          uOpacity: { value: 0.0 },
        },
      });

      const holder = new THREE.Group();
      holder.rotation.order = 'ZXY'; // Z = clean sky heading, X = subtle climb pitch, Y = inward thermal wing bank
      const mesh = new THREE.Mesh(spec.geo, mat);
      holder.add(mesh);
      holder.scale.setScalar(spec.scale);
      this.raptorGroup.add(holder);

      this.raptors.push({
        holder,
        mat,
        spec,
        baseCore: new THREE.Color(spec.coreHex),
        baseMid: new THREE.Color(spec.midHex),
        baseRim: new THREE.Color(spec.rimHex),
        curBank: 0,
      });
    }

    this.raptorGroup.visible = false;
    this.scene.add(this.raptorGroup);
  }

  // 3D WORLD 21: Rising Paper Sky Lanterns (Yi Peng / Kongming miniature rice-paper hot-air balloons
  // with sculpted 8-ribbed mulberry paper shells, visible dark bamboo rims, wire cross-frames & flickering inner flames)
  _initSkyLanterns() {
    this.skyLanternGroup = new THREE.Group();
    this.skyLanterns = [];

    // 1. Procedural 512x512 Mulberry Washi Rice-Paper Texture (R = organic paper fibers, G = vertical bamboo ribs + optional ink blossom)
    const createRicePaperTex = (withBlossom) => {
      const W = 512;
      const H = 512;
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');

      // Base warm translucent mulberry paper (R=208, G=255 open paper)
      ctx.fillStyle = 'rgb(208, 255, 255)';
      ctx.fillRect(0, 0, W, H);

      // Soft organic washi pulp cloud mottling & fine crisscross mulberry fibers
      for (let i = 0; i < 420; i++) {
        const rx = Math.random() * W;
        const ry = Math.random() * H;
        const rad = 10 + Math.random() * 32;
        const bright = Math.random() > 0.48 ? 242 : 162;
        const g = ctx.createRadialGradient(rx, ry, 0, rx, ry, rad);
        g.addColorStop(0.0, `rgba(${bright}, 255, 255, 0.16)`);
        g.addColorStop(1.0, `rgba(${bright}, 255, 255, 0.0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(rx, ry, rad, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = 'rgba(135, 245, 255, 0.16)';
      ctx.lineWidth = 1.0;
      for (let i = 0; i < 240; i++) {
        const fx = Math.random() * W;
        const fy = Math.random() * H;
        const fa = Math.random() * Math.PI * 2;
        const fl = 12 + Math.random() * 34;
        ctx.beginPath();
        ctx.moveTo(fx, fy);
        ctx.lineTo(fx + Math.cos(fa) * fl, fy + Math.sin(fa) * fl);
        ctx.stroke();
      }

      // 8 Crisp vertical bamboo-rib seam panels & 2 subtle horizontal reinforcement paper folds
      for (let r = 0; r < 8; r++) {
        const x = (r / 8) * W;
        const ribGrad = ctx.createLinearGradient(x - 7, 0, x + 7, 0);
        ribGrad.addColorStop(0.0, 'rgba(200, 255, 255, 0.0)');
        ribGrad.addColorStop(0.5, 'rgba(130, 72, 255, 0.82)');
        ribGrad.addColorStop(1.0, 'rgba(200, 255, 255, 0.0)');
        ctx.fillStyle = ribGrad;
        ctx.fillRect(x - 7, 0, 14, H);
      }
      // Subtle horizontal paper-ring fold seams + slightly thicker paper collar at bottom mouth (vUv.y = 0 -> canvas bottom)
      for (const yFold of [H * 0.28, H * 0.64]) {
        ctx.fillStyle = 'rgba(165, 165, 255, 0.34)';
        ctx.fillRect(0, yFold - 2, W, 4);
      }
      const collarGrad = ctx.createLinearGradient(0, H - 30, 0, H);
      collarGrad.addColorStop(0.0, 'rgba(180, 255, 255, 0.0)');
      collarGrad.addColorStop(1.0, 'rgba(120, 95, 255, 0.68)');
      ctx.fillStyle = collarGrad;
      ctx.fillRect(0, H - 30, W, 30);

      // Optional whisper-delicate sumi-ink plum blossom branch painted faintly on hero rice paper
      if (withBlossom) {
        ctx.save();
        ctx.strokeStyle = 'rgba(140, 128, 255, 0.46)';
        ctx.lineWidth = 3.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(W * 0.14, H * 0.66);
        ctx.bezierCurveTo(W * 0.26, H * 0.56, W * 0.38, H * 0.44, W * 0.56, H * 0.38);
        ctx.stroke();
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(W * 0.34, H * 0.50);
        ctx.quadraticCurveTo(W * 0.42, H * 0.54, W * 0.48, H * 0.49);
        ctx.stroke();
        // Delicate 5-petal blossom clusters
        const buds = [
          [W * 0.28, H * 0.53, 8],
          [W * 0.42, H * 0.43, 10],
          [W * 0.52, H * 0.40, 7],
          [W * 0.47, H * 0.50, 7],
          [W * 0.78, H * 0.52, 8],
        ];
        ctx.fillStyle = 'rgba(155, 150, 255, 0.42)';
        for (const [bx, by, br] of buds) {
          for (let p = 0; p < 5; p++) {
            const pa = (p / 5) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(bx + Math.cos(pa) * br * 0.72, by + Math.sin(pa) * br * 0.72, br * 0.48, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      }

      const tex = new THREE.CanvasTexture(canvas);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      tex.colorSpace = THREE.NoColorSpace;
      tex.anisotropy = Math.min(4, this.renderer.capabilities.getMaxAnisotropy());
      tex.needsUpdate = true;
      this._ownedTextures.push(tex);
      return tex;
    };

    const plainPaperTex = createRicePaperTex(false);
    const blossomPaperTex = createRicePaperTex(true);

    // 2. Sculpted Iconic Yi Peng / Kongming Balloon Envelope (open circular bottom mouth -> full paper belly -> domed crown)
    const profilePts = [
      new THREE.Vector2(0.35, -0.82), // Open bamboo mouth bottom rim
      new THREE.Vector2(0.41, -0.62),
      new THREE.Vector2(0.51, -0.34),
      new THREE.Vector2(0.62, -0.02),
      new THREE.Vector2(0.69,  0.28), // Classic high shoulder swell
      new THREE.Vector2(0.71,  0.52),
      new THREE.Vector2(0.66,  0.71),
      new THREE.Vector2(0.52,  0.84),
      new THREE.Vector2(0.28,  0.91),
      new THREE.Vector2(0.01,  0.93), // Soft domed closed crown
    ];
    const shellGeo = new THREE.LatheGeometry(profilePts, 32);
    // Subtle 8-panel fluted rice-paper pillowing between vertical bamboo ribs
    const sPos = shellGeo.attributes.position;
    for (let i = 0; i < sPos.count; i++) {
      const x = sPos.getX(i);
      const y = sPos.getY(i);
      const z = sPos.getZ(i);
      const r = Math.hypot(x, z);
      if (r > 0.04) {
        const ang = Math.atan2(z, x);
        const hMask = Math.sin(THREE.MathUtils.clamp((y + 0.82) / 1.75, 0, 1) * Math.PI);
        // Gentle outward billow between the 8 bamboo seam ribs
        const pillow = 1.0 + 0.032 * Math.abs(Math.sin(ang * 4.0)) * hMask;
        sPos.setXYZ(i, x * pillow, y, z * pillow);
      }
    }
    shellGeo.computeVertexNormals();

    // 3. Visible Dark Bamboo Rim Hoop + Crossed Wire Fuel Frame + Tiny Wax Fuel Pad
    const rimGeo = new THREE.TorusGeometry(0.355, 0.022, 10, 32);
    rimGeo.rotateX(Math.PI * 0.5);
    const wireGeo = new THREE.CylinderGeometry(0.007, 0.007, 0.70, 6);
    wireGeo.rotateZ(Math.PI * 0.5);
    const fuelPadGeo = new THREE.BoxGeometry(0.11, 0.035, 0.11);

    // 4. Sculpted Teardrop Inner Candle Flame
    const flameGeo = new THREE.SphereGeometry(0.075, 10, 10);
    const fPos = flameGeo.attributes.position;
    for (let i = 0; i < fPos.count; i++) {
      const x = fPos.getX(i);
      const y = fPos.getY(i);
      const z = fPos.getZ(i);
      const ny = (y + 0.075) / 0.15; // 0 bottom .. 1 tip
      const taper = 1.0 - Math.pow(ny, 1.4) * 0.72;
      fPos.setXYZ(i, x * taper, y * 1.75, z * taper);
    }
    flameGeo.computeVertexNormals();

    // Shared bamboo & wire materials (opacity animated uniformly with wSkyLanterns)
    this.skyLanternBambooMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#3a2214'),
      roughness: 0.78,
      metalness: 0.08,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
    });
    this.skyLanternWireMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#2a1a10'),
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
    });

    // 10 Spaciously Staggered Rising Lanterns (foreground heroes -> midground -> soft high-sky companions)
    const specs = [
      // 3 Foreground Hero Lanterns (richly readable bamboo hoops, inner flames & faint ink blossoms)
      { x: -5.6, y: -3.2, z: -6.0, scale: 0.98, speed: 0.30, swayAmp: 0.52, swayFreq: 0.17, spin: 0.10, blossom: true,  warmTone: 'gold',    baseAlpha: 0.94 },
      { x: -1.4, y:  2.4, z: -6.8, scale: 0.92, speed: 0.27, swayAmp: 0.48, swayFreq: 0.15, spin: -0.09, blossom: true, warmTone: 'amber',   baseAlpha: 0.92 },
      { x:  2.6, y: -5.8, z: -7.2, scale: 0.86, speed: 0.31, swayAmp: 0.45, swayFreq: 0.18, spin: 0.08, blossom: true,  warmTone: 'peach',   baseAlpha: 0.88 },
      // 4 Mid-Sky Lanterns
      { x: -7.8, y:  3.8, z: -9.4, scale: 0.70, speed: 0.25, swayAmp: 0.58, swayFreq: 0.14, spin: -0.11, blossom: false, warmTone: 'amber',  baseAlpha: 0.82 },
      { x: -3.4, y: -7.4, z: -10.2, scale: 0.68, speed: 0.28, swayAmp: 0.50, swayFreq: 0.16, spin: 0.12, blossom: false, warmTone: 'gold',   baseAlpha: 0.80 },
      { x:  0.8, y:  5.6, z: -9.8, scale: 0.64, speed: 0.24, swayAmp: 0.44, swayFreq: 0.15, spin: -0.08, blossom: false, warmTone: 'saffron', baseAlpha: 0.78 },
      { x:  5.2, y: -0.8, z: -10.8, scale: 0.60, speed: 0.26, swayAmp: 0.42, swayFreq: 0.17, spin: 0.09, blossom: false, warmTone: 'peach',  baseAlpha: 0.70 },
      // 3 Soft Distant Festival Lanterns for deep atmospheric parallax
      { x: -6.2, y: -0.6, z: -13.6, scale: 0.48, speed: 0.21, swayAmp: 0.60, swayFreq: 0.13, spin: 0.07, blossom: false, warmTone: 'gold',   baseAlpha: 0.64 },
      { x: -0.6, y: -4.2, z: -14.4, scale: 0.44, speed: 0.20, swayAmp: 0.54, swayFreq: 0.12, spin: -0.07, blossom: false, warmTone: 'amber', baseAlpha: 0.60 },
      { x:  3.6, y:  4.2, z: -13.8, scale: 0.42, speed: 0.22, swayAmp: 0.48, swayFreq: 0.14, spin: 0.08, blossom: false, warmTone: 'saffron', baseAlpha: 0.56 },
    ];

    const toneMap = {
      gold:    { hot: '#fff6cc', mid: '#ffb84d', top: '#d96f24' },
      amber:   { hot: '#fff3c4', mid: '#ff9d3b', top: '#c4511d' },
      peach:   { hot: '#fff5d6', mid: '#ffad66', top: '#d96b43' },
      saffron: { hot: '#fff8d4', mid: '#ffc44d', top: '#cc7a1f' },
    };

    for (let i = 0; i < specs.length; i++) {
      const sp = specs[i];
      const pal = toneMap[sp.warmTone];
      const phase = i * 1.93 + 0.5;

      const root = new THREE.Group();
      const shellMat = new THREE.ShaderMaterial({
        vertexShader: SKY_LANTERN_VERTEX_SHADER,
        fragmentShader: SKY_LANTERN_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
        side: THREE.DoubleSide,
        uniforms: {
          uPaperTex: { value: sp.blossom ? blossomPaperTex : plainPaperTex },
          uTime: { value: 0 },
          uPhase: { value: phase },
          uColorHot: { value: new THREE.Color(pal.hot) },
          uColorMid: { value: new THREE.Color(pal.mid) },
          uColorTop: { value: new THREE.Color(pal.top) },
          uOpacity: { value: 0.0 },
        },
      });
      const shellMesh = new THREE.Mesh(shellGeo, shellMat);

      // Visible dark bamboo hoop & crossed fuel wires at the open bottom mouth
      const rimMesh = new THREE.Mesh(rimGeo, this.skyLanternBambooMat);
      rimMesh.position.y = -0.82;
      const wireA = new THREE.Mesh(wireGeo, this.skyLanternWireMat);
      wireA.position.y = -0.815;
      const wireB = new THREE.Mesh(wireGeo, this.skyLanternWireMat);
      wireB.position.y = -0.815;
      wireB.rotation.y = Math.PI * 0.5;
      const fuelPad = new THREE.Mesh(fuelPadGeo, this.skyLanternWireMat);
      fuelPad.position.y = -0.81;

      // Glowing flickering teardrop flame right inside the bamboo crossbars
      const flameMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color('#fff4c4'),
        transparent: true,
        opacity: 0.0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const flameMesh = new THREE.Mesh(flameGeo, flameMat);
      flameMesh.position.y = -0.68;

      // Soft warm golden-amber lantern glow halo radiating into the night air
      const haloMat = new THREE.SpriteMaterial({
        map: this.glowTex,
        color: new THREE.Color(pal.mid),
        transparent: true,
        opacity: 0.0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const haloSprite = new THREE.Sprite(haloMat);
      haloSprite.position.y = -0.22;
      haloSprite.scale.set(2.55, 2.75, 1.0);

      root.add(haloSprite, shellMesh, rimMesh, wireA, wireB, fuelPad, flameMesh);
      root.scale.setScalar(sp.scale);
      this.skyLanternGroup.add(root);

      this.skyLanterns.push({
        root,
        shellMat,
        flameMesh,
        flameMat,
        haloMat,
        baseX: sp.x,
        y: sp.y,
        baseZ: sp.z,
        speed: sp.speed,
        swayAmp: sp.swayAmp,
        swayFreq: sp.swayFreq,
        spin: sp.spin,
        baseAlpha: sp.baseAlpha,
        phase,
        baseHot: new THREE.Color(pal.hot),
        baseMid: new THREE.Color(pal.mid),
        baseTop: new THREE.Color(pal.top),
      });
    }

    this.skyLanternGroup.visible = false;
    this.scene.add(this.skyLanternGroup);
  }

  // 3D WORLD 22: Spinning Translucent Wireframe Earth ("Terra" — tilted 23.5°, glowing real-world continents
  // & country borders, crisp 3D meridian/parallel cage, twinkling world cities & subtle orbital ring)
  _initWireframeEarth() {
    this.wireEarthGroup = new THREE.Group();
    this.wireEarthTilt = new THREE.Group();
    this.wireEarthTilt.rotation.z = -23.5 * (Math.PI / 180); // Authentic 23.5° axial tilt
    this.wireEarthTilt.rotation.x = 0.18;                    // Gentle northern-view oblique angle
    this.wireEarthGroup.add(this.wireEarthTilt);

    this.wireEarthSpin = new THREE.Group();
    this.wireEarthTilt.add(this.wireEarthSpin);

    const earthTex = this._getEarthCartographyTexture();
    const R = 3.05;

    // 1. Holographic translucent continent & country-border sphere (front crisp, back ghosted see-through!)
    this.wireEarthMat = new THREE.ShaderMaterial({
      vertexShader: WIREFRAME_EARTH_VERTEX_SHADER,
      fragmentShader: WIREFRAME_EARTH_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uEarthTex: { value: earthTex },
        uTime: { value: 0 },
        uColorLine: { value: new THREE.Color('#7dd3fc') },
        uColorFill: { value: new THREE.Color('#0ea5e9') },
        uColorRim: { value: new THREE.Color('#fef08a') },
        uBackFade: { value: 0.24 },
        uOpacity: { value: 0.0 },
      },
    });
    const sphereMesh = new THREE.Mesh(new THREE.SphereGeometry(R, 64, 48), this.wireEarthMat);
    this.wireEarthSpin.add(sphereMesh);

    // 2. Crisp 3D vector wireframe meridian & parallel cage around the globe
    this.wireEarthCageMat = new THREE.LineBasicMaterial({
      color: new THREE.Color('#bae6fd'),
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const cageGeo = this._buildGlobeWireframeCage(R * 1.005, 30, 30, 72);
    const cageMesh = new THREE.LineSegments(cageGeo, this.wireEarthCageMat);
    this.wireEarthSpin.add(cageMesh);

    // 3. Delicate glowing Equator ring + tilted orbital telemetry arc
    this.wireEarthEqMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#fef08a'),
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const eqRing = new THREE.Mesh(new THREE.TorusGeometry(R * 1.012, 0.014, 8, 96), this.wireEarthEqMat);
    eqRing.rotation.x = Math.PI * 0.5;
    this.wireEarthSpin.add(eqRing);

    this.wireEarthOrbitMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#7dd3fc'),
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.wireEarthOrbitRing = new THREE.Mesh(new THREE.TorusGeometry(R * 1.24, 0.011, 8, 112), this.wireEarthOrbitMat);
    this.wireEarthOrbitRing.rotation.set(Math.PI * 0.42, 0.35, 0.0);
    this.wireEarthTilt.add(this.wireEarthOrbitRing);

    // 4. Twinkling Major World Cities placed at true astronomical (lat, lon) coordinates!
    const cities = [
      [40.7, -74.0],   // New York
      [34.0, -118.2],  // Los Angeles
      [41.9, -87.6],   // Chicago
      [43.7, -79.4],   // Toronto
      [37.8, -122.4],  // San Francisco
      [19.4, -99.1],   // Mexico City
      [-22.9, -43.2],  // Rio de Janeiro
      [-34.6, -58.4],  // Buenos Aires
      [-12.0, -77.0],  // Lima
      [4.7, -74.1],    // Bogota
      [51.5, -0.1],    // London
      [48.9, 2.3],     // Paris
      [40.4, -3.7],    // Madrid
      [41.9, 12.5],    // Rome
      [52.5, 13.4],    // Berlin
      [59.3, 18.1],    // Stockholm
      [64.1, -21.9],   // Reykjavik
      [55.8, 37.6],    // Moscow
      [41.0, 29.0],    // Istanbul
      [30.0, 31.2],    // Cairo
      [6.5, 3.4],      // Lagos
      [-1.3, 36.8],    // Nairobi
      [-33.9, 18.4],   // Cape Town
      [25.2, 55.3],    // Dubai
      [19.1, 72.9],    // Mumbai
      [28.6, 77.2],    // New Delhi
      [13.8, 100.5],   // Bangkok
      [1.3, 103.8],    // Singapore
      [39.9, 116.4],   // Beijing
      [31.2, 121.5],   // Shanghai
      [37.6, 127.0],   // Seoul
      [35.7, 139.7],   // Tokyo
      [-33.9, 151.2],  // Sydney
      [-36.8, 174.8],  // Auckland
    ];
    const DEG = Math.PI / 180;
    const cityPos = [];
    const citySizes = [];
    const cityColors = [];
    const cityPhases = [];
    const cityFlares = [];
    const cWarm = new THREE.Color('#fff1b8');
    const cCool = new THREE.Color('#bae6fd');
    const cTmp = new THREE.Color();

    for (let i = 0; i < cities.length; i++) {
      const [lat, lon] = cities[i];
      const phi = (lon + 180) * DEG;
      const theta = (90 - lat) * DEG;
      const rc = R * 1.015;
      cityPos.push(
        -rc * Math.cos(phi) * Math.sin(theta),
        rc * Math.cos(theta),
        rc * Math.sin(phi) * Math.sin(theta)
      );
      citySizes.push(0.46 + (i % 3) * 0.14);
      cTmp.copy(i % 4 === 0 ? cCool : cWarm);
      cityColors.push(cTmp.r, cTmp.g, cTmp.b);
      cityPhases.push(i * 1.73 + 0.4);
      cityFlares.push(i % 5 === 0 ? 0.55 : 0.18);
    }

    const cityGeo = new THREE.BufferGeometry();
    cityGeo.setAttribute('position', new THREE.Float32BufferAttribute(cityPos, 3));
    cityGeo.setAttribute('aSize', new THREE.Float32BufferAttribute(citySizes, 1));
    cityGeo.setAttribute('aColor', new THREE.Float32BufferAttribute(cityColors, 3));
    cityGeo.setAttribute('aPhase', new THREE.Float32BufferAttribute(cityPhases, 1));
    cityGeo.setAttribute('aFlare', new THREE.Float32BufferAttribute(cityFlares, 1));

    this.wireEarthCityMat = new THREE.ShaderMaterial({
      vertexShader: CONSTELLATION_STAR_VERTEX_SHADER,
      fragmentShader: CONSTELLATION_STAR_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: this.renderer ? this.renderer.getPixelRatio() : 1.0 },
        uOpacity: { value: 0.0 },
      },
    });
    const cityPts = new THREE.Points(cityGeo, this.wireEarthCityMat);
    this.wireEarthSpin.add(cityPts);

    this.wireEarthGroup.visible = false;
    this.scene.add(this.wireEarthGroup);
  }

  // Helper: Organic free-wandering drift with smooth edge wrap + soft pairwise repulsion (strict zero overlap)
  _stepFreeWandering(items, dt, t, halfW, halfH, basePad, hasBgMoon, moonX, moonY) {
    const wrapW = halfW + 1.45;
    const wrapH = halfH + 1.25;

    // 1. Gentle organic meandering & velocity integration
    for (let i = 0; i < items.length; i++) {
      const a = items[i];
      a.vx += Math.sin(t * a.wanderFreq + a.phase) * 0.055 * dt;
      a.vy += Math.cos(t * a.wanderFreq * 0.89 + a.phase * 1.3) * 0.055 * dt;

      // Softly steer around Layer 1 sky moon whenever present
      if (hasBgMoon) {
        const mdx = a.x - moonX;
        const mdy = a.y - moonY;
        const md = Math.hypot(mdx, mdy) || 0.001;
        const moonClear = a.radius + 2.45;
        if (md < moonClear) {
          const push = (moonClear - md) / moonClear;
          a.vx += (mdx / md) * push * 0.95 * dt;
          a.vy += (mdy / md) * push * 0.95 * dt;
        }
      }
    }

    // 2. Pairwise personal-space repulsion so wandering items curve around each other and NEVER overlap
    for (let i = 0; i < items.length; i++) {
      const a = items[i];
      for (let j = i + 1; j < items.length; j++) {
        const b = items[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy) || 0.001;
        const minSep = a.radius + b.radius + basePad;
        if (dist < minSep) {
          const nx = dx / dist;
          const ny = dy / dist;
          const overlap = (minSep - dist) / minSep;
          const steer = overlap * 0.90 * dt;
          a.vx += nx * steer;
          a.vy += ny * steer;
          b.vx -= nx * steer;
          b.vy -= ny * steer;

          // Gentle positional cushion if very close so silhouettes stay cleanly separated
          if (dist < minSep * 0.86) {
            const sepPush = (minSep * 0.86 - dist) * 0.22;
            a.x += nx * sepPush;
            a.y += ny * sepPush;
            b.x -= nx * sepPush;
            b.y -= ny * sepPush;
          }
        }
      }
    }

    // 3. Speed normalization, position advance, smooth off-screen wrap & edge fade computation
    for (let i = 0; i < items.length; i++) {
      const a = items[i];
      const curSpd = Math.hypot(a.vx, a.vy) || 0.001;
      const targetSpd = THREE.MathUtils.lerp(curSpd, a.speed, Math.min(1.0, dt * 1.4));
      a.vx = (a.vx / curSpd) * targetSpd;
      a.vy = (a.vy / curSpd) * targetSpd;

      a.x += a.vx * dt;
      a.y += a.vy * dt;

      if (a.x > wrapW) {
        a.x = -wrapW + 0.15;
        a.y = (Math.random() - 0.5) * halfH * 1.65;
      } else if (a.x < -wrapW) {
        a.x = wrapW - 0.15;
        a.y = (Math.random() - 0.5) * halfH * 1.65;
      }
      if (a.y > wrapH) {
        a.y = -wrapH + 0.15;
        a.x = (Math.random() - 0.5) * halfW * 1.65;
      } else if (a.y < -wrapH) {
        a.y = wrapH - 0.15;
        a.x = (Math.random() - 0.5) * halfW * 1.65;
      }

      const marginX = wrapW - Math.abs(a.x);
      const marginY = wrapH - Math.abs(a.y);
      const minMargin = Math.min(marginX, marginY);
      a.edgeFade = THREE.MathUtils.smoothstep(minMargin, 0.0, 1.35);
    }
  }

  _emitTitle(force = false) {
    if (!this.onTitleChange) return;
    const activePalIdx = this.paletteClock.blend > 0.55 ? this.paletteClock.next : this.paletteClock.current;
    const activeShaderId = this.canvasClock.blend > 0.55 ? this.canvasClock.next.shader : this.canvasClock.current.shader;
    const activeWorldId = this.subjectClock.blend > 0.55 ? this.subjectClock.next.world3d : this.subjectClock.current.world3d;

    const pal = PALETTES[activePalIdx];
    const shaderMeta = SHADER_WORLDS[activeShaderId];
    const world3dMeta = THREE_WORLDS[activeWorldId];
    const modeName = MODE_NAMES[this.modeNameIdx % MODE_NAMES.length];

    // Prefer the active Layer 3 Subject noun unless Open Vista is shining solo;
    // when one of the 4 curated seasonal/regional Paint-Splatter Vortex worlds is active, highlight its signature palette!
    const noun = world3dMeta.id === 5 ? shaderMeta.noun : world3dMeta.noun;
    const subtitle = shaderMeta.vortexMood
      ? (world3dMeta.id === 5 ? shaderMeta.vortexMood : `${shaderMeta.vortexMood} · ${noun}`)
      : `${pal.mood} ${noun}`;
    const key = `${modeName}|${subtitle}`;

    if (force || key !== this.lastTitleKey) {
      this.lastTitleKey = key;
      this.onTitleChange({ modeName, subtitle, paletteName: shaderMeta.vortexMood || pal.name });
    }
  }

  getCurrentTitle() {
    const pal = PALETTES[this.paletteClock.current];
    const modeName = MODE_NAMES[this.modeNameIdx % MODE_NAMES.length];
    const world3dMeta = THREE_WORLDS[this.subjectClock.current.world3d];
    const shaderMeta = SHADER_WORLDS[this.canvasClock.current.shader];
    const noun = world3dMeta.id === 5 ? shaderMeta.noun : world3dMeta.noun;
    const subtitle = shaderMeta.vortexMood
      ? (world3dMeta.id === 5 ? shaderMeta.vortexMood : `${shaderMeta.vortexMood} · ${noun}`)
      : `${pal.mood} ${noun}`;
    return { modeName, subtitle };
  }

  nudgeNext() {
    // Gently fast-forward the Top Subject into its fade, plus alternate nudging Canvas or Atmosphere
    // so manual exploration feels immediate while preserving the asynchronous polyrhythmic drift
    const subjHold = Math.max(this.subjectClock.duration - this.subjectClock.fadeSec, 1.0);
    if (this.subjectClock.elapsed < subjHold) {
      this.subjectClock.elapsed = subjHold + 0.25;
    }

    this.nudgeParity = (this.nudgeParity + 1) % 3;
    if (this.nudgeParity === 0) {
      const canHold = Math.max(this.canvasClock.duration - this.canvasClock.fadeSec, 1.0);
      if (this.canvasClock.elapsed < canHold) this.canvasClock.elapsed = canHold + 0.25;
    } else if (this.nudgeParity === 1) {
      const atmHold = Math.max(this.atmosClock.duration - this.atmosClock.fadeSec, 1.0);
      if (this.atmosClock.elapsed < atmHold) this.atmosClock.elapsed = atmHold + 0.25;
    } else {
      const palHold = Math.max(this.paletteClock.duration - this.paletteClock.fadeSec, 1.0);
      if (this.paletteClock.elapsed < palHold) this.paletteClock.elapsed = palHold + 0.25;
    }
    this.nudgeBoost = 1.0;
  }

  getDebugStats(samplePixel = false) {
    const gl = this.renderer?.getContext?.();
    const src = this.renderer?.domElement;
    let centerRgb = null;
    if (samplePixel && src && src.width > 0 && src.height > 0) {
      try {
        if (this._obs2dCtx && this._obs2dCanvas.width > 0 && this._obs2dCanvas.height > 0) {
          const px = this._obs2dCtx.getImageData(
            Math.floor(this._obs2dCanvas.width / 2),
            Math.floor(this._obs2dCanvas.height / 2),
            1,
            1
          ).data;
          centerRgb = [px[0], px[1], px[2]];
        } else if (gl && !gl.isContextLost()) {
          const px = new Uint8Array(4);
          gl.readPixels(Math.floor(src.width / 2), Math.floor(src.height / 2), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
          centerRgb = [px[0], px[1], px[2]];
        }
      } catch (_err) {
        centerRgb = null;
      }
    }
    return {
      gpu: this._gpuRenderer,
      gl: this.renderer?.capabilities?.isWebGL2 ? 'WebGL2' : 'WebGL1',
      obs: this.isObs,
      bridge2d: Boolean(this._obs2dCtx),
      swGl: this.isSoftwareGl,
      ctxLost: Boolean(gl && typeof gl.isContextLost === 'function' && gl.isContextLost()),
      lostCount: this._contextLostCount,
      frames: this._frameCount,
      viewport: `${window.innerWidth}x${window.innerHeight}`,
      bufSize: src ? `${src.width}x${src.height}` : '0x0',
      centerRgb,
      err: this._lastError || 'none',
    };
  }

  start() {
    if (this.isRunning || this.isDisposed) return;
    this.isRunning = true;
    this.perfWarmupSec = 0;
    this.perfWindowSec = 0;
    this.perfWindowFrames = 0;
    this._lastFrameMs = performance.now();
    this._handleResize();
    // Paint frame 0 immediately so OBS Browser Source captures a live visual right away
    try {
      this._update(0.016);
      this.renderer.render(this.scene, this.camera);
      this._frameCount += 1;
      this._presentObsFrame();
    } catch (err) {
      this._lastError = String(err?.message || err);
      if (!this._loggedTickErr) {
        this._loggedTickErr = true;
        console.error('[Gimme-TV] Initial frame error:', err);
      }
    }
    if (this.isSoftwareGl) {
      this._afterDraw(this._tick);
    } else {
      this.frameId = requestAnimationFrame(this._tick);
    }
  }

  pause() {
    this.isRunning = false;
    this._lastFrameMs = 0;
    if (this.frameId) {
      cancelAnimationFrame(this.frameId);
      clearTimeout(this.frameId);
      this.frameId = 0;
    }
  }

  _handleResize() {
    if (this.isDisposed) return;
    const { w, h } = this._getViewportSize();
    const pr = this.currentScale;
    if (this._lastResizeW === w && this._lastResizeH === h && this._lastResizePr === pr) {
      return;
    }
    this._lastResizeW = w;
    this._lastResizeH = h;
    this._lastResizePr = pr;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(pr);
    this.renderer.setSize(w, h, false);
    this.backdropMat.uniforms.uResolution.value.set(w, h);
    if (this.pondRippleMat) {
      this.pondRippleMat.uniforms.uResolution.value.set(w, h);
    }
  }

  _afterDraw(cb) {
    const gl = this.renderer.getContext();
    if (gl && typeof gl.fenceSync === 'function') {
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (!this.isRunning || this.isDisposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          this.frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          this.frameId = window.setTimeout(cb, 80);
        }
      };
      this.frameId = window.setTimeout(poll, 5);
    } else {
      this.frameId = window.setTimeout(cb, 80);
    }
  }

  _update(rawDt) {
    // Silent automatic dynamic resolution & shader quality monitor
    this._monitorPerformance(rawDt);

    const safeDt = Math.min(rawDt, 0.12) * this.tempo;
    this.elapsed += safeDt;
    this.warpClock += safeDt;
    this.shaderQuality = THREE.MathUtils.damp(this.shaderQuality, this.targetShaderQuality, 1.2, safeDt);

    // Smooth manual nudge multiplier (gently glides active fades forward over ~2.5s)
    let clockScale = 1.0;
    if (this.nudgeBoost > 0.001) {
      clockScale = THREE.MathUtils.lerp(1.0, 6.5, this.nudgeBoost);
      this.nudgeBoost = THREE.MathUtils.damp(this.nudgeBoost, 0, 1.25, safeDt);
    }
    const layerDt = safeDt * clockScale;

    // Advance all 4 Asynchronous Polyrhythmic Shuffled Clocks independently
    let titleDirty = false;
    if (this._advanceAsyncClock(
      this.canvasClock,
      layerDt,
      LAYER_CLOCK_SPEC.canvas,
      (cur) => this._makeCanvasState(
        this.canvasDeck.next((id) => id === cur.shader)
      )
    )) {
      titleDirty = true;
    }

    this._advanceAsyncClock(
      this.atmosClock,
      layerDt,
      LAYER_CLOCK_SPEC.atmos,
      (cur) => this.atmosDeck.next((a) => a === cur)
    );

    if (this._advanceAsyncClock(
      this.subjectClock,
      layerDt,
      LAYER_CLOCK_SPEC.subject,
      (cur) => this._makeSubjectState(this.subjectDeck.next((id) => id === cur.world3d), cur.endZoneIdx),
      () => {
        this.stepCounter += 1;
        this.modeNameIdx = (this.modeNameIdx + 1) % MODE_NAMES.length;
        this.nudgeBoost = 0;
      }
    )) {
      titleDirty = true;
    }

    if (this._advanceAsyncClock(
      this.paletteClock,
      layerDt,
      LAYER_CLOCK_SPEC.palette,
      (cur) => this.paletteDeck.next((idx) => PALETTES[idx].family === PALETTES[cur].family)
    )) {
      titleDirty = true;
    }

    if (titleDirty) this._emitTitle(false);

    const smoothCanvas = this.canvasClock.blend;
    const smoothAtmos = this.atmosClock.blend;
    const smoothSubject = this.subjectClock.blend;
    const smoothPal = this.paletteClock.blend;

    // 1. Interpolate Cosine Color Palette vectors & 3D scene lights (Clock 4)
    const pA = PALETTES[this.paletteClock.current];
    const pB = PALETTES[this.paletteClock.next];
    this._curPalA.lerpVectors(pA.a, pB.a, smoothPal);
    this._curPalB.lerpVectors(pA.b, pB.b, smoothPal);
    this._curPalC.lerpVectors(pA.c, pB.c, smoothPal);
    this._curPalD.lerpVectors(pA.d, pB.d, smoothPal);

    this._curKey.copy(pA.key).lerp(pB.key, smoothPal);
    this._curRim.copy(pA.rim).lerp(pB.rim, smoothPal);
    this._curAccent.copy(pA.accent).lerp(pB.accent, smoothPal);
    this._curFog.copy(pA.fog).lerp(pB.fog, smoothPal);

    this.scene.fog.color.copy(this._curFog);
    this.keyLight.color.copy(this._curKey);
    this.rimLight.color.copy(this._curRim);
    this.hemiLight.color.copy(this._curRim);

    // Compute smoothly damped weights across all 11 Layer 2 Atmospheric FX (Clock 2)
    for (let i = 0; i < ATMOS_TYPES.length; i++) {
      const key = ATMOS_TYPES[i];
      let target = 0;
      if (this.atmosClock.current === key) target += 1.0 - smoothAtmos;
      if (this.atmosClock.next === key) target += smoothAtmos;
      this.atmosWeights[key] = THREE.MathUtils.damp(this.atmosWeights[key], target, 0.9, safeDt);
    }

    const wStars = this.atmosWeights.stars;
    const wUnderwater = this.atmosWeights.underwater;
    const wForest = this.atmosWeights.forest;
    const wSnow = this.atmosWeights.snow;
    const wRain = this.atmosWeights.rain;
    const wEmbers = this.atmosWeights.embers;
    const wComets = this.atmosWeights.comets;
    const wMist = this.atmosWeights.mist;
    const wPollen = this.atmosWeights.pollen;
    const wGlyphDust = this.atmosWeights.glyphDust;
    const wGoldLeaf = this.atmosWeights.goldLeaf;
    const wPondRipples = this.atmosWeights.pondRipples;
    const wGlobeGrid = this.atmosWeights.globeGrid;

    // 2. Update Layer 1 GLSL Canvas Backdrop Uniforms (Clock 1 + 3 Asynchronous Off-Center Breathing Focals)
    const aspectX = THREE.MathUtils.clamp(
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.65,
      2.2
    );
    const stageScaleX = THREE.MathUtils.clamp(aspectX / 1.65, 0.38, 1.18);
    const focalScaleX = aspectX / 1.68;
    for (let i = 0; i < this.bgFocals.length; i++) {
      const f = this.bgFocals[i];
      f.elapsed += safeDt;
      if (f.elapsed >= f.period) {
        f.elapsed -= f.period;
        // At the softest ebb of this spot's breath, pick a new off-center territory so fractals/mandalas
        // re-emerge in fresh places across the wide screen without jumping visibly
        f.fromX = f.toX;
        f.fromY = f.toY;
        const nextZoneIdx = (f.zoneIdx + 1 + Math.floor(Math.random() * (BG_FOCAL_ZONES.length - 1))) % BG_FOCAL_ZONES.length;
        f.zoneIdx = nextZoneIdx;
        const z = BG_FOCAL_ZONES[nextZoneIdx];
        f.toX = z.xMin + Math.random() * (z.xMax - z.xMin);
        f.toY = z.yMin + Math.random() * (z.yMax - z.yMin);
      }
      const pCycle = f.elapsed / f.period;
      // Soft ebb-and-swell breath envelope (0.26..1.0 — never goes fully dark)
      f.breath = 0.26 + 0.74 * (0.5 - 0.5 * Math.cos(pCycle * Math.PI * 2));
      const moveEase = THREE.MathUtils.smootherstep(pCycle, 0.0, 0.35);
      const wanderX = Math.sin(this.elapsed * 0.022 + f.driftPhase) * 0.16;
      const wanderY = Math.cos(this.elapsed * 0.019 + f.driftPhase * 1.3) * 0.12;
      f.x = (THREE.MathUtils.lerp(f.fromX, f.toX, moveEase) + wanderX) * focalScaleX;
      f.y = THREE.MathUtils.lerp(f.fromY, f.toY, moveEase) + wanderY;
    }

    // Serene right-to-left celestial transit for backdrop sky moons (dunes, watercolor, ukiyo-e)
    // Stays calmly in the upper sky lane whenever any Layer 3 subject (other than Open Vista) is active
    const moonSpanX = Math.max(1.25, aspectX * 0.92);
    const moonFrac = ((this.elapsed * 0.0068 + 0.28) % 1.0 + 1.0) % 1.0;
    const moonX = THREE.MathUtils.lerp(moonSpanX, -moonSpanX, moonFrac);
    const activeLayer3Prev = this.worldWeights
      ? Math.max(0, 1.0 - (this.worldWeights[5] || 0))
      : 0;
    const moonY = THREE.MathUtils.lerp(0.42, 0.60, activeLayer3Prev) + Math.sin(this.elapsed * 0.018) * 0.04;
    this._backdropMoonNdcX = moonX / Math.max(aspectX, 0.5);
    this._backdropMoonNdcY = moonY;

    const u = this.backdropMat.uniforms;
    u.uTime.value = this.elapsed;
    u.uBgTime.value = this.elapsed * 0.21;    // Ultra-calm ~2.4x slower surface ripples & aurora/oil waves (15-30s+ breathing tempo)
    u.uColorTime.value = this.elapsed * 0.26; // Meditative color-wave sweeps (3+ min per hue cycle)
    u.uMoonPos.value.set(moonX, moonY);
    u.uSceneA.value = this.canvasClock.current.shader;
    u.uSceneB.value = this.canvasClock.next.shader;
    u.uMorph.value = smoothCanvas;
    u.uTwist.value = THREE.MathUtils.lerp(this.canvasClock.current.twist, this.canvasClock.next.twist, smoothCanvas);
    u.uKaleido.value = THREE.MathUtils.lerp(this.canvasClock.current.kaleido, this.canvasClock.next.kaleido, smoothCanvas);
    u.uQuality.value = this.shaderQuality;
    u.uUnderwater.value = wUnderwater;
    u.uPalA.value.copy(this._curPalA);
    u.uPalB.value.copy(this._curPalB);
    u.uPalC.value.copy(this._curPalC);
    u.uPalD.value.copy(this._curPalD);
    u.uFocal0.value.set(this.bgFocals[0].x, this.bgFocals[0].y, this.bgFocals[0].breath, this.bgFocals[0].falloff);
    u.uFocal1.value.set(this.bgFocals[1].x, this.bgFocals[1].y, this.bgFocals[1].breath, this.bgFocals[1].falloff);
    u.uFocal2.value.set(this.bgFocals[2].x, this.bgFocals[2].y, this.bgFocals[2].breath, this.bgFocals[2].falloff);

    // 3. Gentle meditative camera float
    const t = this.elapsed;
    this.camera.position.x = Math.sin(t * 0.052) * 0.95;
    this.camera.position.y = Math.cos(t * 0.041) * 0.65;
    this.camera.position.z = 11.8 + Math.sin(t * 0.029) * 0.9;
    this.camera.lookAt(0.0, 0.0, -4.0);

    // 4A. ATMOS: Slow Time-Warp Starfield
    this.starGroup.visible = wStars > 0.015;
    if (this.starGroup.visible) {
      const warpCycle = (this.warpClock % 185.0) / 185.0;
      const surgeWindow = warpCycle > 0.62 && warpCycle < 0.86
        ? Math.sin(((warpCycle - 0.62) / 0.24) * Math.PI)
        : 0.0;
      const warpIntensity = Math.pow(surgeWindow, 1.35) * wStars;

      const forwardVel = THREE.MathUtils.lerp(1.35, 15.5, warpIntensity);
      const streakTailLen = THREE.MathUtils.lerp(0.08, 4.6, warpIntensity);
      const bankX = Math.sin(t * 0.08) * 0.65 * warpIntensity;
      const bankY = Math.cos(t * 0.065) * 0.45 * warpIntensity;

      const headArr = this.starHeadPosAttr.array;
      const streakArr = this.starStreakPosAttr.array;

      for (let i = 0; i < this.starCount; i++) {
        const s = this.starData[i];
        s.z += safeDt * forwardVel * s.speed;
        if (s.z > 13.5) {
          s.z -= 78.0;
          s.x = (Math.random() - 0.5) * 62;
          s.y = (Math.random() - 0.5) * 40;
          if (Math.hypot(s.x, s.y) < 2.2) s.x += (s.x >= 0 ? 2.5 : -2.5);
        }

        const px = s.x + bankX * (13.5 - s.z) * 0.03;
        const py = s.y + bankY * (13.5 - s.z) * 0.03;

        headArr[i * 3] = px;
        headArr[i * 3 + 1] = py;
        headArr[i * 3 + 2] = s.z;

        if (warpIntensity > 0.02) {
          const s6 = i * 6;
          streakArr[s6] = px;
          streakArr[s6 + 1] = py;
          streakArr[s6 + 2] = s.z;
          streakArr[s6 + 3] = px - bankX * 0.14;
          streakArr[s6 + 4] = py - bankY * 0.14;
          streakArr[s6 + 5] = s.z - streakTailLen * s.speed;
        }
      }

      this.starHeadPosAttr.needsUpdate = true;
      this.starMat.opacity = wStars * (0.58 + 0.22 * warpIntensity);
      this.starMat.color.copy(this._curKey).lerp(this._curRim, 0.5).lerp(this._whiteColor, 0.55);

      this.starStreaks.visible = warpIntensity > 0.02;
      if (this.starStreaks.visible) {
        this.starStreakPosAttr.needsUpdate = true;
        this.starStreakMat.opacity = warpIntensity * 0.62;
      }
      this.starGroup.rotation.z = t * 0.006 + Math.sin(t * 0.03) * 0.05 * warpIntensity;
    }

    // 4B. ATMOS: Underwater Bubbles & Swaying Ribbons
    this.underwaterGroup.visible = wUnderwater > 0.015;
    if (this.underwaterGroup.visible) {
      this.bubbleMat.uniforms.uOpacity.value = wUnderwater * 0.72;
      this.bubbleMat.uniforms.uColorA.value.copy(this._curRim);
      this.bubbleMat.uniforms.uColorB.value.copy(this._curKey);

      for (let i = 0; i < this.bubbleData.length; i++) {
        const b = this.bubbleData[i];
        const vent = this.bubbleVents[b.ventIdx];
        b.y += safeDt * b.riseSpeed;
        if (b.y > 11.5) {
          b.y = -11.5 - Math.random() * 2.5;
          b.offsetX = (Math.random() - 0.5) * 3.8;
          b.phase = Math.random() * Math.PI * 2;
        }
        const ventDrift = Math.sin(t * 0.08 + vent.phase) * 1.4;
        const swayX = Math.sin(t * b.wobbleFreq + b.phase + b.y * 0.35) * b.wobbleAmp;
        const swayZ = Math.cos(t * b.wobbleFreq * 0.8 + b.phase) * b.wobbleAmp * 0.5;
        const squish = b.isHero ? Math.sin(t * 2.2 + b.phase) * 0.14 : Math.sin(t * 1.5 + b.phase) * 0.05;

        this._dummy.position.set(vent.baseX + ventDrift + b.offsetX + swayX, b.y, vent.z + b.offsetZ + swayZ);
        this._dummy.rotation.set(0, 0, swayX * 0.25);
        this._dummy.scale.set(
          b.scale * (1.0 + squish),
          b.scale * (1.0 - squish * 0.85),
          b.scale * (1.0 + squish * 0.5)
        );
        this._dummy.updateMatrix();
        this.bubbleMesh.setMatrixAt(i, this._dummy.matrix);
      }
      this.bubbleMesh.instanceMatrix.needsUpdate = true;

      for (let i = 0; i < this.abyssRibbons.length; i++) {
        const r = this.abyssRibbons[i];
        r.mat.uniforms.uTime.value = t;
        r.mat.uniforms.uOpacity.value = wUnderwater * 0.16;
        r.mat.uniforms.uColorA.value.copy(this._curAccent);
        r.mat.uniforms.uColorB.value.copy(this._curRim);
      }
    }

    // 4C. ATMOS: Living Forest (Drifting Spores, Pulsing Fireflies & Floating Translucent Leaves/Petals)
    this.forestGroup.visible = wForest > 0.015;
    if (this.forestGroup.visible) {
      this.sporeMat.opacity = wForest * 0.82;
      this.sporeMat.color.copy(this._curKey).lerp(this._whiteColor, 0.35);

      for (let i = 0; i < this.sporeData.length; i++) {
        const sp = this.sporeData[i];
        sp.y += safeDt * sp.riseSpeed;
        sp.x += safeDt * sp.driftX;
        if (sp.y > 10.5) sp.y = -10.5;
        if (sp.x > 15.0) sp.x = -15.0;
        if (sp.x < -15.0) sp.x = 15.0;

        const curlX = Math.sin(t * 0.42 + sp.phase) * (sp.isFirefly ? 1.15 : 0.65);
        const curlY = Math.cos(t * 0.36 + sp.phase) * (sp.isFirefly ? 0.65 : 0.25);
        // Organic firefly glow-pulse vs gentle spore shimmer
        const blink = sp.isFirefly
          ? Math.pow(0.5 + 0.5 * Math.sin(t * sp.blinkRate + sp.phase), 2.5)
          : (0.65 + 0.35 * Math.sin(t * sp.blinkRate + sp.phase));

        this._dummy.position.set(sp.x + curlX, sp.y + curlY, sp.z);
        this._dummy.rotation.set(t * 0.3 + sp.phase, t * 0.2, 0);
        this._dummy.scale.setScalar(sp.scale * (0.25 + 0.95 * blink));
        this._dummy.updateMatrix();
        this.sporeMesh.setMatrixAt(i, this._dummy.matrix);
      }
      this.sporeMesh.instanceMatrix.needsUpdate = true;

      this.leafMat.uniforms.uOpacity.value = wForest * 0.68;
      this.leafMat.uniforms.uColorA.value.copy(this._curAccent);
      this.leafMat.uniforms.uColorB.value.copy(this._curKey);

      for (let i = 0; i < this.leafData.length; i++) {
        const lf = this.leafData[i];
        lf.y -= safeDt * lf.fallSpeed;
        lf.x += safeDt * lf.glideX;
        if (lf.y < -11.5) {
          lf.y = 11.5 + Math.random() * 2.0;
          lf.x = -16 + Math.random() * 26;
        }
        if (lf.x > 16.5) lf.x = -16.5;

        const flutterX = Math.sin(t * 0.85 + lf.phase) * 0.85;
        const flutterZ = Math.cos(t * 0.65 + lf.phase) * 0.65;
        this._dummy.position.set(lf.x + flutterX, lf.y, lf.z + flutterZ);
        this._dummy.rotation.set(
          t * lf.tumbleSpeedX + lf.phase,
          t * lf.tumbleSpeedY + lf.phase * 0.7,
          t * lf.tumbleSpeedZ + Math.sin(t * 0.9 + lf.phase) * 0.6
        );
        this._dummy.scale.set(lf.scaleX, lf.scaleY, 1.0);
        this._dummy.updateMatrix();
        this.leafMesh.setMatrixAt(i, this._dummy.matrix);
      }
      this.leafMesh.instanceMatrix.needsUpdate = true;
    }

    // 4D. ATMOS: Drifting Snowfall & Frost Motes
    this.snowGroup.visible = wSnow > 0.015;
    if (this.snowGroup.visible) {
      this.snowMat.opacity = wSnow * 0.74;
      this.snowMat.color.copy(this._iceTint).lerp(this._curRim, 0.25);

      const windGust = Math.sin(t * 0.14) * 0.55;
      for (let i = 0; i < this.snowData.length; i++) {
        const fl = this.snowData[i];
        fl.y -= safeDt * fl.fallSpeed;
        fl.x += safeDt * windGust;
        if (fl.y < -11.5) {
          fl.y = 11.5;
          fl.x = (Math.random() - 0.5) * 30;
        }
        if (fl.x > 16.5) fl.x = -16.5;
        if (fl.x < -16.5) fl.x = 16.5;

        const swayX = Math.sin(t * fl.swayFreq + fl.phase) * fl.swayAmp;
        const swayZ = Math.cos(t * fl.swayFreq * 0.75 + fl.phase) * 0.45;
        this._dummy.position.set(fl.x + swayX, fl.y, fl.z + swayZ);
        this._dummy.rotation.set(t * 0.5 + fl.phase, t * 0.35, t * 0.2);
        this._dummy.scale.setScalar(fl.scale * (0.75 + 0.25 * Math.sin(t * 1.4 + fl.phase)));
        this._dummy.updateMatrix();
        this.snowMesh.setMatrixAt(i, this._dummy.matrix);
      }
      this.snowMesh.instanceMatrix.needsUpdate = true;
    }

    // 4E. ATMOS: Luminous Diagonal Rain Shower
    this.rainGroup.visible = wRain > 0.015;
    if (this.rainGroup.visible) {
      this.rainMat.opacity = wRain * 0.40;
      this.rainMat.color.copy(this._curRim).lerp(this._whiteColor, 0.55);

      const rainArr = this.rainPosAttr.array;
      const slant = 0.20 + Math.sin(t * 0.12) * 0.06;
      for (let i = 0; i < this.rainCount; i++) {
        const r = this.rainData[i];
        r.y -= safeDt * r.speed;
        r.x -= safeDt * r.speed * slant;
        if (r.y < -12.0) {
          r.y = 12.0 + Math.random() * 3.0;
          r.x = (Math.random() - 0.5) * 34 + 2.0;
        }
        const s6 = i * 6;
        rainArr[s6] = r.x;
        rainArr[s6 + 1] = r.y;
        rainArr[s6 + 2] = r.z;
        rainArr[s6 + 3] = r.x + r.len * slant;
        rainArr[s6 + 4] = r.y + r.len;
        rainArr[s6 + 5] = r.z;
      }
      this.rainPosAttr.needsUpdate = true;
    }

    // 4F. ATMOS: Rising Fire Wisps & Embers
    this.emberGroup.visible = wEmbers > 0.015;
    if (this.emberGroup.visible) {
      this.emberMat.opacity = wEmbers * 0.85;
      this.emberMat.color.copy(this._curKey).lerp(this._warmEmberA, 0.45);

      for (let i = 0; i < this.emberData.length; i++) {
        const em = this.emberData[i];
        em.y += safeDt * em.riseSpeed;
        if (em.y > 11.5) {
          em.y = -11.5 - Math.random() * 2.0;
          em.x = (Math.random() - 0.5) * 28 - 1.0;
        }
        const swirlX = Math.sin(t * em.swirlFreq + em.phase + em.y * 0.25) * em.swirlRadius;
        const swirlZ = Math.cos(t * em.swirlFreq * 0.85 + em.phase) * em.swirlRadius * 0.6;
        const flicker = 0.55 + 0.45 * Math.sin(t * 3.2 + em.phase);

        this._dummy.position.set(em.x + swirlX, em.y, em.z + swirlZ);
        this._dummy.rotation.set(t * 0.8 + em.phase, t * 0.6, 0);
        this._dummy.scale.setScalar(em.scale * flicker);
        this._dummy.updateMatrix();
        this.emberMesh.setMatrixAt(i, this._dummy.matrix);
      }
      this.emberMesh.instanceMatrix.needsUpdate = true;

      for (let i = 0; i < this.fireWisps.length; i++) {
        const w = this.fireWisps[i];
        w.mat.uniforms.uTime.value = t;
        w.mat.uniforms.uOpacity.value = wEmbers * 0.15;
        w.mat.uniforms.uColorA.value.copy(this._curAccent).lerp(this._warmEmberB, 0.35);
        w.mat.uniforms.uColorB.value.copy(this._curKey).lerp(this._warmEmberA, 0.35);
      }
    }

    // 4H. ATMOS: Slow Shooting Stars & Comets
    this.cometGroup.visible = wComets > 0.015;
    if (this.cometGroup.visible) {
      this.cometTailMat.opacity = wComets * 0.72;
      this.cometHeadMat.opacity = wComets * 0.88;
      this.cometHeadMat.color.copy(this._whiteColor).lerp(this._curKey, 0.3);

      const tPos = this.cometTailPosAttr.array;
      const tCol = this.cometTailColAttr.array;
      const hPos = this.cometHeadPosAttr.array;
      const cHeadR = 0.92 + 0.08 * this._curKey.r;
      const cHeadG = 0.94 + 0.06 * this._curKey.g;
      const cHeadB = 0.98;
      const cTailR = this._curRim.r * 0.25;
      const cTailG = this._curRim.g * 0.25;
      const cTailB = this._curRim.b * 0.35;

      for (let i = 0; i < this.cometData.length; i++) {
        const cm = this.cometData[i];
        cm.age += safeDt;
        if (cm.age > cm.duration) {
          this.cometData[i] = this._makeCometSpec(i, false);
        }
        const active = this.cometData[i];
        const i6 = i * 6;
        const i3 = i * 3;

        if (active.age < 0) {
          // Dormant comet parked off-camera so sky remains peaceful and sparse
          tPos[i6] = tPos[i6 + 3] = 0;
          tPos[i6 + 1] = tPos[i6 + 4] = 9999;
          tPos[i6 + 2] = tPos[i6 + 5] = -50;
          hPos[i3] = 0;
          hPos[i3 + 1] = 9999;
          hPos[i3 + 2] = -50;
        } else {
          const p = active.age / active.duration;
          const fade = Math.sin(p * Math.PI);
          const hx = active.startX + active.vx * active.age;
          const hy = active.startY + active.vy * active.age - 0.16 * active.age * active.age;
          const hz = active.startZ + active.vz * active.age;
          const speedLen = Math.hypot(active.vx, active.vy, active.vz) || 1;
          const tx = hx - (active.vx / speedLen) * active.tailLen * fade;
          const ty = hy - (active.vy / speedLen) * active.tailLen * fade;
          const tz = hz - (active.vz / speedLen) * active.tailLen * fade;

          tPos[i6] = hx;
          tPos[i6 + 1] = hy;
          tPos[i6 + 2] = hz;
          tPos[i6 + 3] = tx;
          tPos[i6 + 4] = ty;
          tPos[i6 + 5] = tz;

          tCol[i6] = cHeadR * fade;
          tCol[i6 + 1] = cHeadG * fade;
          tCol[i6 + 2] = cHeadB * fade;
          tCol[i6 + 3] = cTailR * fade * 0.08;
          tCol[i6 + 4] = cTailG * fade * 0.08;
          tCol[i6 + 5] = cTailB * fade * 0.08;

          hPos[i3] = hx;
          hPos[i3 + 1] = hy;
          hPos[i3 + 2] = hz;
        }
      }
      this.cometTailPosAttr.needsUpdate = true;
      this.cometTailColAttr.needsUpdate = true;
      this.cometHeadPosAttr.needsUpdate = true;
    }

    // 4I. ATMOS: Drifting Mist & Cloud Wisps
    this.mistGroup.visible = wMist > 0.015;
    if (this.mistGroup.visible) {
      for (let i = 0; i < this.mistWisps.length; i++) {
        const mw = this.mistWisps[i];
        mw.x += safeDt * mw.speed;
        if (mw.x > 18) mw.x = -18;
        else if (mw.x < -18) mw.x = 18;
        mw.mesh.position.set(
          mw.x,
          mw.baseY + Math.sin(t * 0.14 + mw.phase) * mw.bobAmp,
          mw.z
        );
        mw.mat.uniforms.uTime.value = t;
        mw.mat.uniforms.uOpacity.value = wMist * 0.24;
        mw.mat.uniforms.uColorA.value.copy(this._curRim).lerp(this._whiteColor, 0.35);
        mw.mat.uniforms.uColorB.value.copy(this._curKey).lerp(this._iceTint, 0.45);
      }
    }

    // 4J. ATMOS: Falling Golden Dust & Pollen
    this.pollenGroup.visible = wPollen > 0.015;
    if (this.pollenGroup.visible) {
      this.pollenMat.opacity = wPollen * 0.68;
      this.pollenMat.color.copy(this._pollenGold).lerp(this._curKey, 0.32);
      const pArr = this.pollenPosAttr.array;

      for (let i = 0; i < this.pollenData.length; i++) {
        const pl = this.pollenData[i];
        pl.y -= safeDt * pl.fallSpeed;
        if (pl.y < -10.5) {
          pl.y = 10.5 + Math.random() * 1.5;
          pl.x = (Math.random() - 0.5) * 28 - 1.0;
        }
        const i3 = i * 3;
        pArr[i3] = pl.x + Math.sin(t * pl.swayFreq + pl.phase) * pl.swayAmp;
        pArr[i3 + 1] = pl.y;
        pArr[i3 + 2] = pl.z + Math.cos(t * pl.swayFreq * 0.7 + pl.phase) * pl.swayAmp * 0.5;
      }
      this.pollenPosAttr.needsUpdate = true;
    }

    // 4K. ATMOS: Faint Mathematical Glyph Stardust
    this.glyphDustGroup.visible = wGlyphDust > 0.015;
    if (this.glyphDustGroup.visible) {
      this.glyphDustMat.uniforms.uTime.value = t;
      this.glyphDustMat.uniforms.uOpacity.value = wGlyphDust * 0.36;
      this.glyphDustMat.uniforms.uColorA.value.copy(this._eclipseGold).lerp(this._curKey, 0.4);
      this.glyphDustMat.uniforms.uColorB.value.copy(this._iceTint).lerp(this._curRim, 0.45);

      for (let i = 0; i < this.glyphDustData.length; i++) {
        const gd = this.glyphDustData[i];
        gd.y += safeDt * gd.driftSpeed;
        if (gd.y > 10.2) {
          gd.y = -10.2 - Math.random() * 1.5;
          gd.x = (Math.random() - 0.5) * 26 - 1.0;
        }
        this._dummy.position.set(
          gd.x + Math.sin(t * 0.18 + gd.phase) * gd.swayAmp,
          gd.y,
          gd.z + Math.cos(t * 0.14 + gd.phase) * gd.swayAmp * 0.45
        );
        this._dummy.rotation.set(0, 0, Math.sin(t * gd.tiltSpeed + gd.phase) * 0.24);
        this._dummy.scale.setScalar(gd.scale);
        this._dummy.updateMatrix();
        this.glyphDustMesh.setMatrixAt(i, this._dummy.matrix);
      }
      this.glyphDustMesh.instanceMatrix.needsUpdate = true;
    }

    // 4L. ATMOS: Drifting Gold-Leaf Flecks (fluttering metallic foil catching warm specular glints)
    this.goldLeafGroup.visible = wGoldLeaf > 0.015;
    if (this.goldLeafGroup.visible) {
      this.goldLeafMat.opacity = wGoldLeaf * 0.82;
      this.goldLeafMat.color.copy(this._eclipseGold).lerp(this._curKey, 0.22);
      this.goldLeafMat.emissive.copy(this._pollenGold).lerp(this._curKey, 0.28);

      for (let i = 0; i < this.goldLeafData.length; i++) {
        const gl = this.goldLeafData[i];
        gl.y -= safeDt * gl.fallSpeed;
        gl.x += safeDt * gl.driftX;
        if (gl.y < -10.4) {
          gl.y = 10.4 + Math.random() * 1.5;
          gl.x = (Math.random() - 0.5) * 28;
        }
        if (gl.x > 16.0) gl.x = -16.0;
        else if (gl.x < -16.0) gl.x = 16.0;

        this._dummy.position.set(
          gl.x + Math.sin(t * gl.swayFreq + gl.phase) * gl.swayAmp,
          gl.y + Math.cos(t * gl.swayFreq * 0.8 + gl.phase) * 0.22,
          gl.z + Math.cos(t * gl.swayFreq * 0.65 + gl.phase) * gl.swayAmp * 0.45
        );
        this._dummy.rotation.set(
          t * gl.flutterX + gl.phase,
          t * gl.flutterY + gl.phase * 0.7,
          t * gl.flutterZ
        );
        this._dummy.scale.set(gl.scale, gl.scale * (0.78 + 0.28 * Math.sin(gl.phase)), gl.scale);
        this._dummy.updateMatrix();
        this.goldLeafMesh.setMatrixAt(i, this._dummy.matrix);
      }
      this.goldLeafMesh.instanceMatrix.needsUpdate = true;
    }

    // 4M. ATMOS: Top-Down Pond Water Droplets & Ripples (calm concentric rings + glistening drop splashes over Layer 1)
    this.pondRippleMesh.visible = wPondRipples > 0.01;
    if (this.pondRippleMesh.visible) {
      this.pondRippleMat.uniforms.uTime.value = t;
      this.pondRippleMat.uniforms.uOpacity.value = wPondRipples * 0.92;
      this.pondRippleMat.uniforms.uColorA.value.copy(this._curRim);
      this.pondRippleMat.uniforms.uColorB.value.copy(this._curKey);
    }

    // 5. Compute strict zero-overlap Layer 3 Subject weights & off-center slow-glide paths (Clock 3, 0..22; world 5 = Open Vista)
    // Strict dip-to-clear handoff: outgoing Layer 3 element fades completely out (0..0.46) with a calm breath before
    // the incoming Layer 3 element fades in (0.54..1.0), guaranteeing ZERO overlap between any two Layer 3 worlds.
    const subjOut = smoothSubject <= 0.001 ? 1.0 : 1.0 - THREE.MathUtils.smootherstep(smoothSubject, 0.0, 0.46);
    const subjIn = smoothSubject <= 0.001 ? 0.0 : THREE.MathUtils.smootherstep(smoothSubject, 0.54, 1.0);
    for (let i = 0; i < THREE_WORLDS.length; i++) {
      let target = 0;
      if (this.subjectClock.current.world3d === i) target += subjOut;
      if (this.subjectClock.next.world3d === i) target += subjIn;
      this.worldWeights[i] = THREE.MathUtils.clamp(target, 0, 1);
    }

    // 4N. ATMOS: Ultra-Faint Giant Background Cartographic Globe (timed orbital-approach journey:
    // emerges small & distant, steadily grows across its ~97s stay until reaching full architectural scale at handoff;
    // courtesy-dims smoothly on the exact same frame as Exoplanet/Orrery/Eclipse/Terra)
    this.globeGridGroup.visible = wGlobeGrid > 0.01;
    if (this.globeGridGroup.visible) {
      let globeLife = 1.0;
      if (this.atmosClock.current === 'globeGrid') {
        const frac = THREE.MathUtils.clamp(this.atmosClock.elapsed / Math.max(this.atmosClock.duration, 1.0), 0, 1);
        globeLife = 0.14 + 0.86 * frac;
      } else if (this.atmosClock.next === 'globeGrid') {
        globeLife = smoothAtmos * 0.14;
      }
      const growEase = THREE.MathUtils.lerp(globeLife, THREE.MathUtils.smootherstep(globeLife, 0.0, 1.0), 0.35);
      const globeScale = THREE.MathUtils.lerp(0.24, 1.22, growEase);
      const globeZ = THREE.MathUtils.lerp(-28.0, -19.2, growEase);

      const sphericalConflict = Math.max(
        this.worldWeights[1] || 0,  // Exoplanet
        this.worldWeights[4] || 0,  // Orrery
        this.worldWeights[12] || 0, // Eclipse
        this.worldWeights[22] || 0  // Wireframe Earth (Terra)
      );
      const courtesy = 1.0 - sphericalConflict * 0.72;
      const presenceSwell = 0.78 + 0.28 * THREE.MathUtils.smoothstep(growEase, 0.05, 0.85);
      const vis = wGlobeGrid * courtesy * presenceSwell;

      this.globeGridGroup.position.set(
        THREE.MathUtils.lerp(-0.9, -1.75, growEase) * stageScaleX,
        THREE.MathUtils.lerp(-0.25, 0.30, growEase) + Math.sin(t * 0.022) * 0.30,
        globeZ
      );
      this.globeGridGroup.scale.setScalar(globeScale);
      this.globeGridTilt.rotation.x = THREE.MathUtils.lerp(-0.10, 0.16, growEase);
      this.globeGridSphere.rotation.y = t * 0.024;
      this.globeGridCage.rotation.y = t * 0.024;
      this.globeGridRing.rotation.x = Math.PI * (0.42 + growEase * 0.14);
      this.globeGridRing.rotation.z = t * 0.014;

      this.globeGridMat.uniforms.uTime.value = t;
      this.globeGridMat.uniforms.uOpacity.value = vis * 0.17;
      this.globeGridMat.uniforms.uColorLine.value.copy(this._curRim).lerp(this._whiteColor, 0.28);
      this.globeGridMat.uniforms.uColorFill.value.copy(this._curAccent);
      this.globeGridMat.uniforms.uColorRim.value.copy(this._curKey);
      this.globeGridCageMat.opacity = vis * 0.08;
      this.globeGridCageMat.color.copy(this._curRim);
      this.globeGridRingMat.opacity = vis * 0.10;
      this.globeGridRingMat.color.copy(this._curKey);
    }

    const subjProgA = THREE.MathUtils.clamp(this.subjectClock.elapsed / Math.max(this.subjectClock.duration, 1.0), 0, 1);
    const subjProgB = smoothSubject * 0.18;
    this._evalSubjectAnchor(this.subjectClock.current, subjProgA, stageScaleX, this._subjAnchorA);
    this._evalSubjectAnchor(this.subjectClock.next, subjProgB, stageScaleX, this._subjAnchorB);

    // Universal Layer 3 vs. Layer 1 Sky Moon no-overlap clearance:
    // Whenever a backdrop sky moon (Dunes / Watercolor / Ukiyo-e) is visible, gently keep every Layer 3
    // subject anchor clear of the moon's upper-sky silhouette so top-layer elements never stack over the moon.
    const curBgShader = this.canvasClock.current.shader;
    const nextBgShader = this.canvasClock.next.shader;
    const hasBgMoon = (
      curBgShader === 13 || curBgShader === 16 || curBgShader === 17 || curBgShader === 21 ||
      (smoothCanvas > 0.02 && (nextBgShader === 13 || nextBgShader === 16 || nextBgShader === 17 || nextBgShader === 21))
    );
    const bgMoonWorldX = (this._backdropMoonNdcX || 0) * 11.2 * stageScaleX - 0.8;
    const bgMoonWorldY = (this._backdropMoonNdcY || 0.58) * 6.2;
    if (hasBgMoon) {
      const clearAnchorFromMoon = (anchVec) => {
        const dx = anchVec.x - bgMoonWorldX;
        const prox = Math.exp(-(dx * dx) / 30.0);
        const dy = anchVec.y - bgMoonWorldY;
        const minSepY = 4.6;
        if (prox > 0.01 && Math.abs(dy) < minSepY) {
          anchVec.y -= (minSepY - Math.abs(dy)) * prox;
          anchVec.y = THREE.MathUtils.clamp(anchVec.y, -3.6, 3.4);
        }
      };
      clearAnchorFromMoon(this._subjAnchorA);
      clearAnchorFromMoon(this._subjAnchorB);
    }

    // World 0: Sacred Geometry Tunnel (roaming off-center vanishing axis)
    const wTunnel = this.worldWeights[0];
    this.tunnelGroup.visible = wTunnel > 0.008;
    if (this.tunnelGroup.visible) {
      const anch = this._getWorldAnchor(0);
      this.tunnelOuterMat.uniforms.uOpacity.value = wTunnel * 0.26;
      this.tunnelOuterMat.uniforms.uColorA.value.copy(this._curKey);
      this.tunnelOuterMat.uniforms.uColorB.value.copy(this._curRim);

      this.tunnelInnerMat.uniforms.uOpacity.value = wTunnel * 0.20;
      this.tunnelInnerMat.uniforms.uColorA.value.copy(this._curAccent);
      this.tunnelInnerMat.uniforms.uColorB.value.copy(this._curKey);

      this.tunnelLineMat.uniforms.uOpacity.value = wTunnel * 0.13;
      this.tunnelLineMat.uniforms.uColor.value.copy(this._curRim);

      const farCenterX = anch.x * 1.15 + Math.sin(t * 0.037) * 3.2 + Math.cos(t * 0.017) * 1.4;
      const farCenterY = anch.y * 0.95 + Math.cos(t * 0.031) * 2.2 + Math.sin(t * 0.019) * 1.0;
      const nearCenterX = anch.x * 0.78 + Math.sin(t * 0.029 + 1.4) * 1.8;
      const nearCenterY = anch.y * 0.72 + Math.cos(t * 0.023 + 0.9) * 1.3;

      const flowSpeed = 1.45;
      const archCount = this.tunnelArchetypes.length;
      const rollingFamily = Math.floor(t * 0.032) % archCount;

      for (let i = 0; i < this.tunnelRings.length; i++) {
        const ring = this.tunnelRings[i];
        const ud = ring.userData;
        ring.position.z += safeDt * flowSpeed;

        if (ring.position.z > 10.5) {
          ring.position.z -= this.tunnelSpan;
          const nextArchIdx = (rollingFamily + (i % 3)) % archCount;
          const arch = this.tunnelArchetypes[nextArchIdx];
          ud.outerMesh.geometry = arch.outer;
          ud.innerMesh.geometry = arch.inner;
          ud.innerMesh.rotation.z = arch.innerRot;
          ud.latticeMesh.geometry = arch.filigree;
          ud.eccentricPhase += 0.73;
        }

        const zFactor = THREE.MathUtils.clamp((ring.position.z + 55.5) / this.tunnelSpan, 0, 1);
        const curveT = THREE.MathUtils.smoothstep(zFactor, 0.0, 1.0);

        const spineX = THREE.MathUtils.lerp(farCenterX, nearCenterX, curveT) +
          Math.sin(ring.position.z * 0.065 + t * 0.095) * 1.55;
        const spineY = THREE.MathUtils.lerp(farCenterY, nearCenterY, curveT) +
          Math.cos(ring.position.z * 0.058 + t * 0.082) * 1.15;

        const orbX = Math.cos(t * 0.05 + ud.eccentricPhase) * ud.eccentricRadius;
        const orbY = Math.sin(t * 0.044 + ud.eccentricPhase) * ud.eccentricRadius * 0.75;

        ring.position.x = spineX + orbX;
        ring.position.y = spineY + orbY;

        ring.rotation.z = ud.baseRot + t * ud.spinSpeed * ud.spinDir;
        ring.rotation.x = Math.sin(t * 0.07 + ud.eccentricPhase) * ud.tiltAmp;
        ring.rotation.y = Math.cos(t * 0.06 + ud.eccentricPhase) * ud.tiltAmp;

        const breathScale = 0.78 + 0.42 * Math.sin(zFactor * Math.PI);
        ring.scale.setScalar(breathScale);
      }
    }

    // World 1: Procedural Ringed Exoplanet (off-center wide slow glide + grand fly-by depth arc)
    const wPlanet = this.worldWeights[1];
    this.planetGroup.visible = wPlanet > 0.008;
    if (this.planetGroup.visible) {
      const anch = this._getWorldAnchor(1);
      const flyWave = 0.5 - 0.5 * Math.cos(t * 0.058);
      const planetZ = THREE.MathUtils.lerp(-16.5, 2.0, flyWave * wPlanet);
      const planetX = anch.x + Math.sin(t * 0.041) * 1.35 - flyWave * 0.45;
      const planetY = anch.y + Math.cos(t * 0.036) * 0.85;

      this.planetCoreMat.uniforms.uTime.value = t;
      this.planetCoreMat.uniforms.uOpacity.value = wPlanet * 0.92;
      this.planetCoreMat.uniforms.uKeyColor.value.copy(this._curKey);
      this.planetCoreMat.uniforms.uRimColor.value.copy(this._curRim);
      this.planetCoreMat.uniforms.uAccentColor.value.copy(this._curAccent);

      this.planetAtmoMat.uniforms.uOpacity.value = wPlanet * 0.72;
      this.planetAtmoMat.uniforms.uColorA.value.copy(this._curRim);
      this.planetAtmoMat.uniforms.uColorB.value.copy(this._curKey);

      this.planetRingMat.uniforms.uTime.value = t;
      this.planetRingMat.uniforms.uOpacity.value = wPlanet * 0.9;
      this.planetRingMat.uniforms.uKeyColor.value.copy(this._curKey);
      this.planetRingMat.uniforms.uRimColor.value.copy(this._curRim);

      this.moonMatA.opacity = wPlanet * 0.9;
      this.moonMatA.emissive.copy(this._curRim);
      this.moonMatB.opacity = wPlanet * 0.9;
      this.moonMatB.emissive.copy(this._curKey);

      this.planetSphere.rotation.y = t * 0.055;
      this.planetRing.rotation.z = t * 0.03;
      this.planetGroup.position.set(planetX, planetY, planetZ);
      this.planetGroup.scale.setScalar(0.68 + 0.34 * wPlanet);

      this.moonA.position.set(Math.cos(t * 0.16) * 4.9, Math.sin(t * 0.16) * 1.25, Math.sin(t * 0.16) * 3.8);
      this.moonB.position.set(Math.cos(-t * 0.24 + 2.0) * 3.8, Math.sin(-t * 0.24 + 2.0) * 1.6, Math.sin(-t * 0.24 + 2.0) * 3.1);
    }

    // World 2: Underwater Bioluminescence Reef (widely spaced pelagic jellyfish across distinct ocean quadrants)
    const wBio = this.worldWeights[2];
    this.biolumGroup.visible = wBio > 0.008;
    if (this.biolumGroup.visible) {
      const anch = this._getWorldAnchor(2);
      this.biolumGroup.position.set(anch.x * 0.24, anch.y * 0.20, 0);

      this.jellyBellMat.uniforms.uTime.value = t;
      this.jellyBellMat.uniforms.uOpacity.value = wBio * 0.85;
      this.jellyBellMat.uniforms.uColorA.value.copy(this._curRim);
      this.jellyBellMat.uniforms.uColorB.value.copy(this._curKey);

      this.jellyCoreMat.opacity = wBio * 0.72;
      this.jellyCoreMat.emissive.copy(this._curKey);
      this.tentacleMat.opacity = wBio * 0.42;
      this.tentacleMat.color.copy(this._curRim).lerp(this._curKey, 0.35);

      for (let i = 0; i < this.jellies.length; i++) {
        const j = this.jellies[i];
        const ud = j.userData;
        const driftY = Math.sin(t * ud.speed + ud.phase) * 0.95;
        const driftX = Math.cos(t * ud.speed * 0.7 + ud.phase) * 0.90;
        const driftZ = Math.sin(t * 0.055 + ud.phase) * 2.8;
        j.position.set(ud.basePos.x * stageScaleX + driftX, ud.basePos.y + driftY, ud.basePos.z + driftZ);
        j.rotation.z = Math.sin(t * 0.22 + ud.phase) * 0.18;
        j.rotation.y = t * 0.07 + ud.phase;
      }

      this.planktonMat.opacity = wBio * 0.78;
      this.planktonMat.emissive.copy(this._curRim).lerp(this._curKey, 0.4);
      for (let i = 0; i < this.planktonData.length; i++) {
        const p = this.planktonData[i];
        p.y += safeDt * p.speed;
        if (p.y > 8.5) p.y = -8.5;
        const swayX = Math.sin(t * 0.35 + p.phase) * 0.45;
        const swayZ = Math.cos(t * 0.28 + p.phase) * 0.35;
        const pulseScale = p.scale * (0.75 + 0.35 * Math.sin(t * 1.1 + p.phase));
        this._dummy.position.set(p.x + swayX, p.y, p.z + swayZ);
        this._dummy.rotation.set(t * 0.2 + p.phase, t * 0.15, 0);
        this._dummy.scale.setScalar(pulseScale);
        this._dummy.updateMatrix();
        this.planktonMesh.setMatrixAt(i, this._dummy.matrix);
      }
      this.planktonMesh.instanceMatrix.needsUpdate = true;
    }

    // World 3: Supernova & Relativistic Accretion Vortex (off-center slow glide)
    const wVortex = this.worldWeights[3];
    this.vortexGroup.visible = wVortex > 0.008;
    if (this.vortexGroup.visible) {
      const anch = this._getWorldAnchor(3);
      const vortexDepthWave = 0.5 - 0.5 * Math.cos(t * 0.052 + 1.1);
      const vortexZ = THREE.MathUtils.lerp(-15.0, 1.4, vortexDepthWave * wVortex);
      const vortexX = anch.x + Math.sin(t * 0.038 + 0.7) * 1.3;
      const vortexY = anch.y + Math.cos(t * 0.032) * 0.85;

      this.vortexPointsMat.opacity = wVortex * 0.85;
      this.vortexPoints.rotation.y = t * 0.065;

      this.vortexCoreMat.uniforms.uOpacity.value = wVortex * 0.88;
      this.vortexCoreMat.uniforms.uColorA.value.copy(this._curKey);
      this.vortexCoreMat.uniforms.uColorB.value.copy(this._curAccent);

      this.vortexRingMat.opacity = wVortex * 0.65;
      this.vortexRingMat.color.copy(this._curKey);
      this.vortexRingMat.emissive.copy(this._curRim);

      this.vortexRingA.rotation.x = Math.PI * 0.5 + Math.sin(t * 0.14) * 0.32;
      this.vortexRingA.rotation.y = t * 0.11;
      this.vortexRingB.rotation.y = -t * 0.085;
      this.vortexRingB.rotation.z = Math.cos(t * 0.12) * 0.28;
      this.vortexGroup.position.set(vortexX, vortexY, vortexZ);
      this.vortexGroup.rotation.z = Math.sin(t * 0.04) * 0.24;
      this.vortexGroup.scale.setScalar(0.76 + 0.28 * wVortex);
    }

    // World 4: Celestial Crystal Orrery (off-center slow glide)
    const wOrrery = this.worldWeights[4];
    this.orreryGroup.visible = wOrrery > 0.008;
    if (this.orreryGroup.visible) {
      const anch = this._getWorldAnchor(4);
      const orreryDepthWave = 0.5 - 0.5 * Math.cos(t * 0.055 + 2.3);
      const orreryZ = THREE.MathUtils.lerp(-16.0, 2.0, orreryDepthWave * wOrrery);
      const orreryX = anch.x + Math.cos(t * 0.039) * 1.4;
      const orreryY = anch.y + Math.sin(t * 0.034) * 0.85;

      this.orreryRingMat.uniforms.uOpacity.value = wOrrery * 0.42;
      this.orreryRingMat.uniforms.uColorA.value.copy(this._curKey);
      this.orreryRingMat.uniforms.uColorB.value.copy(this._curRim);

      this.orreryStarMatA.uniforms.uOpacity.value = wOrrery * 0.88;
      this.orreryStarMatA.uniforms.uColorA.value.copy(this._curKey);
      this.orreryStarMatA.uniforms.uColorB.value.copy(this._curAccent);

      this.orreryStarMatB.uniforms.uOpacity.value = wOrrery * 0.84;
      this.orreryStarMatB.uniforms.uColorA.value.copy(this._curRim);
      this.orreryStarMatB.uniforms.uColorB.value.copy(this._curKey);

      this.orreryShardMat.uniforms.uOpacity.value = wOrrery * 0.58;
      this.orreryShardMat.uniforms.uColorA.value.copy(this._curRim);
      this.orreryShardMat.uniforms.uColorB.value.copy(this._curAccent);

      for (let i = 0; i < this.orreryRings.length; i++) {
        const ring = this.orreryRings[i];
        const dir = i % 2 === 0 ? 1 : -1;
        ring.rotation.x += safeDt * (0.04 + i * 0.014) * dir;
        ring.rotation.y += safeDt * (0.055 - i * 0.008) * -dir;
      }

      this.orreryStarA.position.set(Math.cos(t * 0.28) * 0.85, Math.sin(t * 0.22) * 0.35, Math.sin(t * 0.28) * 0.85);
      this.orreryStarB.position.set(-Math.cos(t * 0.28) * 1.15, -Math.sin(t * 0.22) * 0.45, -Math.sin(t * 0.28) * 1.15);

      for (let i = 0; i < this.orreryShards.length; i++) {
        const sh = this.orreryShards[i];
        const ud = sh.userData;
        const ang = t * ud.orbitSpeed + ud.phase;
        const r = ud.orbitRadius;
        sh.position.set(
          Math.cos(ang) * r,
          Math.sin(ang) * r * Math.sin(ud.inclination),
          Math.sin(ang) * r * Math.cos(ud.inclination)
        );
        sh.rotation.y = -ang;
        sh.rotation.z = Math.sin(t * 0.3 + ud.phase) * 0.45;
      }

      this.orreryGroup.position.set(orreryX, orreryY, orreryZ);
      this.orreryGroup.scale.setScalar(0.75 + 0.28 * wOrrery);
    }

    // World 6: Psychedelic Bioluminescent Mushroom Grove (wide horizontal glide along the lower horizon)
    const wMush = this.worldWeights[6];
    this.mushroomGroup.visible = wMush > 0.008;
    if (this.mushroomGroup.visible) {
      const anch = this._getWorldAnchor(6);
      this.mushroomCapMat.uniforms.uTime.value = t;
      this.mushroomCapMat.uniforms.uOpacity.value = wMush * 0.82;
      this.mushroomCapMat.uniforms.uColorA.value.copy(this._curRim);
      this.mushroomCapMat.uniforms.uColorB.value.copy(this._curKey);
      this.mushroomCapMat.uniforms.uColorC.value.copy(this._curAccent);

      this.mushroomStemMat.uniforms.uOpacity.value = wMush * 0.56;
      this.mushroomStemMat.uniforms.uColorA.value.copy(this._curAccent);
      this.mushroomStemMat.uniforms.uColorB.value.copy(this._curRim);

      // Gentle forest floor breathing & off-center horizontal glide
      const groveZ = Math.sin(t * 0.048) * 3.8;
      const mushShiftX = (anch.x + 1.8) * 0.65;
      const mushShiftY = anch.y * 0.22;
      for (let i = 0; i < this.mushrooms.length; i++) {
        const sh = this.mushrooms[i];
        const ud = sh.userData;
        sh.position.set(
          ud.basePos.x + mushShiftX + Math.sin(t * 0.09 + ud.phase) * 0.35,
          ud.basePos.y + mushShiftY + Math.sin(t * 0.18 + ud.phase) * 0.25,
          ud.basePos.z + groveZ + Math.cos(t * 0.06 + ud.phase) * 1.4
        );
        sh.rotation.z = Math.sin(t * 0.22 + ud.phase) * 0.07;
        sh.rotation.y = Math.sin(t * 0.12 + ud.phase) * 0.22;
      }
    }

    // World 7: Swaying Weeping Willow Veil & Unfurling Fractal Fern Fronds (gentle wide canopy drift)
    const wWillow = this.worldWeights[7];
    this.willowGroup.visible = wWillow > 0.008;
    if (this.willowGroup.visible) {
      const anch = this._getWorldAnchor(7);
      this.willowGroup.position.set((anch.x + 1.6) * 0.55, anch.y * 0.16, 0);

      for (let i = 0; i < this.willowStrands.length; i++) {
        const st = this.willowStrands[i];
        st.mat.uniforms.uTime.value = t;
        st.mat.uniforms.uOpacity.value = wWillow * 0.26;
        st.mat.uniforms.uColorA.value.copy(this._curAccent);
        st.mat.uniforms.uColorB.value.copy(this._curKey);
      }

      this.fernMat.uniforms.uOpacity.value = wWillow * 0.42;
      this.fernMat.uniforms.uColorA.value.copy(this._curAccent);
      this.fernMat.uniforms.uColorB.value.copy(this._curKey);

      for (let i = 0; i < this.fernFronds.length; i++) {
        const fr = this.fernFronds[i];
        const ud = fr.userData;
        fr.rotation.z = ud.rotZ + Math.sin(t * 0.28 + ud.phase) * 0.11;
        fr.rotation.y = Math.cos(t * 0.18 + ud.phase) * 0.18;
        const unfurl = ud.scale * (0.90 + 0.12 * Math.sin(t * 0.16 + ud.phase));
        fr.scale.setScalar(unfurl);
      }
    }

    // World 8: Crystalline Icicle Sanctuary (gentle lateral glacial drift)
    const wIce = this.worldWeights[8];
    this.icicleGroup.visible = wIce > 0.008;
    if (this.icicleGroup.visible) {
      const anch = this._getWorldAnchor(8);
      this.icicleGroup.position.set((anch.x + 1.6) * 0.55, anch.y * 0.16, 0);

      this.iceCrystalMat.uniforms.uTime.value = t;
      this.iceCrystalMat.uniforms.uOpacity.value = wIce * 0.62;
      this.iceCrystalMat.uniforms.uColorA.value.copy(this._iceTint).lerp(this._curRim, 0.35);
      this.iceCrystalMat.uniforms.uColorB.value.copy(this._curKey).lerp(this._curRim, 0.55);

      for (let i = 0; i < this.icicles.length; i++) {
        const ic = this.icicles[i];
        ic.position.y = ic.userData.baseY + Math.sin(t * 0.22 + ic.userData.phase) * 0.16;
        ic.rotation.y = t * 0.05 + ic.userData.phase;
      }

      for (let i = 0; i < this.icePrisms.length; i++) {
        const pr = this.icePrisms[i];
        const ud = pr.userData;
        const depthSweep = Math.sin(t * 0.055 + ud.phase) * 3.6;
        pr.position.set(
          ud.basePos.x + Math.sin(t * 0.14 + ud.phase) * 0.75,
          ud.basePos.y + Math.cos(t * 0.18 + ud.phase) * 0.65,
          ud.basePos.z + depthSweep
        );
        pr.rotation.x += safeDt * ud.spinX;
        pr.rotation.y += safeDt * ud.spinY;
      }
    }

    // World 9: Grand Tilted Spiral Galaxy (off-center slow glide)
    const wGalaxy = this.worldWeights[9];
    this.galaxyGroup.visible = wGalaxy > 0.008;
    if (this.galaxyGroup.visible) {
      const anch = this._getWorldAnchor(9);
      const depthSweep = Math.sin(t * 0.048) * 3.4;
      this.galaxyGroup.position.set(
        anch.x + Math.sin(t * 0.065) * 0.95,
        anch.y + Math.cos(t * 0.055) * 0.65,
        -10.2 + depthSweep
      );
      this.galaxyPivot.rotation.x = 1.04 + Math.sin(t * 0.045) * 0.16;
      this.galaxyPivot.rotation.z = -0.22 + Math.cos(t * 0.038) * 0.14;
      this.galaxyStars.rotation.y = t * 0.055;
      this.galaxyHalo.rotation.z = -t * 0.03;

      this.galaxyStarsMat.opacity = wGalaxy * 0.82;
      this.galaxyCoreMat.uniforms.uOpacity.value = wGalaxy * 0.72;
      this.galaxyCoreMat.uniforms.uColorA.value.copy(this._eclipseGold).lerp(this._curKey, 0.4);
      this.galaxyCoreMat.uniforms.uColorB.value.copy(this._curAccent).lerp(this._curRim, 0.4);
      this.galaxyHaloMat.opacity = wGalaxy * 0.14;
      this.galaxyHaloMat.color.copy(this._curRim);
    }

    // World 10: Luminous Sculpted Hearts (off-center slow glide + calm meditative heartbeat pulse)
    const wHearts = this.worldWeights[10];
    this.heartsGroup.visible = wHearts > 0.008;
    if (this.heartsGroup.visible) {
      const anch = this._getWorldAnchor(10);
      this.heartRibbonMat.uniforms.uTime.value = t;
      this.heartRibbonMat.uniforms.uOpacity.value = wHearts * 0.72;
      this.heartRibbonMat.uniforms.uColorA.value.copy(this._heartRose).lerp(this._curKey, 0.48);
      this.heartRibbonMat.uniforms.uColorB.value.copy(this._whiteColor).lerp(this._curRim, 0.55);

      this.heartCoreMat.opacity = wHearts * 0.28;
      this.heartCoreMat.color.copy(this._heartRose).lerp(this._curAccent, 0.45);
      this.heartCoreMat.emissive.copy(this._curKey).lerp(this._heartRose, 0.45);

      for (let i = 0; i < this.sculptedHearts.length; i++) {
        const h = this.sculptedHearts[i];
        const ud = h.userData;
        // Soft double-peak organic heartbeat over a calm ~3.8s cycle
        const beatPhase = (t * 0.26 + ud.phase * 0.15) % 1.0;
        const beat1 = Math.exp(-Math.pow((beatPhase - 0.14) * 14.0, 2));
        const beat2 = Math.exp(-Math.pow((beatPhase - 0.28) * 16.0, 2)) * 0.65;
        const pulseScale = ud.baseScale * (1.0 + (beat1 + beat2) * 0.085);

        const weightX = i === 0 ? 0.85 : 0.45;
        const weightY = i === 0 ? 0.75 : 0.42;
        h.position.set(
          ud.basePos.x + (anch.x + 1.5) * weightX + Math.sin(t * 0.11 + ud.phase) * 0.75,
          ud.basePos.y + anch.y * weightY + Math.cos(t * 0.14 + ud.phase) * 0.55,
          ud.basePos.z + Math.sin(t * 0.055 + ud.phase) * 2.8
        );
        h.scale.setScalar(pulseScale);
        h.rotation.y = Math.sin(t * ud.rotSpeed + ud.phase) * 0.55;
        h.rotation.z = Math.cos(t * 0.09 + ud.phase) * 0.14;
        ud.innerMesh.rotation.y = 0.28 + Math.sin(t * 0.22 + ud.phase) * 0.24;
      }
    }

    // World 12: Solar Eclipse & Diamond Corona (serene right-to-left celestial glide, separated from constellations)
    const wConst = this.worldWeights[11];
    const wEclipse = this.worldWeights[12];
    this.eclipseGroup.visible = wEclipse > 0.008;
    if (this.eclipseGroup.visible) {
      const anch = this._getWorldAnchor(12);
      const depthSweep = Math.sin(t * 0.045) * 2.1;
      // Steady slow right-to-left celestial transit so the moon passes opposite to left-to-right constellations
      const transitSpan = 10.5 * stageScaleX;
      const eclipseFrac = ((t * 0.0075 + 0.18) % 1.0 + 1.0) % 1.0;
      const eclipseX = THREE.MathUtils.lerp(transitSpan * 0.85, -transitSpan * 1.05, eclipseFrac);
      // When overlapping in transition with constellations, glide calmly in the upper sky lane
      const eclipseY = THREE.MathUtils.lerp(anch.y + Math.cos(t * 0.042) * 0.50, 2.55, wConst * 0.85);
      this.eclipseGroup.position.set(eclipseX, eclipseY, -9.6 + depthSweep);

      this.eclipseCoronaMat.uniforms.uTime.value = t;
      this.eclipseCoronaMat.uniforms.uOpacity.value = wEclipse * 0.86;
      this.eclipseCoronaMat.uniforms.uColorCore.value.copy(this._eclipseGold).lerp(this._curKey, 0.38);
      this.eclipseCoronaMat.uniforms.uColorHalo.value.copy(this._warmEmberA).lerp(this._curAccent, 0.52);

      this.eclipseMoonMat.opacity = wEclipse * 0.94;
      this.eclipseRimMat.opacity = wEclipse * 0.48;
      this.eclipseRimMat.color.copy(this._eclipseGold).lerp(this._curKey, 0.35);
      this.eclipseRim.scale.setScalar(1.0 + Math.sin(t * 0.5) * 0.008);
    }

    // World 11: Real-Sky Circumpolar Star-Map Constellations (loose organic celestial wheel turning naturally
    // counter-clockwise around Polaris / North Star; unbroken circular paths & gossamer translucency)
    this.constellationGroup.visible = wConst > 0.008;
    if (this.constellationGroup.visible) {
      const curShader = this.canvasClock.current.shader;
      const nextShader = this.canvasClock.next.shader;
      const hasBackdropMoon = (
        curShader === 13 || curShader === 16 || curShader === 17 || curShader === 21 ||
        (smoothCanvas > 0.02 && (nextShader === 13 || nextShader === 16 || nextShader === 17 || nextShader === 21))
      );

      // World-space coordinates of any visible moon purely for soft shimmer blending (never breaks circular orbits!)
      const bgMoonX = (this._backdropMoonNdcX || 0) * 11.2 * stageScaleX - 0.8;
      const bgMoonY = (this._backdropMoonNdcY || 0.45) * 6.2;

      // Center Polaris hub across full 16:9 widescreen sky
      const poleX = 0.0;
      const poleY = 0.45;
      const poleZ = -10.8;
      const wheelAngle = t * 0.026; // Serene counter-clockwise Northern Hemisphere circumpolar rotation
      const cosW = Math.cos(wheelAngle);
      const sinW = Math.sin(wheelAngle);
      const dprNow = this.renderer ? this.renderer.getPixelRatio() : 1.0;

      this.constellationWheel.position.set(poleX, poleY, poleZ);
      this.constellationWheel.rotation.set(0, 0, wheelAngle);

      for (let i = 0; i < this.constellationItems.length; i++) {
        const item = this.constellationItems[i];
        // Subtle organic depth breathing only (circular x/y path stays 100% pure and unbroken)
        item.group.position.z = item.zOffset + Math.sin(t * 0.024 + item.phase) * 0.45;

        // World-space center of this constellation along its true circular path
        const wx = poleX + item.localX * cosW - item.localY * sinW;
        const wy = poleY + item.localX * sinW + item.localY * cosW;

        // Gentle celestial horizon fade as outer-arc constellations rise & dip near screen margins
        const horizonY = THREE.MathUtils.smoothstep(12.2 - Math.abs(wy), 0.0, 3.6);
        const horizonX = THREE.MathUtils.smoothstep(18.5 * stageScaleX - Math.abs(wx), 0.0, 4.2);

        // Soft translucent shimmer when a moon glides directly across a constellation (orbit stays completely unbroken)
        let targetMoonDim = 1.0;
        const applyMoonShimmer = (mx, my, radSq, weight) => {
          if (weight <= 0.01) return;
          const dx = wx - mx;
          const dy = wy - my;
          const prox = Math.exp(-(dx * dx + dy * dy) / radSq) * weight;
          targetMoonDim = Math.min(targetMoonDim, 1.0 - prox * 0.58);
        };
        if (hasBackdropMoon) {
          applyMoonShimmer(bgMoonX, bgMoonY, 20.0, 1.0);
        }
        if (wEclipse > 0.02) {
          applyMoonShimmer(this.eclipseGroup.position.x, this.eclipseGroup.position.y, 24.0, Math.min(1.0, wEclipse * 1.4));
        }
        if (wPlanet > 0.02) {
          applyMoonShimmer(this.planetGroup.position.x, this.planetGroup.position.y, 20.0, Math.min(1.0, wPlanet * 1.4));
        }
        item.curMoonDim = THREE.MathUtils.damp(item.curMoonDim, targetMoonDim, 2.2, safeDt);

        // Gossamer translucent presence so Layer 1 & Layer 2 shimmer softly right through the star map
        const vis = wConst * horizonY * horizonX * item.curMoonDim;
        item.lineMat.uniforms.uTime.value = t;
        item.lineMat.uniforms.uOpacity.value = vis * 0.40;
        item.lineMat.uniforms.uColorA.value.copy(this._eclipseGold).lerp(this._curKey, 0.35);
        item.lineMat.uniforms.uColorB.value.copy(this._curRim).lerp(this._whiteColor, 0.35);
        item.starMat.uniforms.uTime.value = t;
        item.starMat.uniforms.uPixelRatio.value = dprNow;
        item.starMat.uniforms.uOpacity.value = vis * 0.76;
      }

      this.constellationGroup.position.set(0, 0, 0);
      this.astrolabeRingA.position.set(poleX, poleY, -13.5);
      this.astrolabeRingB.position.set(poleX, poleY, -13.5);
      this.astrolabeMat.opacity = wConst * 0.075;
      this.astrolabeMat.color.copy(this._curRim);
      this.astrolabeRingA.rotation.z = t * 0.020;
      this.astrolabeRingB.rotation.x = 0.58 + t * 0.017;
      this.astrolabeRingB.rotation.y = 0.42 - t * 0.014;
    }

    // World 13: Gliding Bioluminescent Manta Ray (wide off-center pelagic sweep)
    const wManta = this.worldWeights[13];
    this.mantaGroup.visible = wManta > 0.008;
    if (this.mantaGroup.visible) {
      const anch = this._getWorldAnchor(13);
      for (let i = 0; i < this.mantas.length; i++) {
        const m = this.mantas[i];
        const { cfg, mat, spineMat } = m.userData;
        const a = t * cfg.speed + cfg.phase;
        // Wide graceful figure-eight underwater/astral gliding arc spanning opposite quadrants
        const scaledRadX = cfg.radiusX * stageScaleX;
        const px = cfg.offset.x * stageScaleX + anch.x * (i === 0 ? 0.42 : -0.26) + Math.sin(a) * scaledRadX;
        const py = cfg.offset.y + anch.y * (i === 0 ? 0.48 : -0.28) + Math.sin(a * 1.5) * cfg.radiusY;
        const pz = cfg.offset.z + Math.cos(a * 0.85) * cfg.radiusZ;

        // Tangent heading along glide path so the manta always banks naturally into turns
        const dx = Math.cos(a) * scaledRadX * cfg.speed;
        const dy = Math.cos(a * 1.5) * cfg.radiusY * cfg.speed * 1.5;
        const dz = -Math.sin(a * 0.85) * cfg.radiusZ * cfg.speed * 0.85;

        m.position.set(px, py, pz);
        m.rotation.y = Math.atan2(dx, dz);
        m.rotation.x = -Math.atan2(dy, Math.hypot(dx, dz) + 0.001) * 0.65;
        m.rotation.z = -dx * 0.42;

        mat.uniforms.uTime.value = t;
        mat.uniforms.uOpacity.value = wManta * (i === 0 ? 0.78 : 0.46);
        mat.uniforms.uColorBody.value.copy(this._curAccent).lerp(this._mantaGlow, 0.38);
        mat.uniforms.uColorGlow.value.copy(this._mantaGlow).lerp(this._curRim, 0.45);
        spineMat.opacity = wManta * (i === 0 ? 0.34 : 0.18);
        spineMat.color.copy(this._curRim).lerp(this._mantaGlow, 0.45);
      }
    }

    // World 14: Floating Champagne-Gold Musical Notes (aimless drift -> loose breathing heart -> gentle release)
    const wMelody = this.worldWeights[14];
    this.melodyGroup.visible = wMelody > 0.008;
    if (!this.melodyGroup.visible) {
      this.melodyLocalTime = 0;
    } else {
      this.melodyLocalTime += safeDt;
      const anch = this._getWorldAnchor(14);
      // Burnished champagne gold with gentle ~15% translucency so layers underneath shimmer softly through
      this.noteGoldMat.opacity = wMelody * 0.79;
      this.noteGoldMat.depthWrite = false;
      this.noteGoldMat.color.setHex(0xfbe9c7).lerp(this._whiteColor, 0.12);
      this.noteGoldMat.emissive.setHex(0xd9a857).lerp(this._curKey, 0.22).multiplyScalar(0.55);

      this.noteGlowMat.uniforms.uTime.value = t;
      this.noteGlowMat.uniforms.uOpacity.value = wMelody * 0.44;
      this.noteGlowMat.uniforms.uColorA.value.setHex(0xfff4d6).lerp(this._curKey, 0.20);
      this.noteGlowMat.uniforms.uColorB.value.setHex(0xe8be72).lerp(this._curRim, 0.24);

      // Slow 54-second breathing cycle:
      //   0.00..0.30: Aimless floating across the entire art space (~16s)
      //   0.30..0.56: Organic staggered gathering into a loose heart (~14s)
      //   0.56..0.76: Loose heart breathes & lingers gracefully (~11s)
      //   0.76..0.96: Soft release back into aimless floating (~11s)
      const cyclePos = (this.melodyLocalTime / 54.0) % 1.0;

      // Heart center glides symmetrically across the widescreen canvas and stays clear of any upper sky moon
      const heartCenterX = anch.x * 0.38 + Math.sin(t * 0.055) * 0.65;
      const moonDropY = hasBgMoon ? -0.95 : 0.0;
      const heartCenterY = THREE.MathUtils.clamp(anch.y * 0.30 + moonDropY + Math.cos(t * 0.048) * 0.32, -1.65, 0.65);
      const heartBreath = 1.0 + Math.sin(t * 0.38) * 0.038;

      for (let i = 0; i < this.melodyNotes.length; i++) {
        const n = this.melodyNotes[i];

        // Staggered per-note gathering envelope so notes drift in/out organically instead of snapping together
        const cp = ((cyclePos + n.gatherDelay) % 1.0 + 1.0) % 1.0;
        const gatherIn = THREE.MathUtils.smootherstep(cp, 0.28, 0.56);
        const scatterOut = 1.0 - THREE.MathUtils.smootherstep(cp, 0.76, 0.96);
        const form = gatherIn * scatterOut;

        // 1. Aimless free-float coordinates spanning the full canvas
        const wx = n.wanderX * stageScaleX + Math.sin(t * n.driftFreqX + n.phase) * 1.45;
        const wy = n.wanderY + Math.cos(t * n.driftFreqY + n.phase * 1.3) * 1.05;
        const wz = n.wanderZ + Math.sin(t * n.driftFreqZ + n.phase) * 1.35;

        // 2. Loose heart coordinates (notes keep soft individual bobbing & airy separation even when gathered)
        const hx = heartCenterX + n.heartX * heartBreath * stageScaleX + Math.sin(t * 0.24 + n.phase) * 0.26;
        const hy = heartCenterY + n.heartY * heartBreath + Math.cos(t * 0.22 + n.phase * 1.1) * 0.22;
        const hz = n.heartZ + Math.sin(t * 0.16 + n.phase) * 0.45;

        const px = THREE.MathUtils.lerp(wx, hx, form);
        const py = THREE.MathUtils.lerp(wy, hy, form);
        const pz = THREE.MathUtils.lerp(wz, hz, form);
        n.mesh.position.set(px, py, pz);

        // Aimless gentle 3D tumble -> softly faces the viewer with a playful tilted lilt inside the loose heart
        const wanderRx = Math.sin(t * n.wanderSpinX + n.phase) * 0.34;
        const wanderRy = Math.sin(t * n.wanderSpinY + n.phase * 0.8) * 0.62;
        const wanderRz = Math.sin(t * 0.18 + n.phase) * 0.32 + n.wanderTiltZ;

        const heartRx = Math.sin(t * 0.20 + n.phase) * 0.12;
        const heartRy = Math.sin(t * 0.22 + n.phase) * 0.26;
        const heartRz = n.wanderTiltZ * 0.55 + Math.sin(t * 0.16 + n.phase) * 0.10;

        n.mesh.rotation.set(
          THREE.MathUtils.lerp(wanderRx, heartRx, form),
          THREE.MathUtils.lerp(wanderRy, heartRy, form),
          THREE.MathUtils.lerp(wanderRz, heartRz, form)
        );
        n.mesh.scale.setScalar(n.baseScale * (1.0 + form * 0.08));
      }
    }

    // World 15: Schools of Glass Fish (wide airy pelagic spread across the full canvas, never bunched)
    const wFish = this.worldWeights[15];
    this.fishGroup.visible = wFish > 0.008;
    if (this.fishGroup.visible) {
      const anch = this._getWorldAnchor(15);
      this.fishMat.uniforms.uTime.value = t;
      this.fishMat.uniforms.uOpacity.value = wFish * 0.80;
      this.fishMat.uniforms.uColorA.value.copy(this._mantaGlow).lerp(this._curAccent, 0.38);
      this.fishMat.uniforms.uColorB.value.copy(this._iceTint).lerp(this._curKey, 0.35);

      const sweepX = 3.2 * stageScaleX;
      for (let i = 0; i < this.fishData.length; i++) {
        const f = this.fishData[i];
        const a = t * 0.15 * f.speedScale + f.phaseOffset;
        const px = anch.x * 0.26 + Math.sin(a) * sweepX + f.laneX * stageScaleX;
        const py = anch.y * 0.22 + Math.sin(a * 1.4) * 0.85 + f.laneY;
        const pz = -9.4 + Math.cos(a * 0.82) * 3.8 + f.laneZ;

        const dx = Math.cos(a) * sweepX * 0.15 * f.speedScale;
        const dy = Math.cos(a * 1.4) * 0.85 * 0.21 * f.speedScale;
        const dz = -Math.sin(a * 0.82) * 3.8 * 0.123 * f.speedScale;

        this._dummy.position.set(px, py, pz);
        this._dummy.rotation.set(
          -Math.atan2(dy, Math.hypot(dx, dz) + 0.001) * 0.72,
          Math.atan2(dx, dz),
          -dx * 0.20
        );
        this._dummy.scale.setScalar(f.scale);
        this._dummy.updateMatrix();
        this.fishMesh.setMatrixAt(i, this._dummy.matrix);
      }
      this.fishMesh.instanceMatrix.needsUpdate = true;
    }

    // World 16: Fluffy Dandelion Seed Stage Clock (off-center gliding puffball shedding luminous parachute seeds)
    const wDandelion = this.worldWeights[16];
    this.dandelionGroup.visible = wDandelion > 0.008;
    if (this.dandelionGroup.visible) {
      const anch = this._getWorldAnchor(16);

      this.dandCoreMat.uniforms.uTime.value = t;
      this.dandCoreMat.uniforms.uOpacity.value = wDandelion * 0.58;
      this.dandCoreMat.uniforms.uColorA.value.copy(this._eclipseGold).lerp(this._curKey, 0.38);
      this.dandCoreMat.uniforms.uColorB.value.copy(this._whiteColor).lerp(this._curRim, 0.32);

      this.dandAuraMat.uniforms.uTime.value = t;
      this.dandAuraMat.uniforms.uOpacity.value = wDandelion * 0.20;
      this.dandAuraMat.uniforms.uColorA.value.copy(this._whiteColor).lerp(this._eclipseGold, 0.30);
      this.dandAuraMat.uniforms.uColorB.value.copy(this._iceTint).lerp(this._curRim, 0.35);

      this.dandStalkMat.opacity = wDandelion * 0.38;
      this.dandStalkMat.color.copy(this._whiteColor).lerp(this._eclipseGold, 0.28);
      this.dandAcheneMat.opacity = wDandelion * 0.72;
      this.dandAcheneMat.color.copy(this._eclipseGold).lerp(this._curKey, 0.35);
      this.dandFluffMat.opacity = wDandelion * 0.54;
      this.dandFluffMat.color.copy(this._whiteColor).lerp(this._curKey, 0.16);
      this.dandDriftProfileMat.opacity = wDandelion * 0.82;
      this.dandDriftProfileMat.color.copy(this._whiteColor).lerp(this._curKey, 0.18);
      this.dandDriftCapMat.opacity = wDandelion * 0.62;
      this.dandDriftCapMat.color.copy(this._whiteColor).lerp(this._eclipseGold, 0.22);

      const heroX = anch.x + Math.sin(t * 0.085) * 0.65;
      const heroY = anch.y - 0.15 + Math.cos(t * 0.095) * 0.45;
      const heroZ = -7.8 + Math.sin(t * 0.045) * 2.0;
      this.dandelionHero.position.set(heroX, heroY, heroZ);
      this.dandelionHero.rotation.set(
        0.10 + Math.sin(t * 0.12) * 0.08,
        t * 0.045,
        -0.14 + Math.cos(t * 0.16) * 0.07
      );

      // Distant counter-balancing companion puffball
      this.dandelionEcho.position.set(
        (-anch.x * 0.48 - 2.2) * stageScaleX + Math.cos(t * 0.07) * 0.55,
        -anch.y * 0.42 - 0.35 + Math.sin(t * 0.10) * 0.40,
        -13.4 + Math.cos(t * 0.04) * 1.8
      );
      this.dandelionEcho.rotation.set(
        0.16 + Math.cos(t * 0.09) * 0.06,
        -t * 0.035 + 1.4,
        0.18 + Math.sin(t * 0.14) * 0.08
      );

      // Animate 28 free-floating feathery parachute seeds peeling off the hero puffball on a gentle breeze
      for (let i = 0; i < this.dandSeeds.length; i++) {
        const s = this.dandSeeds[i];
        s.age = (s.age + safeDt * s.speed) % 1.0;
        const pAge = s.age;
        const easeOut = 1.0 - Math.pow(1.0 - pAge, 1.55);
        // Smooth emerge at rim & soft dissolve far downwind
        const lifeScale = THREE.MathUtils.smoothstep(pAge, 0.0, 0.12)
          * (1.0 - THREE.MathUtils.smoothstep(pAge, 0.80, 1.0));

        const launchX = heroX + Math.cos(s.launchAngle) * 1.45;
        const launchY = heroY + Math.sin(s.launchAngle) * 1.45;
        const launchZ = heroZ + s.launchZ;

        const breezeSwirlX = Math.sin(t * s.swayFreq + s.phase) * s.swayAmp * pAge;
        const breezeSwirlY = Math.cos(t * s.swayFreq * 0.85 + s.phase) * s.swayAmp * 0.85 * pAge
          + Math.sin(pAge * Math.PI) * 1.15;
        const breezeSwirlZ = Math.sin(t * s.swayFreq * 0.6 + s.phase) * 0.65 * pAge;

        this._dummy.position.set(
          launchX + s.driftX * easeOut + breezeSwirlX,
          launchY + s.driftY * easeOut + breezeSwirlY,
          launchZ + s.driftZ * easeOut + breezeSwirlZ
        );
        this._dummy.rotation.set(
          Math.sin(t * 0.65 + s.phase) * 0.24,
          t * s.spinSpeed + s.phase,
          -0.22 + Math.cos(t * 0.55 + s.phase) * 0.28
        );
        this._dummy.scale.setScalar(Math.max(0.0001, s.scale * lifeScale));
        this._dummy.updateMatrix();
        this.dandDriftProfileMesh.setMatrixAt(i, this._dummy.matrix);
        this.dandDriftCapMesh.setMatrixAt(i, this._dummy.matrix);
      }
      this.dandDriftProfileMesh.instanceMatrix.needsUpdate = true;
      this.dandDriftCapMesh.instanceMatrix.needsUpdate = true;
    }

    // World 17: Drifting Ribbed Seashells (4 widely spaced natural coastal shell species in separate quadrants)
    const wShells = this.worldWeights[17];
    this.seashellGroup.visible = wShells > 0.008;
    if (this.seashellGroup.visible) {
      const anch = this._getWorldAnchor(17);
      const solidDepth = wShells > 0.48;

      // Preserve each shell's natural coastal coloration (coral, tawny-sienna, mahogany-rose, tiger nautilus) softly harmonized by active palette
      for (let m = 0; m < this.shellVariantMats.length; m++) {
        const v = this.shellVariantMats[m];
        v.mat.opacity = wShells * 0.92;
        v.mat.depthWrite = solidDepth;
        v.mat.color.copy(v.baseColor).lerp(this._curRim, 0.12);
        v.mat.emissive.copy(this._curKey).multiplyScalar(0.14);
      }

      this.shellInnerMat.opacity = wShells * 0.94;
      this.shellInnerMat.depthWrite = solidDepth;
      this.shellInnerMat.color.copy(this._whiteColor).lerp(this._curRim, 0.24);
      this.shellInnerMat.emissive.copy(this._curAccent).lerp(this._eclipseGold, 0.45).multiplyScalar(0.28);

      this.shellPearlMat.opacity = wShells * 0.96;
      this.shellPearlMat.depthWrite = solidDepth;
      this.shellPearlMat.emissive.copy(this._eclipseGold).lerp(this._whiteColor, 0.45);

      const baseX = anch.x * 0.30;
      const baseY = anch.y * 0.28;
      const baseZ = -7.4 + Math.sin(t * 0.040) * 1.1;

      // 4 Large Sculpted Shells spaced far apart in 4 distinct quadrants with gentle constrained sway (zero crowding)
      for (let i = 0; i < this.seashellHeroes.length; i++) {
        const h = this.seashellHeroes[i];
        h.root.position.set(
          baseX + h.ox * stageScaleX + Math.sin(t * 0.085 + h.phase) * 0.46,
          baseY + h.oy + Math.cos(t * 0.095 + h.phase) * 0.32,
          baseZ + h.oz + Math.sin(t * 0.065 + h.phase) * 0.50
        );
        h.root.rotation.set(
          t * h.spinX + h.phase,
          t * h.spinY + h.phase * 0.7,
          Math.sin(t * 0.14 + h.phase) * 0.36 + t * h.spinZ * 0.35
        );
        if (h.topHinge && h.botHinge) {
          const openAng = 0.12 + (0.5 + 0.5 * Math.sin(t * h.breatheFreq + h.phase)) * h.maxOpen;
          h.topHinge.rotation.x = openAng * 0.5;
          h.botHinge.rotation.x = -openAng * 0.5;
        }
      }
    }

    // World 18: Woodland Autumn (maple leaves, oak/birch leaves & capped acorns freely wandering with zero overlap)
    const wWoodland = this.worldWeights[18];
    this.woodlandGroup.visible = wWoodland > 0.008;
    if (this.woodlandGroup.visible) {
      // Natural autumn hues softly tinted (~16%) by the active palette, translucent so layers underneath shimmer through
      for (let m = 0; m < this.woodlandLeafMats.length; m++) {
        const entry = this.woodlandLeafMats[m];
        entry.mat.opacity = wWoodland * 0.69;
        entry.mat.color.copy(entry.baseHex).lerp(this._curKey, 0.15).lerp(this._curRim, 0.06);
        entry.mat.emissive.copy(entry.emissiveHex).lerp(this._curKey, 0.22);
      }

      this.woodlandStemMat.opacity = wWoodland * 0.71;
      this.acornNutMat.opacity = wWoodland * 0.75;
      this.acornNutMat.depthWrite = false;
      this.acornNutMat.emissive.copy(this._curKey).multiplyScalar(0.16);

      this.acornCapMat.opacity = wWoodland * 0.77;
      this.acornCapMat.depthWrite = false;
      this.acornCapMat.emissive.copy(this._curRim).multiplyScalar(0.10);

      const wanderHalfW = 7.4 * stageScaleX;
      const wanderHalfH = 3.8;
      this._stepFreeWandering(
        this.woodlandItems,
        safeDt,
        t,
        wanderHalfW,
        wanderHalfH,
        0.55,
        hasBgMoon,
        bgMoonWorldX,
        bgMoonWorldY
      );

      const baseZ = -6.8;
      for (let i = 0; i < this.woodlandItems.length; i++) {
        const item = this.woodlandItems[i];
        item.root.position.set(
          item.x,
          item.y,
          baseZ + item.z + Math.sin(t * 0.11 + item.phase) * 0.35
        );
        // Smooth gentle scale ease at viewport edges so leaves & acorns enter and exit organically
        item.root.scale.setScalar(Math.max(0.001, item.baseScale * (0.25 + 0.75 * item.edgeFade)));

        if (item.isAcorn) {
          item.root.rotation.set(
            Math.sin(t * 0.22 + item.phase) * 0.55 + t * item.spinX * 0.45,
            t * item.spinY + item.phase,
            item.baseAngleZ + Math.cos(t * 0.18 + item.phase) * 0.38
          );
        } else {
          item.root.rotation.set(
            Math.sin(t * 0.32 + item.phase) * 0.58 + t * item.spinX * 0.28,
            t * item.spinY + Math.cos(t * 0.24 + item.phase) * 0.40,
            item.baseAngleZ + Math.sin(t * 0.26 + item.phase * 0.8) * 0.52 + t * item.spinZ * 0.20
          );
        }
      }
    }

    // World 19: Paper-Thin Translucent Playing Cards (freely wandering at varied sizes/angles with occasional flat flips)
    const wArcana = this.worldWeights[19];
    this.arcanaGroup.visible = wArcana > 0.008;
    if (this.arcanaGroup.visible) {
      const wanderHalfW = 7.2 * stageScaleX;
      const wanderHalfH = 3.6;
      this._stepFreeWandering(
        this.arcanaCards,
        safeDt,
        t,
        wanderHalfW,
        wanderHalfH,
        0.65,
        hasBgMoon,
        bgMoonWorldX,
        bgMoonWorldY
      );

      const baseZ = -6.8;
      this._tmpColor.copy(this._eclipseGold).lerp(this._curRim, 0.28);

      for (let i = 0; i < this.arcanaCards.length; i++) {
        const card = this.arcanaCards[i];
        card.root.position.set(
          card.x,
          card.y,
          baseZ + card.z + Math.sin(t * 0.09 + card.phase) * 0.25
        );

        // Per-card translucent opacity + smooth edge fade-in/out when wrapping around the canvas
        const vis = wArcana * card.edgeFade;
        card.faceMat.opacity = vis * 0.80;
        card.rimMat.opacity = vis * 0.52;
        card.rimMat.color.copy(this._tmpColor);

        // Mostly flat-facing at varied tilted 2D angles, with an occasional crisp weightless paper-thin flip
        const cyclePos = (t + card.flipOffset) % card.flipPeriod;
        const flipIdx = Math.floor((t + card.flipOffset) / card.flipPeriod);
        const flipDur = 2.6;
        let flipAngle = (flipIdx % 2) * Math.PI;
        if (cyclePos < flipDur) {
          const pFlip = THREE.MathUtils.smootherstep(cyclePos / flipDur, 0.0, 1.0);
          flipAngle += pFlip * Math.PI;
        }
        flipAngle *= card.flipDir;

        const tiltZ = card.baseAngleZ + Math.sin(t * card.tiltFreq + card.phase) * card.tiltAmp;
        // Zero pitch (rotation.x = 0) keeps every card razor-flat with zero 3D perspective skew
        card.root.rotation.set(0.0, flipAngle, tiltZ);
      }
    }

    // World 20: Twilight Ink-Wash Soaring Raptors (wide serene thermal circles, natural banking & rare slow wingbeats)
    const wRaptors = this.worldWeights[20];
    this.raptorGroup.visible = wRaptors > 0.008;
    if (this.raptorGroup.visible) {
      const anch = this._getWorldAnchor(20);
      for (let i = 0; i < this.raptors.length; i++) {
        const r = this.raptors[i];
        const sp = r.spec;
        const a = t * sp.speed * sp.dir + sp.phase;
        const rx = sp.radiusX * stageScaleX;
        const ry = sp.radiusY;
        const cx = sp.centerX * stageScaleX + anch.x * (i === 0 ? 0.30 : -0.18);
        const cy = sp.centerY + anch.y * (i === 0 ? 0.25 : -0.15);

        // Smooth wide thermal ellipse (or high-altitude figure-8 glide for the falcon)
        let px, py, vx, vy, ax, ay;
        const wRate = sp.speed * sp.dir;
        if (sp.figureEight) {
          px = cx + Math.sin(a) * rx;
          py = cy + Math.sin(a * 2.0) * ry * 0.72 + Math.cos(a * 0.5) * 0.45;
          vx = Math.cos(a) * rx * wRate;
          vy = (Math.cos(a * 2.0) * 2.0 * ry * 0.72 - Math.sin(a * 0.5) * 0.225) * wRate;
          ax = -Math.sin(a) * rx * wRate * wRate;
          ay = (-Math.sin(a * 2.0) * 4.0 * ry * 0.72 - Math.cos(a * 0.5) * 0.1125) * wRate * wRate;
        } else {
          // Gentle elliptical thermal with slow organic center wander so circles never feel mechanical
          px = cx + Math.cos(a) * rx + Math.sin(a * 0.37) * 0.75 * stageScaleX;
          py = cy + Math.sin(a) * ry + Math.cos(a * 0.43) * 0.45;
          vx = (-Math.sin(a) * rx + Math.cos(a * 0.37) * 0.75 * 0.37 * stageScaleX) * wRate;
          vy = (Math.cos(a) * ry - Math.sin(a * 0.43) * 0.45 * 0.43) * wRate;
          ax = (-Math.cos(a) * rx - Math.sin(a * 0.37) * 0.75 * 0.137 * stageScaleX) * wRate * wRate;
          ay = (-Math.sin(a) * ry - Math.cos(a * 0.43) * 0.45 * 0.185) * wRate * wRate;
        }

        // Intermittent slow majestic wingbeat (soars motionless ~10-13s, then 1 graceful deep stroke to ride the thermal)
        const beatCycle = (t + sp.beatOffset) % sp.beatPeriod;
        let beatVal = 0.0;
        let beatVel = 0.0;
        if (beatCycle < sp.beatDur) {
          const p = beatCycle / sp.beatDur; // 0..1
          const env = Math.sin(p * Math.PI); // Smooth ease-in / ease-out envelope
          const stroke = Math.sin(p * Math.PI * 2.0); // One full graceful up-down-return wingbeat
          beatVal = env * stroke;
          beatVel = env * Math.cos(p * Math.PI * 2.0);
        }

        // Gentle thermal altitude rise & subtle lift during each wingbeat
        const pz = sp.baseZ + Math.sin(a * 0.85 + sp.phase) * sp.radiusZ - beatVal * 0.12;
        r.holder.position.set(px, py, pz);

        // Always fly beak-first (+Y along 2D tangent) and bank organically inward into every thermal turn
        const speedMag = Math.hypot(vx, vy) + 0.0001;
        const headingZ = Math.atan2(vy, vx) - Math.PI * 0.5;
        // Signed lateral curvature tells us left vs right turn direction so inside wing banks smoothly inward
        const crossTurn = (vx * ay - vy * ax) / (speedMag * speedMag + 0.08);
        const targetBank = THREE.MathUtils.clamp(crossTurn * 1.45 + Math.sin(a * 1.1) * 0.16, -0.68, 0.68);
        r.curBank = THREE.MathUtils.damp(r.curBank, targetBank, 2.2, safeDt);

        const climbPitch = THREE.MathUtils.clamp((vy / speedMag) * 0.18, -0.22, 0.22);
        r.holder.rotation.set(climbPitch, r.curBank, headingZ);

        // Soft margin fade near outer sky edges
        const edgeFadeX = THREE.MathUtils.smoothstep(13.5 * stageScaleX - Math.abs(px), 0.0, 2.8);
        const edgeFadeY = THREE.MathUtils.smoothstep(7.4 - Math.abs(py), 0.0, 2.0);

        const u = r.mat.uniforms;
        u.uTime.value = t;
        u.uBeat.value = beatVal;
        u.uBeatVel.value = beatVel;
        u.uBank.value = r.curBank;
        u.uOpacity.value = wRaptors * sp.baseOpacity * edgeFadeX * edgeFadeY;
        // Harmonize twilight ink core & sunlit translucent wingtips softly with the active palette
        u.uColorCore.value.copy(r.baseCore).lerp(this._curAccent, 0.14);
        u.uColorMid.value.copy(r.baseMid).lerp(this._curKey, 0.18);
        u.uColorRim.value.copy(r.baseRim).lerp(this._curRim, 0.42);
      }
    }

    // World 21: Rising Yi Peng / Kongming Paper Sky Lanterns (buoyant serene ascent, gentle sway & flickering candle cores)
    const wSkyLanterns = this.worldWeights[21];
    this.skyLanternGroup.visible = wSkyLanterns > 0.008;
    if (this.skyLanternGroup.visible) {
      this.skyLanternBambooMat.opacity = wSkyLanterns * 0.84;
      this.skyLanternWireMat.opacity = wSkyLanterns * 0.72;

      for (let i = 0; i < this.skyLanterns.length; i++) {
        const ln = this.skyLanterns[i];
        // Continuous serene buoyant ascent with seamless wrap below bottom horizon
        ln.y += safeDt * ln.speed;
        const wrapLimit = 8.4 + Math.abs(ln.baseZ) * 0.16;
        if (ln.y > wrapLimit) {
          ln.y = -wrapLimit - (i % 3) * 0.65;
        }

        const swayX = Math.sin(t * ln.swayFreq + ln.phase) * ln.swayAmp
                    + Math.cos(t * ln.swayFreq * 0.53 + ln.phase * 1.7) * ln.swayAmp * 0.35;
        const swayZ = Math.cos(t * ln.swayFreq * 0.78 + ln.phase) * ln.swayAmp * 0.42;
        const px = ln.baseX * stageScaleX + swayX;
        const pz = ln.baseZ + swayZ;
        ln.root.position.set(px, ln.y, pz);

        // Gentle buoyant pendulum lean following horizontal breeze + slow lazy vertical rotation showing bamboo ribs
        const swayVelX = Math.cos(t * ln.swayFreq + ln.phase) * ln.swayAmp * ln.swayFreq;
        ln.root.rotation.set(
          Math.sin(t * 0.32 + ln.phase) * 0.065,
          t * ln.spin + ln.phase,
          THREE.MathUtils.clamp(-swayVelX * 0.55 + Math.cos(t * 0.28 + ln.phase) * 0.04, -0.18, 0.18)
        );

        // Smooth fade-in from below & fade-out high in the twilight sky
        const edgeFadeY = THREE.MathUtils.smoothstep(wrapLimit - Math.abs(ln.y), 0.0, 2.6);
        const vis = wSkyLanterns * ln.baseAlpha * edgeFadeY;

        // Live inner candle flame dance & synced halo pulse
        const flicker = 0.88 + 0.08 * Math.sin(t * 3.1 + ln.phase * 7.3)
                      + 0.05 * Math.cos(t * 5.7 + ln.phase * 11.4);
        ln.flameMesh.scale.set(
          0.92 + 0.10 * Math.sin(t * 4.4 + ln.phase),
          0.86 + 0.22 * flicker,
          0.92 + 0.10 * Math.cos(t * 4.1 + ln.phase)
        );
        ln.flameMat.opacity = vis * 0.94 * flicker;
        ln.haloMat.opacity = vis * 0.30 * flicker;

        const u = ln.shellMat.uniforms;
        u.uTime.value = t;
        u.uOpacity.value = vis;
        // Keep iconic warm candlelight heart while softly harmonizing upper dome tint with the active palette
        u.uColorHot.value.copy(ln.baseHot);
        u.uColorMid.value.copy(ln.baseMid).lerp(this._curKey, 0.14);
        u.uColorTop.value.copy(ln.baseTop).lerp(this._curAccent, 0.20);
      }
    }

    // World 22: Spinning Translucent Wireframe Earth ("Terra" — orbital approach journey:
    // enters small & distant, steadily grows closer across its timed stay until reaching heroic peak size at handoff)
    const wWireEarth = this.worldWeights[22];
    this.wireEarthGroup.visible = wWireEarth > 0.008;
    if (this.wireEarthGroup.visible) {
      const anch = this._getWorldAnchor(22);

      // Continuous 0..1 lifecycle across dip-to-clear fade-in -> full timed stay -> peak-size fade-out
      let earthLife = 1.0;
      if (this.subjectClock.current.world3d === 22) {
        const activeSpan = Math.max(this.subjectClock.duration - this.subjectClock.fadeSec * 0.54, 1.0);
        const activeFrac = THREE.MathUtils.clamp(this.subjectClock.elapsed / activeSpan, 0, 1);
        earthLife = 0.14 + 0.86 * activeFrac;
      } else if (this.subjectClock.next.world3d === 22) {
        earthLife = subjIn * 0.14;
      }
      const growEase = THREE.MathUtils.lerp(earthLife, THREE.MathUtils.smootherstep(earthLife, 0.0, 1.0), 0.35);
      const earthScale = THREE.MathUtils.lerp(0.34, 1.38, growEase);

      // Calm gallery presence left-of-center while approaching smoothly from deep space into low orbit
      const gx = (-2.35 + anch.x * 0.28) * stageScaleX + Math.sin(t * 0.042) * 0.38;
      const gy = THREE.MathUtils.lerp(-0.25, 0.28, growEase) + anch.y * 0.28 + Math.cos(t * 0.036) * 0.28;
      const gz = THREE.MathUtils.lerp(-12.6, -6.8, growEase) + Math.sin(t * 0.028) * 0.30;
      this.wireEarthGroup.position.set(gx, gy, gz);
      this.wireEarthGroup.scale.setScalar(earthScale);

      // Authentic unhurried West-to-East Earth rotation + slow axial hemisphere sweep as we approach
      this.wireEarthSpin.rotation.y = t * 0.066;
      this.wireEarthTilt.rotation.x = THREE.MathUtils.lerp(-0.14, 0.28, growEase) + Math.sin(t * 0.045) * 0.04;
      this.wireEarthOrbitRing.rotation.z = t * 0.055;
      this.wireEarthOrbitRing.scale.setScalar(THREE.MathUtils.lerp(1.16, 0.98, growEase));

      const u = this.wireEarthMat.uniforms;
      u.uTime.value = t;
      u.uOpacity.value = wWireEarth * THREE.MathUtils.lerp(0.74, 0.88, growEase);
      u.uColorLine.value.copy(this._curRim).lerp(this._whiteColor, 0.36);
      u.uColorFill.value.copy(this._curAccent).lerp(this._curKey, 0.25);
      u.uColorRim.value.copy(this._curKey).lerp(this._whiteColor, 0.28);

      this.wireEarthCageMat.opacity = wWireEarth * THREE.MathUtils.lerp(0.16, 0.25, growEase);
      this.wireEarthCageMat.color.copy(this._curRim).lerp(this._whiteColor, 0.20);
      this.wireEarthEqMat.opacity = wWireEarth * THREE.MathUtils.lerp(0.28, 0.44, growEase);
      this.wireEarthEqMat.color.copy(this._eclipseGold).lerp(this._curKey, 0.40);
      this.wireEarthOrbitMat.opacity = wWireEarth * THREE.MathUtils.lerp(0.18, 0.32, growEase);
      this.wireEarthOrbitMat.color.copy(this._curRim);

      // World city lights brighten naturally as you descend closer into orbit
      const cityBloom = THREE.MathUtils.lerp(0.55, 1.0, growEase);
      this.wireEarthCityMat.uniforms.uTime.value = t;
      this.wireEarthCityMat.uniforms.uPixelRatio.value = this.renderer ? this.renderer.getPixelRatio() : 1.0;
      this.wireEarthCityMat.uniforms.uOpacity.value = wWireEarth * 0.92 * cityBloom;
    }
  }

  _tick = () => {
    if (!this.isRunning || this.isDisposed) return;
    if (document.hidden && !this.alwaysRender) {
      // Yield cleanly while tab is hidden in normal desktop browsing
      this.frameId = requestAnimationFrame(this._tick);
      return;
    }
    const nowMs = performance.now();
    const dt = this._lastFrameMs > 0 ? Math.max(0, (nowMs - this._lastFrameMs) * 0.001) : 0.016;
    this._lastFrameMs = nowMs;
    try {
      this._update(dt);
      this.renderer.render(this.scene, this.camera);
      this._frameCount += 1;
      this._presentObsFrame();
    } catch (err) {
      this._lastError = String(err?.message || err);
      if (!this._loggedTickErr) {
        this._loggedTickErr = true;
        console.error('[Gimme-TV] Render frame error:', err);
      }
    }

    if (this.isSoftwareGl) {
      this._afterDraw(this._tick);
    } else {
      this.frameId = requestAnimationFrame(this._tick);
    }
  };

  dispose() {
    this.pause();
    this.isDisposed = true;
    window.removeEventListener('resize', this._onResize);
    if (this._resizeObserver) {
      this._resizeObserver.disconnect();
      this._resizeObserver = null;
    }
    if (this.renderer && this.renderer.domElement) {
      if (this._onContextLost) {
        this.renderer.domElement.removeEventListener('webglcontextlost', this._onContextLost, false);
      }
      if (this._onContextRestored) {
        this.renderer.domElement.removeEventListener('webglcontextrestored', this._onContextRestored, false);
      }
    }

    this.scene.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => m.dispose());
        } else {
          obj.material.dispose();
        }
      }
    });

    if (Array.isArray(this.tunnelArchetypes)) {
      for (let i = 0; i < this.tunnelArchetypes.length; i++) {
        const arch = this.tunnelArchetypes[i];
        if (arch.outer) arch.outer.dispose();
        if (arch.inner) arch.inner.dispose();
        if (arch.filigree) arch.filigree.dispose();
      }
      this.tunnelArchetypes.length = 0;
    }

    if (this.glowTex) this.glowTex.dispose();
    if (this.glyphAtlasTex) this.glyphAtlasTex.dispose();
    if (Array.isArray(this._ownedTextures)) {
      for (let i = 0; i < this._ownedTextures.length; i++) {
        this._ownedTextures[i].dispose();
      }
      this._ownedTextures.length = 0;
    }
    if (this.envRT) this.envRT.dispose();
    this.renderer.dispose();
    if (this.renderer.domElement && this.renderer.domElement.parentNode) {
      this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
    }
    if (this._obs2dCanvas && this._obs2dCanvas.parentNode) {
      this._obs2dCanvas.parentNode.removeChild(this._obs2dCanvas);
    }
    this._obs2dCtx = null;
    this._obs2dCanvas = null;
  }
}
