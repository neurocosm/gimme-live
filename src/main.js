/**
 * Gimme TV - Ambient HUD
 * Clock, Date, and Open-Meteo Weather Engine
 */

// WMO Weather Interpretation Codes (WW)
const WMO_CODE_MAP = {
  0: { label: 'CLEAR SKY', emoji: '☀️', icon: 'sun' },
  1: { label: 'MAINLY CLEAR', emoji: '🌤️', icon: 'sun-cloud' },
  2: { label: 'PARTLY CLOUDY', emoji: '⛅', icon: 'sun-cloud' },
  3: { label: 'OVERCAST', emoji: '☁️', icon: 'cloud' },
  45: { label: 'FOG', emoji: '🌫️', icon: 'fog' },
  48: { label: 'ICY FOG', emoji: '🌫️', icon: 'fog' },
  51: { label: 'LIGHT DRIZZLE', emoji: '🌦️', icon: 'drizzle' },
  53: { label: 'DRIZZLE', emoji: '🌧️', icon: 'drizzle' },
  55: { label: 'DENSE DRIZZLE', emoji: '🌧️', icon: 'drizzle' },
  56: { label: 'FREEZING DRIZZLE', emoji: '🌨️', icon: 'sleet' },
  57: { label: 'HEAVY FREEZING DRIZZLE', emoji: '🌨️', icon: 'sleet' },
  61: { label: 'LIGHT RAIN', emoji: '🌧️', icon: 'rain' },
  63: { label: 'RAIN', emoji: '🌧️', icon: 'rain' },
  65: { label: 'HEAVY RAIN', emoji: '🌧️', icon: 'rain-heavy' },
  66: { label: 'FREEZING RAIN', emoji: '🌨️', icon: 'sleet' },
  67: { label: 'HEAVY FREEZING RAIN', emoji: '🌨️', icon: 'sleet' },
  71: { label: 'LIGHT SNOW', emoji: '🌨️', icon: 'snow' },
  73: { label: 'SNOW', emoji: '❄️', icon: 'snow' },
  75: { label: 'HEAVY SNOW', emoji: '❄️', icon: 'snow' },
  77: { label: 'SNOW FLURRIES', emoji: '❄️', icon: 'snow' },
  80: { label: 'RAIN SHOWERS', emoji: '🌧️', icon: 'rain' },
  81: { label: 'HEAVY SHOWERS', emoji: '🌧️', icon: 'rain-heavy' },
  82: { label: 'VIOLENT SHOWERS', emoji: '🌧️', icon: 'rain-heavy' },
  85: { label: 'SNOW SHOWERS', emoji: '🌨️', icon: 'snow' },
  86: { label: 'HEAVY SNOW SHOWERS', emoji: '❄️', icon: 'snow' },
  95: { label: 'THUNDERSTORM', emoji: '⛈️', icon: 'thunder' },
  96: { label: 'THUNDERSTORM W/ HAIL', emoji: '⛈️', icon: 'thunder' },
  99: { label: 'SEVERE HAILSTORM', emoji: '⛈️', icon: 'thunder' },
};

// DOM Elements
const timeDigitsEl = document.getElementById('hud-time-digits');
const timePeriodEl = document.getElementById('hud-time-period');
const timeSecondsEl = document.getElementById('hud-time-seconds');
const dayTextEl = document.getElementById('hud-day');
const dateTextEl = document.getElementById('hud-date');

const conditionIconEl = document.getElementById('hud-condition-icon');
const weatherCondEl = document.getElementById('hud-weather-condition');
const weatherTempEl = document.getElementById('hud-weather-temp');
const weatherHumidityEl = document.getElementById('hud-weather-humidity');
const weatherPressureEl = document.getElementById('hud-weather-pressure');
const weatherUvEl = document.getElementById('hud-weather-uv');
const buildStampEl = document.getElementById('hud-build-stamp');

/**
 * Update Time & Date
 */
function updateClock() {
  const now = new Date();

  // 12-hour format calculation
  let hours = now.getHours();
  const period = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12; // 0 becomes 12
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');

  if (timeDigitsEl) timeDigitsEl.textContent = `${hours}:${minutes}`;
  if (timePeriodEl) timePeriodEl.textContent = period;
  if (timeSecondsEl) timeSecondsEl.textContent = seconds;

  // Full day name and formatted date
  const dayName = now.toLocaleDateString('en-US', { weekday: 'long' });
  const fullDate = now.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  if (dayTextEl) dayTextEl.textContent = dayName;
  if (dateTextEl) dateTextEl.textContent = fullDate;
}

/**
 * Current Application Build Version (Updated with every release & feature update)
 * Format: v1.MMDDYYYY.HHmm (Eastern Time — America/New_York)
 */
export const APP_BUILD_VERSION = 'v1.12152026.2026';

function formatBuildStamp() {
  return APP_BUILD_VERSION;
}

// Location DOM Element
const locationNameEl = document.getElementById('hud-location-name');

/**
 * Dynamic Coordinates State
 * Defaults to Waltham, MA as baseline fallback
 */
let currentCoordinates = {
  lat: 42.3765,
  lon: -71.2356,
  name: 'WALTHAM, MA',
};

/**
 * Open-Meteo Weather Polling (uses currentCoordinates)
 */
async function fetchWeather() {
  try {
    const endpoint = `https://api.open-meteo.com/v1/forecast?latitude=${currentCoordinates.lat}&longitude=${currentCoordinates.lon}&current=temperature_2m,relative_humidity_2m,weather_code,surface_pressure,uv_index&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=auto`;

    const response = await fetch(endpoint, { cache: 'no-store' });
    if (!response.ok) throw new Error(`Weather response: ${response.status}`);

    const data = await response.json();
    const current = data.current;

    if (current) {
      const tempF = Math.round(current.temperature_2m);
      const humidity = Math.round(current.relative_humidity_2m);
      const code = current.weather_code;

      // Pressure conversion: 1 hPa = 0.02953 inHg
      const pressureVal = current.surface_pressure
        ? (current.surface_pressure * 0.02953).toFixed(2)
        : '--';

      // UV index
      const uvVal = typeof current.uv_index === 'number' ? Math.round(current.uv_index) : 0;

      const mapping = WMO_CODE_MAP[code] || { label: 'OVERCAST', emoji: '☁️', icon: 'cloud' };

      if (weatherTempEl) weatherTempEl.textContent = `${tempF}`;
      if (conditionIconEl) conditionIconEl.textContent = mapping.emoji;
      if (weatherCondEl) weatherCondEl.textContent = mapping.label;
      if (weatherHumidityEl) weatherHumidityEl.textContent = `${humidity}%`;
      if (weatherPressureEl) weatherPressureEl.innerHTML = `${pressureVal}<span class="atmo-unit"> in</span>`;
      if (weatherUvEl) weatherUvEl.innerHTML = `${uvVal}<span class="atmo-unit">uv</span>`;
    }
  } catch (err) {
    console.warn('[HUD Weather] Offline or unable to fetch:', err);
    if (weatherCondEl && weatherTempEl.textContent === '--') {
      weatherCondEl.textContent = 'WEATHER OFFLINE';
    }
  }
}

/**
 * Dynamic Location Detection Pipeline
 * 1. Attempts navigator.geolocation (GPS / Device Geolocation)
 * 2. If denied or unsupported on TV browser, falls back to IP Geolocation (ipwho.is)
 * 3. Reverse geocodes coordinates to City, State
 */
async function detectLocation() {
  let detected = false;

  // 1. Try Browser / TV Geolocation API
  if ('geolocation' in navigator) {
    try {
      const position = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          timeout: 4000,
          maximumAge: 300000,
          enableHighAccuracy: false,
        });
      });

      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      // Reverse geocode via OpenStreetMap Nominatim
      try {
        const revRes = await fetch(
          `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`,
          { headers: { 'User-Agent': 'GimmeTV-AmbientPWA/1.0' } }
        );
        if (revRes.ok) {
          const revData = await revRes.json();
          const addr = revData.address || {};
          const city = addr.city || addr.town || addr.village || addr.municipality || addr.county || 'LOCAL AREA';
          const state = addr['ISO3166-2-lvl4']?.replace('US-', '') || addr.state || '';
          const formattedName = state ? `${city.toUpperCase()}, ${state.toUpperCase()}` : city.toUpperCase();

          currentCoordinates = { lat, lon, name: formattedName };
          if (locationNameEl) locationNameEl.textContent = formattedName;
          detected = true;
          await fetchWeather();
          return;
        }
      } catch (revErr) {
        console.warn('[Location] Reverse geocoding failed, using coords:', revErr);
        currentCoordinates = { lat, lon, name: 'CURRENT LOCATION' };
        if (locationNameEl) locationNameEl.textContent = 'CURRENT LOCATION';
        detected = true;
        await fetchWeather();
        return;
      }
    } catch (geoErr) {
      // Geolocation denied, timed out, or unprompted on TV; proceed to IP fallback
      console.info('[Location] Browser geolocation unavailable, attempting IP location:', geoErr.message);
    }
  }

  // 2. Fallback: Network IP Geolocation
  if (!detected) {
    try {
      const ipRes = await fetch('https://ipwho.is/', { cache: 'no-store' });
      if (ipRes.ok) {
        const ipData = await ipRes.json();
        if (ipData.success && ipData.latitude && ipData.longitude) {
          const city = ipData.city || 'LOCAL';
          const region = ipData.region_code || ipData.region || '';
          const formattedName = region
            ? `${city.toUpperCase()}, ${region.toUpperCase()}`
            : city.toUpperCase();

          currentCoordinates = {
            lat: ipData.latitude,
            lon: ipData.longitude,
            name: formattedName,
          };
          if (locationNameEl) locationNameEl.textContent = formattedName;
          detected = true;
          await fetchWeather();
          return;
        }
      }
    } catch (ipErr) {
      console.warn('[Location] IP geolocation fetch failed:', ipErr);
    }
  }

  // 3. Ultimate Fallback (Default Waltham, MA)
  if (!detected) {
    if (locationNameEl) locationNameEl.textContent = currentCoordinates.name;
    await fetchWeather();
  }
}

// Dual-Buffer Stage Elements
const layerAEl = document.getElementById('layer-a');
const layerBEl = document.getElementById('layer-b');
const backdropAEl = document.getElementById('backdrop-a');
const backdropBEl = document.getElementById('backdrop-b');
const artworkAEl = document.getElementById('artwork-a');
const artworkBEl = document.getElementById('artwork-b');
const stageEl = document.getElementById('stage');

// Bottom-Left Minimal Artwork Caption Elements
const artTitleEl = document.getElementById('hud-art-title');
const artArtistWrapEl = document.getElementById('hud-art-artist-wrap');
const artArtistEl = document.getElementById('hud-art-artist');
const artYearWrapEl = document.getElementById('hud-art-year-wrap');
const artYearEl = document.getElementById('hud-art-year');
const artSourceWrapEl = document.getElementById('hud-art-source-wrap');
const artSourceNameEl = document.getElementById('hud-art-source-name');
const artCaptionEl = document.getElementById('artwork-caption');

// TV Aspect Ratio & Resolution Thresholds (Relaxed for museum canvases, posters, ukiyo-e & botanical plates framed by ambient halo)
const MIN_ASPECT_RATIO = 0.6; // Allows classic 2:3 vertical posters/prints, 4:5 portraits, squares, 4:3, and widescreen; rejects skinny strips
const FULL_BLEED_MIN_RATIO = 1.55; // Auto-fills 16:9 screen edge-to-edge
const FULL_BLEED_MAX_RATIO = 2.25;
const MIN_TV_LONG_EDGE = 720; // Crisp TV resolution on either width or height
const MIN_TV_SHORT_EDGE = 480;

/**
 * Immediate Zero-Wait Baseline Masterworks (Diverse starter pool across art & space)
 */
const BASELINE_MASTERWORKS = [
  {
    id: 'met-436535',
    title: 'Wheat Field with Cypresses',
    artist: 'Vincent van Gogh',
    year: '1889',
    source: 'The Metropolitan Museum of Art',
    sourceIcon: '🏛️',
    providerKey: 'met',
    aspectRatio: 1.27,
    imageUrl: 'https://images.metmuseum.org/CRDImages/ep/web-large/DP-42549-001.jpg',
  },
  {
    id: 'met-436528',
    title: 'Irises',
    artist: 'Vincent van Gogh',
    year: '1890',
    source: 'The Metropolitan Museum of Art',
    sourceIcon: '🏛️',
    providerKey: 'met',
    aspectRatio: 1.26,
    imageUrl: 'https://images.metmuseum.org/CRDImages/ep/web-large/DP346474.jpg',
  },
  {
    id: 'cma-125234',
    title: 'Low Tide at Pourville, near Dieppe',
    artist: 'Claude Monet',
    year: '1882',
    source: 'Cleveland Museum of Art',
    sourceIcon: '🏛️',
    providerKey: 'cma',
    aspectRatio: 1.36,
    imageUrl: 'https://openaccess-cdn.clevelandart.org/1947.196/1947.196_web.jpg',
  },
  {
    id: 'cma-95272',
    title: "Gardener's House at Antibes",
    artist: 'Claude Monet',
    year: '1888',
    source: 'Cleveland Museum of Art',
    sourceIcon: '🏛️',
    providerKey: 'cma',
    aspectRatio: 1.41,
    imageUrl: 'https://openaccess-cdn.clevelandart.org/1916.1044/1916.1044_web.jpg',
  },
  {
    id: 'cma-122351',
    title: 'The Burning of the Houses of Lords and Commons',
    artist: 'Joseph Mallord William Turner',
    year: '1835',
    source: 'Cleveland Museum of Art',
    sourceIcon: '🏛️',
    providerKey: 'cma',
    aspectRatio: 1.35,
    imageUrl: 'https://openaccess-cdn.clevelandart.org/1942.647/1942.647_web.jpg',
  },
  {
    id: 'cma-131338',
    title: 'Flüelen, from the Lake of Lucerne',
    artist: 'Joseph Mallord William Turner',
    year: '1845',
    source: 'Cleveland Museum of Art',
    sourceIcon: '🏛️',
    providerKey: 'cma',
    aspectRatio: 1.64,
    imageUrl: 'https://openaccess-cdn.clevelandart.org/1954.129/1954.129_web.jpg',
  },
  {
    id: 'nasa-carina',
    title: 'Cosmic Cliffs in the Carina Nebula',
    artist: 'NASA / ESA / CSA / STScI',
    year: '2022',
    source: 'NASA Cosmic Library',
    sourceIcon: '🔭',
    providerKey: 'nasa',
    aspectRatio: 1.73,
    imageUrl: 'https://images-assets.nasa.gov/image/PIA14417/PIA14417~medium.jpg',
  },
  {
    id: 'nasa-lagoon',
    title: 'Hubble Reveals Heart of Lagoon Nebula',
    artist: 'NASA / ESA / STScI',
    year: '2017',
    source: 'NASA Cosmic Library',
    sourceIcon: '🔭',
    providerKey: 'nasa',
    aspectRatio: 1.5,
    imageUrl: 'https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e001955/GSFC_20171208_Archive_e001955~medium.jpg',
  },
];

/**
 * Lightweight "Recently Seen" Ring Buffer (IDs only, ~6KB max, zero image caching)
 */
const SEEN_HISTORY_KEY = 'gimme_tv_seen_ids';
const MAX_SEEN_HISTORY = 400;
let seenHistoryList = [];
let seenHistorySet = new Set();

function loadSeenHistory() {
  try {
    const raw = localStorage.getItem(SEEN_HISTORY_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      seenHistoryList = parsed.filter((id) => typeof id === 'string').slice(-MAX_SEEN_HISTORY);
      seenHistorySet = new Set(seenHistoryList);
    }
  } catch (e) {
    console.warn('[Art] Could not read seen history:', e);
  }
}

function recordSeenArtwork(id) {
  if (!id) return;
  if (seenHistorySet.has(id)) {
    seenHistoryList = seenHistoryList.filter((item) => item !== id);
  }
  seenHistoryList.push(id);
  if (seenHistoryList.length > MAX_SEEN_HISTORY) {
    seenHistoryList = seenHistoryList.slice(-MAX_SEEN_HISTORY);
  }
  seenHistorySet = new Set(seenHistoryList);
  try {
    localStorage.setItem(SEEN_HISTORY_KEY, JSON.stringify(seenHistoryList));
  } catch (_) {
    // Ignore storage quota / private mode restrictions
  }
}

function hasRecentlySeen(id) {
  return Boolean(id && seenHistorySet.has(id));
}

/**
 * 13-Source Equal-Seat Maximum Variety Engine
 * Strict rules:
 * 1. Equal seat cap (MAX_ITEMS_PER_PROVIDER = 5) so fast/large APIs never flood the queue.
 * 2. Provider-level round-robin across 13 distinct visual genre seats (museums, V&A design, LOC posters/maps, live Earth, ESO/APOD observatories, natural history, award photography, street art).
 * 3. Hard cooldown: never repeat a provider within 6 slides (~18 min) or an artist within 10 slides.
 * 4. No tail dump: stops dealing once < 3 distinct providers remain, triggering an early fresh refill.
 */
const IS_STATIC_HOST = /(?:github\.io|pages\.dev|netlify\.app|vercel\.app)$/i.test(window.location.hostname);
const PROVIDER_KEYS = IS_STATIC_HOST
  ? [
      'met',
      'cma',
      'smk',
      'vam',
      'loc',
      'locArchive',
      'nasa',
      'earthArt',
      'observatory',
      'naturalHistory',
      'awardPhoto',
      'wikimedia',
    ]
  : [
      'met',
      'cma',
      'smk',
      'smithsonian',
      'vam',
      'loc',
      'locArchive',
      'nasa',
      'earthArt',
      'observatory',
      'naturalHistory',
      'awardPhoto',
      'wikimedia',
    ];
const MAX_ITEMS_PER_PROVIDER = 5;
const PROVIDER_COOLDOWN_WINDOW = 6;
const ARTIST_COOLDOWN_WINDOW = 10;

const providerPools = {
  met: [],
  cma: [],
  smk: [],
  smithsonian: [],
  vam: [],
  loc: [],
  locArchive: [],
  nasa: [],
  earthArt: [],
  observatory: [],
  naturalHistory: [],
  awardPhoto: [],
  wikimedia: [],
};
const queuedIds = new Set();
const usedPages = {
  met: new Set(),
  cma: new Set(),
  smk: new Set(),
  smithsonian: new Set(),
  vam: new Set(),
  loc: new Set(),
  locArchive: new Set(),
  nasa: new Set(),
  earthArt: new Set(),
};

let artworkQueue = [];
let currentQueueIndex = 0;
let activeLayer = 'a'; // Alternates between 'a' and 'b'
let isTransitioning = false;
let isReplenishing = false;
let hasBootAutoAdvanced = false;
let bootUpgradeTimer = null;
let rotationTimer = null;
const ROTATION_INTERVAL_MS = 3 * 60 * 1000; // 3 minutes per slide
const BOOT_UPGRADE_DELAY_MS = 6000; // Auto-advance from starter to fresh remote art after 6s
const REPLENISH_THRESHOLD = 10; // Refill early while queue still has balanced slides

/**
 * Fisher-Yates Shuffle
 */
function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Pick an unused random integer in [minVal, maxVal] for deep API paging
 */
function pickUniqueRandomPage(bucketKey, minVal, maxVal) {
  const used = usedPages[bucketKey];
  if (used.size >= (maxVal - minVal + 1) * 0.8) {
    used.clear();
  }
  for (let attempt = 0; attempt < 25; attempt++) {
    const candidate = Math.floor(Math.random() * (maxVal - minVal + 1)) + minVal;
    if (!used.has(candidate)) {
      used.add(candidate);
      return candidate;
    }
  }
  const fallback = Math.floor(Math.random() * (maxVal - minVal + 1)) + minVal;
  used.add(fallback);
  return fallback;
}

/**
 * Fetch wrapper with strict AbortController timeout so slow APIs never stall boot
 */
async function fetchWithTimeout(url, options = {}, timeoutMs = 6000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Helper to validate dimensions against our relaxed TV framing thresholds
 */
function passesDimensionGate(width, height) {
  const w = Number(width) || 0;
  const h = Number(height) || 0;
  if (w <= 0 || h <= 0) return false;
  const ratio = w / h;
  const longEdge = Math.max(w, h);
  const shortEdge = Math.min(w, h);
  return ratio >= MIN_ASPECT_RATIO && longEdge >= MIN_TV_LONG_EDGE && shortEdge >= MIN_TV_SHORT_EDGE;
}

/**
 * 1. The Metropolitan Museum of Art (v1.1 Elastic Search + Object Details)
 */
async function fetchMetArtworks() {
  const queries = [
    'painting',
    'landscape',
    'impressionism',
    'flowers',
    'woodblock',
    'sea',
    'garden',
    'still life',
    'architecture',
    'night',
    'forest',
    'textile',
    'ceramic',
    'modern',
    'japan',
    'european',
  ];

  try {
    const q = queries[Math.floor(Math.random() * queries.length)];
    const offset = pickUniqueRandomPage('met', 0, 260);
    const searchUrl = `https://collectionapi.metmuseum.org/public/collection/v1.1/search?hasImages=true&isPublicDomain=true&q=${encodeURIComponent(q)}&offset=${offset}&limit=12`;
    const res = await fetchWithTimeout(searchUrl, { cache: 'no-store' }, 6000);
    if (!res.ok) throw new Error(`Met search status: ${res.status}`);
    const json = await res.json();
    const ids = shuffleArray(json.objectIDs || []).slice(0, 8);
    if (ids.length === 0) return [];

    const details = await Promise.allSettled(
      ids.map(async (objectId) => {
        const objRes = await fetchWithTimeout(
          `https://collectionapi.metmuseum.org/public/collection/v1/objects/${objectId}`,
          { cache: 'no-store' },
          5000
        );
        if (!objRes.ok) return null;
        const obj = await objRes.json();
        const imageUrl = obj.primaryImageSmall || obj.primaryImage;
        if (!imageUrl || !obj.isPublicDomain) return null;

        const yearMatch = String(obj.objectDate || '').match(/\b(1[0-9]\d{2}|20\d{2})\b/);
        return {
          id: `met-${obj.objectID}`,
          title: obj.title || 'Untitled',
          artist: obj.artistDisplayName || obj.culture || 'Unknown Artist',
          year: yearMatch ? yearMatch[0] : obj.objectDate ? String(obj.objectDate).slice(0, 20) : '',
          source: 'The Metropolitan Museum of Art',
          sourceIcon: '🏛️',
          providerKey: 'met',
          imageUrl,
        };
      })
    );

    return details
      .filter((r) => r.status === 'fulfilled' && r.value)
      .map((r) => r.value);
  } catch (e) {
    console.warn('[Art] Met fetch failed:', e);
    return [];
  }
}

// (Art Institute of Chicago retired from direct client fetch due to Cloudflare bot/CORS blocking on artic.edu)

/**
 * 3. Cleveland Museum of Art (CMA) - Deep CC0 Open Access
 */
async function fetchCMAArtworks() {
  try {
    const skip = pickUniqueRandomPage('cma', 0, 3200);
    const url = `https://openaccess-api.clevelandart.org/api/artworks/?has_image=1&cc0=1&limit=20&skip=${skip}`;
    const res = await fetchWithTimeout(url, { cache: 'no-store' }, 7000);
    if (!res.ok) throw new Error(`CMA status: ${res.status}`);
    const json = await res.json();
    return (json.data || [])
      .filter((d) => {
        const web = d.images?.web;
        if (!web?.url || !web?.width || !web?.height) return false;
        return passesDimensionGate(web.width, web.height);
      })
      .map((d) => {
        const rawArtist = d.creators && d.creators[0] ? d.creators[0].description : 'Unknown Artist';
        const cleanArtist = rawArtist.split('(')[0].trim() || rawArtist;
        const w = Number(d.images.web.width);
        const h = Number(d.images.web.height);
        return {
          id: `cma-${d.id}`,
          title: d.title || 'Untitled',
          artist: cleanArtist,
          year: d.creation_date || '',
          source: 'Cleveland Museum of Art',
          sourceIcon: '🏛️',
          providerKey: 'cma',
          aspectRatio: w / h,
          imageUrl: d.images.web.url,
        };
      });
  } catch (e) {
    console.warn('[Art] CMA fetch failed:', e);
    return [];
  }
}

/**
 * 4. SMK — Statens Museum for Kunst (National Gallery of Denmark)
 */
async function fetchSMKArtworks() {
  try {
    const offset = pickUniqueRandomPage('smk', 0, 22000);
    const url = `https://api.smk.dk/api/v1/art/search/?keys=*&filters=[has_image:true],[public_domain:true]&offset=${offset}&rows=20`;
    const res = await fetchWithTimeout(url, { cache: 'no-store' }, 6500);
    if (!res.ok) throw new Error(`SMK status: ${res.status}`);
    const json = await res.json();

    return (json.items || [])
      .filter((d) => {
        if (!d.image_thumbnail || !d.image_width || !d.image_height) return false;
        return passesDimensionGate(d.image_width, d.image_height);
      })
      .map((d) => {
        const title =
          d.titles?.find((t) => t.language === 'en')?.title ||
          d.titles?.[0]?.title ||
          'Untitled';
        const artist =
          d.artist?.[0] ||
          d.production?.[0]?.creator ||
          'Unknown Artist';
        const rawDate = d.production_date?.[0]?.period || d.production_date?.[0]?.start || '';
        const yearMatch = String(rawDate).match(/\b(1[4-9]\d{2}|20\d{2})\b/);
        const imageUrl = String(d.image_thumbnail).replace(/\/full\/![0-9]+,\//, '/full/!1200,/');

        return {
          id: `smk-${d.object_number || d.id}`,
          title,
          artist,
          year: yearMatch ? yearMatch[0] : '',
          source: 'National Gallery of Denmark (SMK)',
          sourceIcon: '🏛️',
          providerKey: 'smk',
          aspectRatio: Number(d.image_width) / Number(d.image_height),
          imageUrl,
        };
      });
  } catch (e) {
    console.warn('[Art] SMK fetch failed:', e);
    return [];
  }
}

/**
 * 5. Smithsonian Open Access (via server-side /api/smithsonian proxy)
 */
async function fetchSmithsonianArtworks() {
  // Skip server-side Express proxy route on static hosts (e.g., GitHub Pages) to avoid 404 console noise
  if (IS_STATIC_HOST) return [];
  try {
    const units = [
      { code: 'SAAM', maxStart: 9000 },
      { code: 'CHNDM', maxStart: 9000 },
      { code: 'NASM', maxStart: 900 },
      { code: 'HMSG', maxStart: 320 },
    ];
    const picked = units[Math.floor(Math.random() * units.length)];
    const start = pickUniqueRandomPage('smithsonian', 0, picked.maxStart);
    const url = `./api/smithsonian?unit=${picked.code}&start=${start}&rows=18`;
    const res = await fetchWithTimeout(url, { cache: 'no-store' }, 7000);
    const contentType = res.headers.get('content-type') || '';
    if (!res.ok || !contentType.includes('application/json')) return [];
    const json = await res.json();
    return Array.isArray(json.items) ? json.items : [];
  } catch (_e) {
    return [];
  }
}

/**
 * 6. Victoria & Albert Museum, London (Ukiyo-e, Art Nouveau, Stained Glass, William Morris, Posters & Design)
 */
function formatVAMMakerName(rawName) {
  const cleaned = String(rawName || '').trim();
  if (!cleaned || /^unknown$/i.test(cleaned)) return 'Unknown Artist';
  if (cleaned.includes(',')) {
    const [last, first] = cleaned.split(',').map((s) => s.trim());
    if (first && last && !/^unknown$/i.test(first)) {
      return `${first} ${last}`;
    }
  }
  return cleaned;
}

async function fetchVAMArtworks() {
  const topics = [
    { q: 'ukiyo-e', maxPage: 4 },
    { q: 'art nouveau', maxPage: 20 },
    { q: 'stained glass', maxPage: 25 },
    { q: 'william morris', maxPage: 20 },
    { q: 'art deco', maxPage: 18 },
    { q: 'travel poster', maxPage: 15 },
    { q: 'illuminated manuscript', maxPage: 12 },
    { q: 'japanese screen', maxPage: 8 },
    { q: 'botanical textile', maxPage: 18 },
    { q: 'theatre design', maxPage: 18 },
    { q: 'wallpaper', maxPage: 20 },
    { q: 'kimono', maxPage: 12 },
    { q: 'engraving', maxPage: 25 },
    { q: 'ceramic glaze', maxPage: 18 },
  ];

  try {
    const topic = topics[Math.floor(Math.random() * topics.length)];
    const page = pickUniqueRandomPage('vam', 1, topic.maxPage);
    const buildUrl = (p) =>
      `https://api.vam.ac.uk/v2/objects/search?images_exist=1&q=${encodeURIComponent(topic.q)}&page_size=24&page=${p}`;

    let res = await fetchWithTimeout(buildUrl(page), { cache: 'no-store' }, 6500);
    if (!res.ok) throw new Error(`V&A status: ${res.status}`);
    let json = await res.json();
    let records = Array.isArray(json.records) ? json.records : [];

    if (records.length === 0 && page > 1) {
      res = await fetchWithTimeout(buildUrl(1), { cache: 'no-store' }, 5500);
      if (res.ok) {
        json = await res.json();
        records = Array.isArray(json.records) ? json.records : [];
      }
    }

    const withImages = records.filter((rec) => rec && rec._primaryImageId);
    const highRes = withImages.filter((rec) => rec._images?.imageResolution === 'high');
    const pool = highRes.length >= 4 ? highRes : withImages;

    return shuffleArray(pool)
      .slice(0, 14)
      .map((rec) => {
        const rawTitle = String(rec._primaryTitle || rec.objectType || 'Decorative Arts Object')
          .replace(/^['"\s]+|['"\s]+$/g, '')
          .trim();
        const yearMatch = String(rec._primaryDate || '').match(/\b(1[4-9]|20)\d{2}\b/);
        return {
          id: `vam-${rec.systemNumber || rec._primaryImageId}`,
          title: rawTitle || 'V&A Collection Piece',
          artist: formatVAMMakerName(rec._primaryMaker?.name),
          year: yearMatch ? yearMatch[0] : '',
          source: 'Victoria & Albert Museum',
          sourceIcon: '🏛️',
          providerKey: 'vam',
          imageUrl: `https://framemark.vam.ac.uk/collections/${rec._primaryImageId}/full/!1600,1600/0/default.jpg`,
        };
      });
  } catch (e) {
    console.warn('[Art] V&A fetch failed:', e);
    return [];
  }
}

/**
 * Shared Library of Congress Collection Fetcher
 */
async function fetchLOCCollectionBatch(collections, pageBucketKey, providerKey, defaultIcon) {
  try {
    const col = collections[Math.floor(Math.random() * collections.length)];
    const page = pickUniqueRandomPage(pageBucketKey, 1, col.maxPage);
    const url = `https://www.loc.gov/collections/${col.slug}/?fo=json&c=15&sp=${page}`;
    const res = await fetchWithTimeout(url, { cache: 'no-store' }, 7000);
    if (!res.ok) throw new Error(`LOC (${col.slug}) status: ${res.status}`);
    const json = await res.json();

    return (json.results || [])
      .map((r) => {
        const variants = (r.image_url || [])
          .map((rawUrl) => {
            const match = rawUrl.match(/#h=(\d+)&w=(\d+)/);
            if (!match) return null;
            return {
              url: rawUrl.split('#')[0],
              h: Number(match[1]),
              w: Number(match[2]),
            };
          })
          .filter(Boolean);

        const best =
          variants.find((v) => v.w >= 950 && v.w <= 2200) ||
          variants[variants.length - 1];

        if (!best || !passesDimensionGate(best.w, best.h)) return null;

        const cleanTitle = String(r.title || 'Archival Work')
          .replace(/^\[|\]$/g, '')
          .replace(/[\s,./]+$/, '')
          .trim();
        const yearMatch = String(r.date || '').match(/\b(1[5-9]|20)\d{2}\b/);

        let artist = col.defaultArtist;
        if (col.slug !== 'carol-m-highsmith' && Array.isArray(r.contributor) && r.contributor[0]) {
          const rawContrib = String(r.contributor[0]).trim();
          if (rawContrib.includes(',')) {
            const [last, first] = rawContrib.split(',').map((s) => s.trim());
            if (first && last) {
              artist = `${first} ${last}`.replace(/\b\w/g, (c) => c.toUpperCase());
            }
          } else if (rawContrib.length > 2 && rawContrib.length < 55) {
            artist = rawContrib;
          }
        }

        return {
          id: `loc-${r.id ? r.id.split('/').filter(Boolean).pop() : Math.random()}`,
          title: cleanTitle,
          artist,
          year: yearMatch ? yearMatch[0] : '',
          source: col.sourceLabel,
          sourceIcon: col.sourceIcon || defaultIcon,
          providerKey,
          aspectRatio: best.w / best.h,
          imageUrl: best.url,
        };
      })
      .filter(Boolean);
  } catch (e) {
    console.warn(`[Art] Library of Congress (${providerKey}) fetch failed:`, e);
    return [];
  }
}

/**
 * 7. Library of Congress Photography (Highsmith Modern, 1940s Kodachrome, 1890s Photochroms)
 */
async function fetchLOCPhotography() {
  return fetchLOCCollectionBatch(
    [
      {
        slug: 'carol-m-highsmith',
        maxPage: 1500,
        defaultArtist: 'Carol M. Highsmith',
        sourceLabel: 'Library of Congress',
        sourceIcon: '📷',
      },
      {
        slug: 'photochrom-prints',
        maxPage: 500,
        defaultArtist: 'Photochrom Print Archive',
        sourceLabel: 'Library of Congress Photochrom',
        sourceIcon: '📷',
      },
      {
        slug: 'fsa-owi-color-photographs',
        maxPage: 108,
        defaultArtist: 'FSA / OWI Photographer',
        sourceLabel: 'Library of Congress 1940s Color',
        sourceIcon: '📷',
      },
    ],
    'loc',
    'loc',
    '📷'
  );
}

/**
 * 8. Library of Congress Vintage Posters, Japanese Fine Prints, Antique Maps & Architectural Drawings
 */
async function fetchLOCArchiveArtworks() {
  return fetchLOCCollectionBatch(
    [
      {
        slug: 'works-progress-administration-posters',
        maxPage: 63,
        defaultArtist: 'WPA Federal Art Project',
        sourceLabel: 'Library of Congress WPA Posters',
        sourceIcon: '🎨',
      },
      {
        slug: 'japanese-fine-prints-pre-1915',
        maxPage: 186,
        defaultArtist: 'Edo / Meiji Printmaker',
        sourceLabel: 'Library of Congress Ukiyo-e',
        sourceIcon: '🎨',
      },
      {
        slug: 'discovery-and-exploration',
        maxPage: 16,
        defaultArtist: 'Historic Cartographer',
        sourceLabel: 'Library of Congress Antique Maps',
        sourceIcon: '🗺️',
      },
      {
        slug: 'architecture-design-and-engineering-drawings',
        maxPage: 124,
        defaultArtist: 'Historic Architectural Archive',
        sourceLabel: 'Library of Congress Architecture',
        sourceIcon: '🏛️',
      },
    ],
    'locArchive',
    'locArchive',
    '🗺️'
  );
}

/**
 * 9. NASA Cosmic Library (Deep Query + Random Page Sampling)
 */
function pickBestNASALink(links) {
  if (!Array.isArray(links) || links.length === 0) return null;
  const imgLinks = links.filter((l) => l?.href && /\.(jpe?g|png)$/i.test(l.href));
  if (imgLinks.length === 0) return null;
  return (
    imgLinks.find((l) => /~(medium|large|orig)\.(jpe?g|png)$/i.test(l.href))?.href ||
    imgLinks[0].href
  );
}

async function fetchNASAPhotography() {
  const topics = [
    'nebula',
    'galaxy',
    'hubble',
    'webb',
    'aurora',
    'saturn',
    'jupiter',
    'mars',
    'earth from space',
    'milky way',
    'supernova',
    'apollo',
    'cassini',
    'exoplanet',
    'solar flare',
    'carina',
    'orion',
    'andromeda',
    'lunar',
    'eclipse',
  ];

  try {
    const q = topics[Math.floor(Math.random() * topics.length)];
    const page = pickUniqueRandomPage('nasa', 1, 4);
    const url = `https://images-api.nasa.gov/search?q=${encodeURIComponent(q)}&media_type=image&page=${page}`;
    const res = await fetchWithTimeout(url, { cache: 'no-store' }, 5500);
    if (!res.ok) throw new Error(`NASA status: ${res.status}`);
    const json = await res.json();
    const candidates = (json.collection?.items || []).filter(
      (it) => pickBestNASALink(it.links) && it.data?.[0]
    );

    return shuffleArray(candidates)
      .slice(0, 15)
      .map((it) => {
        const d = it.data[0];
        return {
          id: `nasa-${d.nasa_id || Math.random()}`,
          title: d.title || 'Cosmic Deep Space',
          artist: d.secondary_creator || 'NASA / STScI',
          year: d.date_created ? d.date_created.substring(0, 4) : '',
          source: 'NASA Cosmic Library',
          sourceIcon: '🔭',
          providerKey: 'nasa',
          imageUrl: pickBestNASALink(it.links),
        };
      });
  } catch (e) {
    console.warn('[Art] NASA fetch failed:', e);
    return [];
  }
}

/**
 * 10. Earth as Abstract Art & NASA DSCOVR EPIC Live Sunlit Earth
 */
function describeEarthCentroid(lat, lon) {
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return 'Sunlit Hemisphere';
  if (lat < -55) return 'Southern Ocean & Antarctica';
  if (lat > 55) return 'Arctic & Northern Hemisphere';
  if (lon >= -170 && lon < -115) return 'Eastern Pacific Ocean';
  if (lon >= -115 && lon < -45) return 'The Americas';
  if (lon >= -45 && lon < -12) return 'Atlantic Ocean';
  if (lon >= -12 && lon < 45) return 'Europe, Africa & Mediterranean';
  if (lon >= 45 && lon < 105) return 'Indian Ocean & South Asia';
  if (lon >= 105 && lon <= 155) return 'East Asia & Australia';
  return 'Pacific & Oceania';
}

function formatEpicDate(rawDate) {
  const m = String(rawDate || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return { yyyy: '', mm: '', dd: '', label: '' };
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthIdx = Math.max(0, Math.min(11, Number(m[2]) - 1));
  return {
    yyyy: m[1],
    mm: m[2],
    dd: m[3],
    label: `${months[monthIdx]} ${Number(m[3])}, ${m[1]}`,
  };
}

async function fetchEarthArtPhotography() {
  const results = [];

  // A. NASA DSCOVR EPIC — actual near-live full-disc sunlit Earth from 1 million miles away (L1)
  const epicPromise = (async () => {
    try {
      const res = await fetchWithTimeout('https://epic.gsfc.nasa.gov/api/natural', { cache: 'no-store' }, 6500);
      if (!res.ok) return [];
      const frames = await res.json();
      if (!Array.isArray(frames) || frames.length === 0) return [];
      return shuffleArray(frames)
        .slice(0, 3)
        .map((frame) => {
          const parsed = formatEpicDate(frame.date);
          if (!parsed.yyyy || !frame.image) return null;
          const coords = frame.centroid_coordinates || {};
          const region = describeEarthCentroid(Number(coords.lat), Number(coords.lon));
          return {
            id: `epic-${frame.identifier || frame.image}`,
            title: `Live Sunlit Earth — ${region} (${parsed.label})`,
            artist: 'NOAA DSCOVR / NASA EPIC',
            year: parsed.yyyy,
            source: 'NASA EPIC Live Earth',
            sourceIcon: '🌍',
            providerKey: 'earthArt',
            aspectRatio: 1.0,
            imageUrl: `https://epic.gsfc.nasa.gov/archive/natural/${parsed.yyyy}/${parsed.mm}/${parsed.dd}/jpg/${frame.image}.jpg`,
          };
        })
        .filter(Boolean);
    } catch (_e) {
      return [];
    }
  })();

  // B. Orbital Earth as Art (Landsat / Earth Observatory / ISS Earth Photography + Wikimedia Earth from Space)
  const orbitalTopics = [
    'Landsat desert dunes',
    'Landsat river delta',
    'ISS Earth aurora',
    'Earth Observatory glacier',
    'Earth Observatory coral atoll',
    'Earth Observatory volcano',
    'ISS Earth city lights',
    'Earth from space clouds ocean',
  ];
  const badEarthTitle = /artist concept|diagram|chart|infographic|logo|portrait|astronaut|spacewalk|crew|patch|launch|rocket|press|briefing|illustration/i;

  const orbitalPromise = (async () => {
    try {
      const q = orbitalTopics[Math.floor(Math.random() * orbitalTopics.length)];
      const page = pickUniqueRandomPage('earthArt', 1, 2);
      const url = `https://images-api.nasa.gov/search?q=${encodeURIComponent(q)}&media_type=image&page=${page}`;
      const res = await fetchWithTimeout(url, { cache: 'no-store' }, 5500);
      if (!res.ok) return [];
      const json = await res.json();
      const candidates = (json.collection?.items || []).filter((it) => {
        const d = it.data?.[0];
        const href = pickBestNASALink(it.links);
        if (!d || !href) return false;
        if (badEarthTitle.test(String(d.title || ''))) return false;
        return true;
      });
      return shuffleArray(candidates)
        .slice(0, 6)
        .map((it) => {
          const d = it.data[0];
          return {
            id: `earth-${d.nasa_id || Math.random()}`,
            title: String(d.title || 'Earth from Orbit').trim(),
            artist: d.secondary_creator || 'NASA Earth Observatory / USGS',
            year: d.date_created ? d.date_created.substring(0, 4) : '',
            source: 'Earth as Art (NASA / USGS)',
            sourceIcon: '🌍',
            providerKey: 'earthArt',
            imageUrl: pickBestNASALink(it.links),
          };
        });
    } catch (_e) {
      return [];
    }
  })();

  const wikiEarthPromise = fetchWikimediaCategoryFiles(
    Math.random() < 0.72
      ? { name: 'Category:Featured_pictures_of_Earth_from_space', label: 'Earth from Orbit' }
      : { name: 'Category:NASA_Earth_Observatory', label: 'Earth Observatory' },
    'Earth as Art (Orbital Archive)',
    '🌍',
    'earthArt'
  );

  const [epicItems, orbitalItems, wikiEarthItems] = await Promise.all([
    epicPromise,
    orbitalPromise,
    wikiEarthPromise,
  ]);

  results.push(
    ...shuffleArray(epicItems).slice(0, 2),
    ...shuffleArray([...orbitalItems, ...wikiEarthItems]).slice(0, 5)
  );
  return shuffleArray(results);
}

/**
 * Strip HTML tags from Wikimedia Commons / RSS metadata fields
 */
function stripHtml(raw) {
  if (!raw) return '';
  const doc = new DOMParser().parseFromString(String(raw), 'text/html');
  return (doc.body.textContent || '').replace(/\s+/g, ' ').trim();
}

/**
 * Clean up Wikimedia file/object titles for gallery-grade captions
 */
function cleanWikiTitle(rawTitle, fallbackLabel) {
  let title = stripHtml(rawTitle)
    .replace(/^File:/i, '')
    .replace(/\.(jpe?g|png|webp|gif|tif|tiff)$/i, '')
    .replace(/\s*-\s*panoramio\s*\(\d+\)\s*$/i, '')
    .replace(/\s*\(\d{6,}\)\s*$/, '')
    .replace(/_/g, ' ')
    .trim();

  if (!title || /^[\d\s_-]+(o|n)?(-\d+)?$/i.test(title) || /^(IMG|DSC|DSCF|PXL|MVIMG)[_\s-]?\d+/i.test(title)) {
    return fallbackLabel;
  }
  return title;
}

/**
 * Generate random timestamp window for deep Wikimedia Commons category exploration
 */
function getRandomWikiStartIso() {
  const year = 2012 + Math.floor(Math.random() * 14); // 2012..2025
  const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
  const day = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0');
  return `${year}-${month}-${day}T00:00:00Z`;
}

/**
 * Polite Wikimedia API Stagger Queue (prevents concurrent bursts triggering HTTP 429)
 */
let wikimediaQueueTail = Promise.resolve();
function enqueueWikimediaFetch(taskFn) {
  const run = wikimediaQueueTail.then(
    () => taskFn(),
    () => taskFn()
  );
  wikimediaQueueTail = run
    .catch(() => {})
    .then(() => new Promise((resolve) => setTimeout(resolve, 350)));
  return run;
}

/**
 * Shared Wikimedia Commons Category File Fetcher
 */
async function fetchWikimediaCategoryFiles(cat, sourceLabel, sourceIcon, providerKey = 'wikimedia') {
  const buildUrl = (useTimestampWindow) => {
    const base =
      `https://commons.wikimedia.org/w/api.php?action=query&generator=categorymembers` +
      `&gcmtitle=${encodeURIComponent(cat.name)}&gcmtype=file&gcmnamespace=6&gcmlimit=16` +
      `&prop=imageinfo&iiprop=url|size|mime|extmetadata&iiurlwidth=1600&format=json&origin=*`;
    if (!useTimestampWindow) return base;
    const dir = Math.random() < 0.5 ? 'ascending' : 'descending';
    return `${base}&gcmsort=timestamp&gcmdir=${dir}&gcmstart=${encodeURIComponent(getRandomWikiStartIso())}`;
  };

  const parseResponse = (json) => {
    const pages = Object.values(json.query?.pages || {});
    return pages
      .filter((p) => {
        const ii = p.imageinfo?.[0];
        if (!ii || !ii.thumburl || !ii.mime?.startsWith('image/') || ii.mime === 'image/svg+xml') {
          return false;
        }
        const w = ii.thumbwidth || ii.width || 0;
        const h = ii.thumbheight || ii.height || 0;
        return passesDimensionGate(w, h);
      })
      .map((p) => {
        const ii = p.imageinfo[0];
        const meta = ii.extmetadata || {};
        const w = ii.thumbwidth || ii.width;
        const h = ii.thumbheight || ii.height;

        const rawTitle = meta.ObjectName?.value || p.title;
        const title = cleanWikiTitle(rawTitle, cat.label);

        let artist = stripHtml(meta.Artist?.value || '')
          .replace(/^User:/i, '')
          .replace(/\s*\([^)]*\)\s*/g, ' ')
          .trim();
        if (!artist || /^unknown$/i.test(artist) || artist.length > 60) {
          artist = cat.defaultArtist || 'Unknown Artist';
        }

        const rawDate = stripHtml(meta.DateTimeOriginal?.value || '');
        const yearMatch = rawDate.match(/\b(1[6-9]|20)\d{2}\b/);
        const year = yearMatch ? yearMatch[0] : '';

        return {
          id: `wiki-${p.pageid}`,
          title,
          artist,
          year,
          source: sourceLabel,
          sourceIcon,
          providerKey,
          aspectRatio: w / h,
          imageUrl: ii.thumburl,
        };
      });
  };

  try {
    const res = await enqueueWikimediaFetch(() =>
      fetchWithTimeout(buildUrl(true), { cache: 'no-store' }, 5500)
    );
    if (!res.ok) throw new Error(`Wikimedia status: ${res.status}`);
    let items = parseResponse(await res.json());

    if (items.length < 3) {
      const fallbackRes = await enqueueWikimediaFetch(() =>
        fetchWithTimeout(buildUrl(false), { cache: 'no-store' }, 5000)
      );
      if (fallbackRes.ok) {
        const fallbackItems = parseResponse(await fallbackRes.json());
        if (fallbackItems.length > items.length) items = fallbackItems;
      }
    }
    return items;
  } catch (e) {
    console.warn(`[Art] Wikimedia fetch failed (${cat.name}):`, e);
    return [];
  }
}

/**
 * 11. Ground-Based Night-Sky Observatories (ESO Picture of the Week + NASA APOD Archive)
 */
async function fetchESORssFeed(feedUrl, sourceLabel) {
  try {
    const res = await fetchWithTimeout(feedUrl, { cache: 'no-store' }, 6500);
    if (!res.ok) return [];
    const xmlText = await res.text();
    const doc = new DOMParser().parseFromString(xmlText, 'text/xml');
    const itemNodes = Array.from(doc.querySelectorAll('item'));

    return itemNodes
      .map((node) => {
        const title = (node.querySelector('title')?.textContent || '').trim();
        const link = (node.querySelector('link')?.textContent || '').trim();
        const pubDate = (node.querySelector('pubDate')?.textContent || '').trim();

        // Only actual image releases (skip videos and seasonal greeting cards)
        if (!link.includes('/public/images/') || /greeting/i.test(link) || /greeting/i.test(title)) {
          return null;
        }
        const slug = link.split('/').filter(Boolean).pop();
        if (!slug) return null;

        const yearMatch = pubDate.match(/\b(20\d{2})\b/);
        return {
          id: `eso-${slug}`,
          title: title || 'ESO Observatory Night Sky',
          artist: 'European Southern Observatory (ESO)',
          year: yearMatch ? yearMatch[0] : '',
          source: sourceLabel,
          sourceIcon: '🌌',
          providerKey: 'observatory',
          imageUrl: `https://cdn.eso.org/images/screen/${slug}.jpg`,
        };
      })
      .filter(Boolean);
  } catch (e) {
    console.warn('[Art] ESO feed fetch failed:', e);
    return [];
  }
}

async function fetchObservatoryPhotography() {
  const esoFeedUrl =
    Math.random() < 0.7
      ? 'https://www.eso.org/public/images/potw/feed/'
      : 'https://www.eso.org/public/images/feed/';

  const [esoItems, apodItems] = await Promise.all([
    fetchESORssFeed(esoFeedUrl, 'ESO Observatory'),
    fetchWikimediaCategoryFiles(
      {
        name: 'Category:Astronomy_Picture_of_the_Day',
        label: 'Astronomy Picture of the Day',
        defaultArtist: 'NASA APOD',
      },
      'NASA Astronomy Picture of the Day',
      '🌌',
      'observatory'
    ),
  ]);

  return shuffleArray([
    ...shuffleArray(esoItems).slice(0, 4),
    ...shuffleArray(apodItems).slice(0, 4),
  ]);
}

/**
 * 12. Natural History & Botanical Plates (Ernst Haeckel, Audubon, Redouté, Antique Flora)
 */
async function fetchNaturalHistoryPlates() {
  const archives = [
    {
      name: 'Category:Kunstformen_der_Natur',
      label: 'Kunstformen der Natur',
      sourceLabel: 'Ernst Haeckel — Natural History',
      defaultArtist: 'Ernst Haeckel',
    },
    {
      name: 'Category:The_Birds_of_America',
      label: 'Birds of America Plate',
      sourceLabel: 'Audubon — Birds of America',
      defaultArtist: 'John James Audubon',
    },
    {
      name: 'Category:Les_Roses_(Redouté)',
      label: 'Botanical Rose Plate',
      sourceLabel: 'Redouté Botanical Archive',
      defaultArtist: 'Pierre-Joseph Redouté',
    },
    {
      name: 'Category:Botanical_illustrations',
      label: 'Botanical Plate',
      sourceLabel: 'Botanical Illustration Archive',
      defaultArtist: 'Natural History Archive',
    },
  ];

  const picked = archives[Math.floor(Math.random() * archives.length)];
  return fetchWikimediaCategoryFiles(picked, picked.sourceLabel, '🌿', 'naturalHistory');
}

/**
 * 13. Award-Winning Wildlife, Macro, Landscape & Architectural Heritage Photography
 */
async function fetchAwardPhotography() {
  const awardCategories = [
    { name: 'Category:Featured_pictures_of_landscapes', label: 'Featured Landscape', sourceLabel: 'Wikimedia Featured Landscapes' },
    { name: 'Category:Featured_pictures_of_mountains', label: 'Mountain Panorama', sourceLabel: 'Wikimedia Featured Mountains' },
    { name: 'Category:Featured_pictures_of_flowers', label: 'Botanical Macro', sourceLabel: 'Wikimedia Macro Photography' },
    { name: 'Category:Featured_pictures_of_bridges', label: 'Architectural Bridge', sourceLabel: 'Wikimedia Architectural Photo' },
    { name: 'Category:Featured_pictures_of_castles', label: 'Historic Castle', sourceLabel: 'Wikimedia Heritage Photo' },
    { name: 'Category:Featured_pictures_of_architecture', label: 'Architectural Study', sourceLabel: 'Wikimedia Architectural Photo' },
    { name: 'Category:Featured_pictures_of_natural_phenomena', label: 'Natural Phenomenon', sourceLabel: 'Wikimedia Natural Phenomena' },
    { name: 'Category:Images_from_Wiki_Loves_Earth_2023', label: 'Wiki Loves Earth', sourceLabel: 'Wiki Loves Earth' },
    { name: 'Category:Images_from_Wiki_Loves_Monuments_2023', label: 'Wiki Loves Monuments', sourceLabel: 'Wiki Loves Monuments' },
  ];

  const picked = awardCategories[Math.floor(Math.random() * awardCategories.length)];
  return fetchWikimediaCategoryFiles(picked, picked.sourceLabel, '📸', 'awardPhoto');
}

/**
 * 14. Wikimedia Commons Street Art, Murals & Featured Pictures
 */
async function fetchWikimediaUnified() {
  const streetCategories = [
    { name: 'Category:Street_art', label: 'Street Art', sourceLabel: 'Wikimedia Street Art', icon: '🎨' },
    { name: 'Category:Murals', label: 'Wall Mural', sourceLabel: 'Wikimedia Murals', icon: '🎨' },
    { name: 'Category:East_Side_Gallery', label: 'East Side Gallery Mural', sourceLabel: 'East Side Gallery', icon: '🎨' },
    { name: 'Category:Street_art_in_London', label: 'London Street Art', sourceLabel: 'Wikimedia Street Art', icon: '🎨' },
    { name: 'Category:Street_art_in_New_York_City', label: 'NYC Street Art', sourceLabel: 'Wikimedia Street Art', icon: '🎨' },
    { name: 'Category:Street_art_in_Berlin', label: 'Berlin Street Art', sourceLabel: 'Wikimedia Street Art', icon: '🎨' },
    { name: 'Category:Street_art_in_Melbourne', label: 'Melbourne Street Art', sourceLabel: 'Wikimedia Street Art', icon: '🎨' },
    { name: 'Category:Graffiti', label: 'Graffiti Art', sourceLabel: 'Wikimedia Street Art', icon: '🎨' },
    { name: 'Category:Contemporary_art', label: 'Contemporary Art', sourceLabel: 'Wikimedia Contemporary Art', icon: '🎨' },
    {
      name: 'Category:Featured_pictures_on_Wikimedia_Commons',
      label: 'Featured Picture',
      sourceLabel: 'Wikimedia Featured Pictures',
      icon: '📷',
    },
  ];

  const picked = streetCategories[Math.floor(Math.random() * streetCategories.length)];
  return fetchWikimediaCategoryFiles(picked, picked.sourceLabel, picked.icon, 'wikimedia');
}

/**
 * Apply artwork assets to buffer layer (a or b)
 * Automatically switches between full-bleed cover (16:9-ish) and contain+halo (4:5 / 1:1 / 4:3)
 */
function applyArtworkToLayer(layerKey, artwork, naturalRatio = null) {
  if (!artwork || !artwork.imageUrl) return;

  const ratio = naturalRatio || artwork.aspectRatio || 1.5;
  const shouldFillCover = ratio >= FULL_BLEED_MIN_RATIO && ratio <= FULL_BLEED_MAX_RATIO;

  const backdropEl = layerKey === 'a' ? backdropAEl : backdropBEl;
  const foregroundEl = layerKey === 'a' ? artworkAEl : artworkBEl;

  if (backdropEl) {
    backdropEl.style.backgroundImage = `url("${artwork.imageUrl}")`;
  }
  if (foregroundEl) {
    foregroundEl.classList.toggle('fill-cover', shouldFillCover);
    foregroundEl.src = artwork.imageUrl;
  }
}

/**
 * Update Bottom-Left Minimal Artwork Caption
 */
function updateArtworkHUD(artwork) {
  if (!artwork) return;

  if (artTitleEl) artTitleEl.textContent = artwork.title || 'Untitled';

  const hasArtist = Boolean(artwork.artist && artwork.artist !== 'Unknown Artist');
  const hasYear = Boolean(artwork.year);

  if (artArtistWrapEl) {
    artArtistWrapEl.style.display = hasArtist || hasYear ? 'inline' : 'none';
  }
  if (artArtistEl) {
    artArtistEl.textContent = hasArtist ? artwork.artist : '';
  }
  if (artYearWrapEl && artYearEl) {
    if (hasYear) {
      artYearEl.textContent = artwork.year;
      artYearWrapEl.style.display = 'inline';
      artYearWrapEl.firstChild.textContent = hasArtist ? ', ' : '';
    } else {
      artYearWrapEl.style.display = 'none';
    }
  }

  if (artSourceWrapEl && artSourceNameEl) {
    if (artwork.source) {
      artSourceNameEl.textContent = artwork.source;
      artSourceWrapEl.style.display = 'inline';
    } else {
      artSourceWrapEl.style.display = 'none';
    }
  }
}

/**
 * Preload an image URL into browser memory with safety timeout & relaxed TV dimension gate
 */
function preloadImage(url, timeoutMs = 5500) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.referrerPolicy = 'no-referrer';
    const timer = setTimeout(() => {
      img.onload = null;
      img.onerror = null;
      reject(new Error('Preload timed out for ' + url));
    }, timeoutMs);

    img.onload = () => {
      clearTimeout(timer);
      const w = img.naturalWidth || 0;
      const h = img.naturalHeight || 0;
      const ratio = h > 0 ? w / h : 0;

      if (!passesDimensionGate(w, h)) {
        reject(new Error(`Unsuitable dimensions (${w}x${h}, ratio ${ratio.toFixed(2)})`));
        return;
      }

      resolve({ img, ratio });
    };
    img.onerror = () => {
      clearTimeout(timer);
      reject(new Error('Failed to load ' + url));
    };
    img.src = url;
  });
}

/**
 * Commit artwork to target layer, cross-fade buffers, update caption, and record seen ID
 */
function commitLayerTransition(targetLayerKey, artwork, ratio) {
  applyArtworkToLayer(targetLayerKey, artwork, ratio);
  recordSeenArtwork(artwork.id);

  if (targetLayerKey === 'a') {
    if (layerAEl) {
      layerAEl.classList.add('active');
      layerAEl.setAttribute('aria-hidden', 'false');
    }
    if (layerBEl) {
      layerBEl.classList.remove('active');
      layerBEl.setAttribute('aria-hidden', 'true');
    }
    activeLayer = 'a';
  } else {
    if (layerBEl) {
      layerBEl.classList.add('active');
      layerBEl.setAttribute('aria-hidden', 'false');
    }
    if (layerAEl) {
      layerAEl.classList.remove('active');
      layerAEl.setAttribute('aria-hidden', 'true');
    }
    activeLayer = 'b';
  }

  if (artCaptionEl) {
    artCaptionEl.style.opacity = '0';
    setTimeout(() => {
      updateArtworkHUD(artwork);
      artCaptionEl.style.opacity = '1';
    }, 350);
  } else {
    updateArtworkHUD(artwork);
  }

  setTimeout(() => {
    isTransitioning = false;
  }, 1600);
}

/**
 * Dual-Buffer Cross-Fade Transition with Memory Pruning & Rolling Replenishment
 */
async function transitionToNextArtwork(skipCount = 0) {
  if (isTransitioning || artworkQueue.length === 0) return;

  hasBootAutoAdvanced = true;
  if (bootUpgradeTimer) {
    clearTimeout(bootUpgradeTimer);
    bootUpgradeTimer = null;
  }

  const targetLayerKey = activeLayer === 'a' ? 'b' : 'a';

  if (skipCount > 12) {
    console.warn('[Art] Too many consecutive skips, applying verified baseline fallback');
    isTransitioning = true;
    const fallback = pickRandomStarter();
    let fallbackRatio = fallback.aspectRatio || 1.33;
    try {
      const result = await preloadImage(fallback.imageUrl, 5000);
      fallbackRatio = result.ratio;
    } catch (_) {
      // Proceed with fallback asset directly so screen never remains blank
    }
    commitLayerTransition(targetLayerKey, fallback, fallbackRatio);
    replenishArtworkQueue();
    return;
  }

  isTransitioning = true;

  let nextArtwork = null;
  try {
    // Prune old played slides to keep memory flat during 24/7 playback
    if (currentQueueIndex > 20) {
      const pruneCount = currentQueueIndex - 10;
      artworkQueue.splice(0, pruneCount);
      currentQueueIndex -= pruneCount;
    }

    // If user advances quickly before batch flush completes, deal any waiting pool items immediately
    if (artworkQueue.length - 1 - currentQueueIndex < 2) {
      dealBalancedDeckFromPools(true);
    }

    // Trigger rolling background refill whenever < 10 unseen slides remain
    const remainingCount = artworkQueue.length - 1 - currentQueueIndex;
    if (remainingCount < REPLENISH_THRESHOLD) {
      replenishArtworkQueue();
    }

    if (artworkQueue.length === 0) {
      isTransitioning = false;
      return;
    }

    // Advance queue index
    currentQueueIndex = (currentQueueIndex + 1) % artworkQueue.length;
    nextArtwork = artworkQueue[currentQueueIndex];
  } catch (err) {
    console.warn('[Art] Transition queue error:', err);
    isTransitioning = false;
    return;
  }

  if (!nextArtwork || !nextArtwork.imageUrl) {
    isTransitioning = false;
    transitionToNextArtwork(skipCount + 1);
    return;
  }

  let loadedRatio = nextArtwork.aspectRatio || null;
  try {
    const result = await preloadImage(nextArtwork.imageUrl, 5500);
    loadedRatio = result.ratio;
  } catch (err) {
    console.warn('[Art] Skipping unsuitable artwork:', nextArtwork.title, err.message);
    isTransitioning = false;
    transitionToNextArtwork(skipCount + 1);
    return;
  }

  try {
    commitLayerTransition(targetLayerKey, nextArtwork, loadedRatio);
  } catch (err) {
    console.warn('[Art] Layer commit error:', err);
    isTransitioning = false;
  }
}

/**
 * Start Auto-Rotation Timer
 */
function startRotationCycle() {
  if (rotationTimer) clearInterval(rotationTimer);
  rotationTimer = setInterval(() => {
    transitionToNextArtwork();
  }, ROTATION_INTERVAL_MS);
}

let deckDealTimer = null;
let hasLiveItemsDealt = false;

/**
 * 8-Provider Equal-Seat Deck Builder (Strict No-Streak, No Tail Dump)
 */
function dealBalancedDeckFromPools(allowPartialDrain = false) {
  if (deckDealTimer) {
    clearTimeout(deckDealTimer);
    deckDealTimer = null;
  }

  // Pull any existing unplayed slides back into providerPools so late-arriving sources weave into the front
  if (artworkQueue.length > currentQueueIndex + 1) {
    const unplayedTail = artworkQueue.splice(currentQueueIndex + 1);
    unplayedTail.forEach((item) => {
      const key = PROVIDER_KEYS.includes(item.providerKey) ? item.providerKey : 'met';
      providerPools[key].push(item);
    });
  }

  PROVIDER_KEYS.forEach((key) => {
    if (providerPools[key].length > 1) {
      providerPools[key] = shuffleArray(providerPools[key]);
    }
  });

  const dealt = [];
  const lookbackStart = Math.max(0, artworkQueue.length - ARTIST_COOLDOWN_WINDOW);
  const recentTail = artworkQueue.slice(lookbackStart);

  const recentProviders = recentTail
    .slice(-PROVIDER_COOLDOWN_WINDOW)
    .map((item) => item.providerKey)
    .filter(Boolean);

  const recentArtists = recentTail
    .map((item) => item.artist)
    .filter((a) => a && a !== 'Unknown Artist');

  const pickArtistSafeIndex = (pool) => {
    const idx = pool.findIndex(
      (item) => item.artist === 'Unknown Artist' || !recentArtists.includes(item.artist)
    );
    return idx !== -1 ? idx : 0;
  };

  const minDistinctProviders = allowPartialDrain ? 1 : 3;

  while (true) {
    const activeProviders = PROVIDER_KEYS.filter((k) => providerPools[k].length > 0);
    if (activeProviders.length === 0) break;
    // Stop before draining single-provider leftovers into a monotonous tail
    if (activeProviders.length < minDistinctProviders && dealt.length >= 12) break;

    const lastProvider = recentProviders[recentProviders.length - 1] || null;
    // Prefer providers not seen in the last 4 slides; fall back to any provider != lastProvider
    let eligible = activeProviders.filter((k) => !recentProviders.includes(k));
    if (eligible.length === 0) {
      eligible = activeProviders.filter((k) => k !== lastProvider);
    }
    if (eligible.length === 0) {
      if (!allowPartialDrain && dealt.length > 0) break;
      eligible = activeProviders;
    }

    const chosenKey = eligible[Math.floor(Math.random() * eligible.length)];
    const pool = providerPools[chosenKey];
    const idx = pickArtistSafeIndex(pool);
    const [chosen] = pool.splice(idx, 1);

    dealt.push(chosen);
    recentProviders.push(chosenKey);
    if (recentProviders.length > PROVIDER_COOLDOWN_WINDOW) {
      recentProviders.shift();
    }

    if (chosen.artist && chosen.artist !== 'Unknown Artist') {
      recentArtists.push(chosen.artist);
      if (recentArtists.length > ARTIST_COOLDOWN_WINDOW) {
        recentArtists.shift();
      }
    }
  }

  if (dealt.length > 0) {
    artworkQueue.push(...dealt);
    const counts = dealt.reduce((acc, item) => {
      acc[item.providerKey] = (acc[item.providerKey] || 0) + 1;
      return acc;
    }, {});
    console.log(`[Art Engine] Dealt ${dealt.length} balanced slides:`, counts);

    if (
      hasLiveItemsDealt &&
      !hasBootAutoAdvanced &&
      !bootUpgradeTimer &&
      currentQueueIndex === 0 &&
      artworkQueue.length > 1
    ) {
      bootUpgradeTimer = setTimeout(() => {
        bootUpgradeTimer = null;
        if (isDreamscapeMode) return;
        if (!hasBootAutoAdvanced && currentQueueIndex === 0 && artworkQueue.length > 1) {
          hasBootAutoAdvanced = true;
          transitionToNextArtwork();
          startRotationCycle();
        }
      }, BOOT_UPGRADE_DELAY_MS);
    }
  }
  return dealt.length;
}

/**
 * Ingest items into a single provider seat (strictly capped to MAX_ITEMS_PER_PROVIDER per refill)
 */
function ingestProviderBatch(providerKey, newItems, isLiveRemote = false) {
  if (!Array.isArray(newItems) || newItems.length === 0) return;
  const key = PROVIDER_KEYS.includes(providerKey) ? providerKey : 'met';

  const uniqueFresh = shuffleArray(newItems)
    .filter((item) => item && item.id && item.imageUrl && !queuedIds.has(item.id) && !hasRecentlySeen(item.id))
    .slice(0, MAX_ITEMS_PER_PROVIDER);

  if (uniqueFresh.length === 0) return;

  uniqueFresh.forEach((item) => {
    queuedIds.add(item.id);
    providerPools[key].push({ ...item, providerKey: key });
  });

  if (isLiveRemote) hasLiveItemsDealt = true;

  // Batch concurrent arrivals for up to 2.5s (or once 6+ distinct providers have arrived)
  const populatedProviders = PROVIDER_KEYS.filter((k) => providerPools[k].length > 0).length;
  if (populatedProviders >= 6) {
    dealBalancedDeckFromPools(false);
  } else if (!deckDealTimer) {
    deckDealTimer = setTimeout(() => {
      dealBalancedDeckFromPools(false);
    }, 2500);
  }
}

/**
 * Pick a randomized fast starter artwork, preferring unseen items
 */
function pickRandomStarter() {
  const unseen = BASELINE_MASTERWORKS.filter((item) => !hasRecentlySeen(item.id));
  const pool = unseen.length > 0 ? unseen : BASELINE_MASTERWORKS;
  return pool[Math.floor(Math.random() * pool.length)];
}

/**
 * Fetch one deep randomized batch across all 13 distinct visual genre providers in parallel
 */
async function replenishArtworkQueue() {
  if (isReplenishing) return;
  isReplenishing = true;

  const providerJobs = [
    ['met', fetchMetArtworks()],
    ['cma', fetchCMAArtworks()],
    ['smk', fetchSMKArtworks()],
    ['vam', fetchVAMArtworks()],
    ['loc', fetchLOCPhotography()],
    ['locArchive', fetchLOCArchiveArtworks()],
    ['nasa', fetchNASAPhotography()],
    ['earthArt', fetchEarthArtPhotography()],
    ['observatory', fetchObservatoryPhotography()],
    ['naturalHistory', fetchNaturalHistoryPlates()],
    ['awardPhoto', fetchAwardPhotography()],
    ['wikimedia', fetchWikimediaUnified()],
  ];
  if (!IS_STATIC_HOST) {
    providerJobs.push(['smithsonian', fetchSmithsonianArtworks()]);
  }

  try {
    await Promise.allSettled(
      providerJobs.map(([providerKey, promise]) =>
        promise
          .then((items) => ingestProviderBatch(providerKey, items, true))
          .catch((err) => console.warn(`[Art] ${providerKey} source warning:`, err))
      )
    );
  } finally {
    // Allow partial deal only if very few slides exist in the queue
    const needsFallbackDrain = artworkQueue.length - 1 - currentQueueIndex < 6;
    dealBalancedDeckFromPools(needsFallbackDrain);
    isReplenishing = false;
  }
}

/**
 * Populate Artwork Queue (Randomized Boot Starter + Auto-Advance + 8-Source Equal-Seat Deck)
 */
function initializeArtworkEngine() {
  loadSeenHistory();

  // Synchronously render a randomized fast starter piece on layer A immediately
  const initialArtwork = pickRandomStarter();
  artworkQueue = [initialArtwork];
  queuedIds.add(initialArtwork.id);
  recordSeenArtwork(initialArtwork.id);

  applyArtworkToLayer('a', initialArtwork, initialArtwork?.aspectRatio || 1.33);
  updateArtworkHUD(initialArtwork);

  // Guard against boot image failure so stage never sits black
  if (artworkAEl) {
    const handleBootError = () => {
      if (activeLayer === 'a' && !isTransitioning) {
        console.warn('[Art] Initial layer A image failed, advancing to next artwork');
        transitionToNextArtwork();
      }
    };
    artworkAEl.addEventListener('error', handleBootError, { once: true });
    if (artworkAEl.complete && artworkAEl.naturalWidth === 0) {
      handleBootError();
    }
  }

  // Start rotation immediately; never block on slow remote sources
  startRotationCycle();

  // Trigger all 8 live deep-catalog sources immediately
  replenishArtworkQueue();
}

/**
 * ----------------------------------------------------
 * ALTERNATE MODE: THREE.JS GENERATIVE DREAMSCAPE
 * Toggled via lower-right mirror HUD dot or 'M' / ArrowUp
 * ----------------------------------------------------
 */
const DISPLAY_MODE_STORAGE_KEY = 'gimme_tv_display_mode';
const dreamscapeStageEl = document.getElementById('dreamscape-stage');
const modeToggleDotBtn = document.getElementById('mode-toggle-dot');
const dreamscapeTitleEl = document.getElementById('dreamscape-title');
const dreamscapeModeNameEl = document.getElementById('dreamscape-mode-name');
const dreamscapeSubtitleEl = document.getElementById('dreamscape-subtitle');

let isDreamscapeMode = false;
let dreamscapeEngine = null;
let isDreamscapeLoading = false;
let dreamscapeTitleFadeTimer = null;

function updateDreamscapeTitleUI({ modeName, subtitle }) {
  if (!dreamscapeTitleEl || !dreamscapeModeNameEl || !dreamscapeSubtitleEl) return;
  if (dreamscapeTitleFadeTimer) {
    clearTimeout(dreamscapeTitleFadeTimer);
    dreamscapeTitleFadeTimer = null;
  }

  dreamscapeTitleEl.classList.add('fading');
  dreamscapeTitleFadeTimer = setTimeout(() => {
    dreamscapeModeNameEl.textContent = modeName || 'AETHER';
    dreamscapeSubtitleEl.textContent = subtitle || '';
    dreamscapeTitleEl.classList.remove('fading');
    dreamscapeTitleFadeTimer = null;
  }, 420);
}

async function setDreamscapeMode(enabled, persist = true) {
  const nextState = Boolean(enabled);
  if (nextState === isDreamscapeMode && (!nextState || dreamscapeEngine)) return;

  isDreamscapeMode = nextState;
  if (persist) {
    try {
      localStorage.setItem(DISPLAY_MODE_STORAGE_KEY, nextState ? 'dreamscape' : 'gallery');
    } catch (_err) {}
  }

  if (modeToggleDotBtn) {
    modeToggleDotBtn.setAttribute('aria-pressed', String(nextState));
    modeToggleDotBtn.title = nextState
      ? 'Return to Art Gallery Mode (M)'
      : 'Switch to Generative Dreamscape Mode (M)';
  }

  if (nextState) {
    // Pause museum slideshow rotation while Dreamscape is active
    if (rotationTimer) {
      clearInterval(rotationTimer);
      rotationTimer = null;
    }

    document.body.classList.add('dreamscape-active');
    if (dreamscapeStageEl) dreamscapeStageEl.setAttribute('aria-hidden', 'false');
    if (dreamscapeTitleEl) dreamscapeTitleEl.setAttribute('aria-hidden', 'false');

    if (!dreamscapeEngine && !isDreamscapeLoading && dreamscapeStageEl) {
      isDreamscapeLoading = true;
      try {
        const { DreamscapeEngine } = await import('./dreamscape.js');
        if (!isDreamscapeMode) {
          isDreamscapeLoading = false;
          return;
        }
        dreamscapeEngine = new DreamscapeEngine(dreamscapeStageEl, {
          onTitleChange: updateDreamscapeTitleUI,
        });
        dreamscapeEngine.start();
      } catch (err) {
        console.error('[Dreamscape] Failed to initialize Three.js world:', err);
        isDreamscapeLoading = false;
        setDreamscapeMode(false, false);
        return;
      }
      isDreamscapeLoading = false;
    } else if (dreamscapeEngine) {
      dreamscapeEngine.start();
      updateDreamscapeTitleUI(dreamscapeEngine.getCurrentTitle());
    }
  } else {
    document.body.classList.remove('dreamscape-active');
    if (dreamscapeStageEl) dreamscapeStageEl.setAttribute('aria-hidden', 'true');
    if (dreamscapeTitleEl) dreamscapeTitleEl.setAttribute('aria-hidden', 'true');

    // Pause WebGL loop cleanly after fade-out so Gallery mode uses 0% GPU
    if (dreamscapeEngine) {
      setTimeout(() => {
        if (!isDreamscapeMode && dreamscapeEngine) {
          dreamscapeEngine.pause();
        }
      }, 1550);
    }

    startRotationCycle();
  }
}

function toggleDreamscapeMode() {
  setDreamscapeMode(!isDreamscapeMode, true);
}

/**
 * User Interaction Listeners (Tap / Remote Click / Keyboard)
 */
function setupUserControls() {
  // Lower-right mirror HUD dot toggles Generative Dreamscape Mode
  if (modeToggleDotBtn) {
    modeToggleDotBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleDreamscapeMode();
    });
  }

  // Tap anywhere on the stage advances artwork (or gently nudges next Dreamscape morph)
  if (stageEl) {
    stageEl.addEventListener('click', () => {
      if (isDreamscapeMode) {
        if (dreamscapeEngine) dreamscapeEngine.nudgeNext();
        return;
      }
      transitionToNextArtwork();
      startRotationCycle(); // Reset timer
    });
  }

  // Keyboard navigation for TV Remote (M / ArrowUp toggles Dreamscape; Right/Enter/Space advances)
  window.addEventListener('keydown', (e) => {
    if (e.key === 'm' || e.key === 'M' || e.key === 'ArrowUp') {
      e.preventDefault();
      toggleDreamscapeMode();
      return;
    }

    if (['ArrowRight', 'ArrowDown', 'Enter', ' ', 'MediaTrackNext'].includes(e.key)) {
      e.preventDefault();
      if (isDreamscapeMode) {
        if (dreamscapeEngine) dreamscapeEngine.nudgeNext();
        return;
      }
      transitionToNextArtwork();
      startRotationCycle(); // Reset timer
    }
  });

  // Restore saved display mode if user left TV in Dreamscape Mode
  try {
    if (localStorage.getItem(DISPLAY_MODE_STORAGE_KEY) === 'dreamscape') {
      setDreamscapeMode(true, false);
    }
  } catch (_err) {}
}

// Initial Boot Sequence
updateClock();
setInterval(updateClock, 1000);

if (buildStampEl) {
  const currentStamp = formatBuildStamp();
  buildStampEl.textContent = currentStamp;
  buildStampEl.setAttribute('data-version', currentStamp);
  buildStampEl.classList.remove('checking', 'updating', 'up-to-date');

  // Manual tap/click on version stamp triggers immediate phone-home update check
  buildStampEl.addEventListener('click', (e) => {
    e.stopPropagation(); // Do not advance artwork stage on version tap
    checkPhoneHomeUpdate(true);
  });

  buildStampEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      e.stopPropagation();
      checkPhoneHomeUpdate(true);
    }
  });
}

// Detect Location dynamically on boot
detectLocation();

// Refresh weather every 15 minutes as per specification
setInterval(fetchWeather, 15 * 60 * 1000);

// Periodically refresh location every 6 hours
setInterval(detectLocation, 6 * 60 * 60 * 1000);

// Boot Artwork Engine
initializeArtworkEngine();
setupUserControls();

/**
 * ----------------------------------------------------
 * SCREEN WAKE LOCK & TV STANDBY PREVENTION ENGINE
 * Keeps the TV panel awake continuously as an ambient screensaver
 * ----------------------------------------------------
 */
let wakeLockSentinel = null;
const wakeStatusDotEl = document.getElementById('wake-status-dot');

async function requestScreenWakeLock() {
  if ('wakeLock' in navigator) {
    try {
      wakeLockSentinel = await navigator.wakeLock.request('screen');
      if (wakeStatusDotEl) wakeStatusDotEl.title = 'Display Wake Lock Active';
      console.log('[WakeLock] Screen Wake Lock successfully active');

      wakeLockSentinel.addEventListener('release', () => {
        wakeLockSentinel = null;
        console.log('[WakeLock] Screen Wake Lock was released');
      });
    } catch (err) {
      console.warn('[WakeLock] Could not acquire screen wake lock:', err.message);
      activateFallbackWakeVideo();
    }
  } else {
    console.info('[WakeLock] Screen Wake Lock API unsupported; activating TV video loop fallback');
    activateFallbackWakeVideo();
  }
}

// Fallback for Smart TV browsers without native navigator.wakeLock
let fallbackVideoEl = null;
function activateFallbackWakeVideo() {
  if (fallbackVideoEl) return;
  try {
    fallbackVideoEl = document.createElement('video');
    fallbackVideoEl.setAttribute('playsinline', '');
    fallbackVideoEl.setAttribute('muted', '');
    fallbackVideoEl.setAttribute('loop', '');
    fallbackVideoEl.muted = true;
    fallbackVideoEl.style.position = 'fixed';
    fallbackVideoEl.style.width = '1px';
    fallbackVideoEl.style.height = '1px';
    fallbackVideoEl.style.opacity = '0.001';
    fallbackVideoEl.style.pointerEvents = 'none';
    fallbackVideoEl.style.zIndex = '-1';
    fallbackVideoEl.src = 'data:video/webm;base64,GkXfo0AgQoaBAUL3gQFC8oEEQvOBCEKCQAR3ZWJtQoeBAkKFgQIYU4BnQN+BA0KFgQIYU4BnQN+BA0KFgQIYU4BnQN+BA0KFgQIYU4BnQN+BA0KFgQIYU4BnQN+B';
    document.body.appendChild(fallbackVideoEl);
    fallbackVideoEl.play().catch(() => {});
  } catch (e) {}
}

// Pause WebGL cleanly when hidden (prevents browser tab-switch GPU wedging) & resume smoothly on return
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') {
    if (dreamscapeEngine) {
      dreamscapeEngine.pause();
    }
  } else if (document.visibilityState === 'visible') {
    requestScreenWakeLock();
    // Proactively query phone-home update on window resume
    checkPhoneHomeUpdate(false);
    if (isDreamscapeMode && dreamscapeEngine) {
      // Yield 1 frame so the browser finishes tab-switch repaint before WebGL resumes
      requestAnimationFrame(() => {
        if (document.visibilityState === 'visible' && isDreamscapeMode && dreamscapeEngine) {
          dreamscapeEngine.start();
        }
      });
    }
  }
});

// Reacquire on user interaction
['click', 'touchstart', 'keydown'].forEach((evt) => {
  window.addEventListener(
    evt,
    () => {
      if (!wakeLockSentinel) {
        requestScreenWakeLock();
      }
    },
    { passive: true }
  );
});

// Request Screen Wake Lock immediately on boot
requestScreenWakeLock();

/**
 * ----------------------------------------------------
 * PWA SERVICE WORKER & PHONE-HOME AUTO-UPDATE ENGINE
 * (Conforming to Sections 1.2 & 5 of Architecture Guide)
 * ----------------------------------------------------
 */
let swRegistration = null;
let isCheckingUpdate = false;
let updateAvailableVersion = null;
const VERSION_STAMP_REGEX = /^v\d+\.\d{8}\.\d{4}$/;
const UPDATE_RELOAD_GUARD_KEY = 'gimme_tv_update_reload_guard';
const UPDATE_RELOAD_COOLDOWN_MS = 60 * 1000;

// Clean any cache-buster query params after a fresh update navigation
try {
  const currentUrl = new URL(window.location.href);
  let urlDirty = false;
  for (const param of ['_u', '_cb', 'v']) {
    if (currentUrl.searchParams.has(param)) {
      currentUrl.searchParams.delete(param);
      urlDirty = true;
    }
  }
  if (urlDirty) {
    window.history.replaceState({}, '', currentUrl.pathname + currentUrl.search + currentUrl.hash);
  }
} catch (_e) {}

function readReloadGuard() {
  try {
    const raw = sessionStorage.getItem(UPDATE_RELOAD_GUARD_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (_e) {
    return null;
  }
}

function writeReloadGuard(targetVersion) {
  try {
    sessionStorage.setItem(
      UPDATE_RELOAD_GUARD_KEY,
      JSON.stringify({ ts: Date.now(), targetVersion: targetVersion || null })
    );
  } catch (_e) {}
}

function clearReloadGuardIfResolved() {
  const guard = readReloadGuard();
  if (!guard) return;
  if (guard.targetVersion && guard.targetVersion === APP_BUILD_VERSION) {
    try {
      sessionStorage.removeItem(UPDATE_RELOAD_GUARD_KEY);
    } catch (_e) {}
  }
}

clearReloadGuardIfResolved();

/**
 * Display subtle "UPDATE AVAILABLE" badge on the version button until tapped
 */
function showUpdateAvailableUI(newVer = null) {
  if (!buildStampEl) return;
  buildStampEl.classList.remove('checking', 'updating', 'up-to-date');
  buildStampEl.classList.add('update-available');
  buildStampEl.textContent = 'UPDATE AVAILABLE';
  buildStampEl.removeAttribute('aria-busy');
  buildStampEl.title = newVer
    ? `Update ${newVer} available — tap to reload`
    : 'New update ready — tap to reload';
}

function clearUpdateAvailableUI() {
  updateAvailableVersion = null;
  if (!buildStampEl) return;
  buildStampEl.classList.remove('checking', 'updating', 'update-available', 'up-to-date');
  buildStampEl.textContent = APP_BUILD_VERSION;
  buildStampEl.removeAttribute('aria-busy');
  buildStampEl.title = 'Tap to check for updates';
}

/**
 * Apply pending update (or forced hard refresh) ONLY when explicitly tapped by user.
 * Purges ALL caches, unregisters all Service Workers (so old SWs cannot intercept the reload),
 * and navigates to a cache-busted URL so tablets and Smart TVs always fetch the newest build.
 */
async function applyPendingUpdate(forceHard = false) {
  const targetVersion = updateAvailableVersion || APP_BUILD_VERSION;
  if (!forceHard) {
    writeReloadGuard(targetVersion);
  }

  if (buildStampEl) {
    buildStampEl.classList.remove('checking', 'update-available', 'up-to-date');
    buildStampEl.classList.add('updating');
    buildStampEl.textContent = 'UPDATING...';
  }

  // 1. Purge ALL browser Cache Storage buckets (clears legacy and current caches alike)
  if ('caches' in window) {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
    } catch (_err) {}
  }

  // 2. Unregister ALL active/waiting Service Workers so the next navigation bypasses stale SWs completely
  if ('serviceWorker' in navigator) {
    try {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map((r) => r.unregister()));
    } catch (_err) {}
  }

  if (buildStampEl) buildStampEl.textContent = 'RELOADING...';
  setTimeout(() => {
    try {
      const nextUrl = new URL(window.location.href);
      nextUrl.searchParams.set('v', targetVersion);
      nextUrl.searchParams.set('_cb', String(Date.now()));
      window.location.replace(nextUrl.toString());
    } catch (_err) {
      window.location.reload();
    }
  }, 220);
}

/**
 * Phone-Home Update Checker
 * Single source of truth: live /version.json strictly validated against APP_BUILD_VERSION.
 * Never flags false updates from Service Worker waiting states and NEVER auto-reloads.
 * @param {boolean} isManual - true when explicitly tapped/clicked by user
 */
async function checkPhoneHomeUpdate(isManual = false) {
  // If a verified version update is already flagged and user taps the badge, apply it now
  if (isManual && updateAvailableVersion) {
    applyPendingUpdate(false);
    return;
  }

  // Escape hatch for stubborn TV/tablet caches: tapping again while "LATEST VERSION ✓" is shown forces a full SW/cache purge reload
  if (isManual && buildStampEl && buildStampEl.classList.contains('up-to-date')) {
    applyPendingUpdate(true);
    return;
  }

  if (isCheckingUpdate) return;
  isCheckingUpdate = true;

  if (isManual && buildStampEl) {
    buildStampEl.classList.remove('up-to-date', 'updating', 'update-available');
    buildStampEl.classList.add('checking');
    buildStampEl.textContent = 'CHECKING...';
    buildStampEl.setAttribute('aria-busy', 'true');
  }

  try {
    // Silently keep Service Worker updated in background (does not trigger UI badge or reload)
    if (swRegistration) {
      swRegistration.update().catch(() => {});
    }

    // Fetch live ./version.json bypassing all caches (relative path works at root or subpaths)
    const verRes = await fetch(`./version.json?t=${Date.now()}`, {
      cache: 'no-store',
      credentials: 'same-origin',
    });

    const contentType = verRes.headers.get('content-type') || '';
    if (verRes.ok && !verRes.redirected && contentType.includes('application/json')) {
      const verData = await verRes.json();
      const serverVersion = typeof verData?.version === 'string' ? verData.version.trim() : '';

      if (VERSION_STAMP_REGEX.test(serverVersion)) {
        if (serverVersion !== APP_BUILD_VERSION) {
          const guard = readReloadGuard();
          const justReloadedForSameTarget =
            !isManual &&
            guard &&
            guard.targetVersion === serverVersion &&
            Date.now() - guard.ts < UPDATE_RELOAD_COOLDOWN_MS;

          if (justReloadedForSameTarget) {
            console.warn(
              `[PWA] Update ${serverVersion} still propagating after reload; suppressing badge.`
            );
            return;
          }

          console.log(`[PWA] Newer version detected: ${serverVersion} (current: ${APP_BUILD_VERSION})`);
          updateAvailableVersion = serverVersion;
          showUpdateAvailableUI(serverVersion);
          return;
        } else if (updateAvailableVersion) {
          // Versions match — clear any previously shown update badge
          clearUpdateAvailableUI();
        }
      }
    }

    // If manual check completed and no update was found, display confirmation
    if (isManual && buildStampEl) {
      buildStampEl.classList.remove('checking', 'updating', 'update-available');
      buildStampEl.classList.add('up-to-date');
      buildStampEl.textContent = 'LATEST VERSION ✓';
      buildStampEl.removeAttribute('aria-busy');

      setTimeout(() => {
        if (!updateAvailableVersion) {
          buildStampEl.classList.remove('up-to-date');
          buildStampEl.textContent = APP_BUILD_VERSION;
        }
      }, 2200);
    }
  } catch (err) {
    console.warn('[PWA] Phone-home check encountered an error:', err);
    if (isManual && buildStampEl) {
      buildStampEl.classList.remove('checking', 'updating');
      buildStampEl.textContent = 'OFFLINE';
      buildStampEl.removeAttribute('aria-busy');

      setTimeout(() => {
        if (updateAvailableVersion) {
          showUpdateAvailableUI(updateAvailableVersion);
        } else {
          buildStampEl.textContent = APP_BUILD_VERSION;
        }
      }, 2000);
    }
  } finally {
    isCheckingUpdate = false;
  }
}

async function registerPWA() {
  if ('serviceWorker' in navigator) {
    try {
      swRegistration = await navigator.serviceWorker.register('./sw.js', {
        scope: './',
        updateViaCache: 'none',
      });
      console.log('[PWA] Service Worker registered with scope:', swRegistration.scope);

      // If an older worker is stuck waiting from a previous build, let it activate silently without reloading
      if (swRegistration.waiting) {
        try {
          swRegistration.waiting.postMessage({ type: 'SKIP_WAITING' });
        } catch (_e) {}
      }
    } catch (err) {
      console.warn('[PWA] Service Worker registration failed:', err);
    }
  }

  // Deterministic version check on boot (never reloads automatically)
  checkPhoneHomeUpdate(false);

  // Periodic background version check every 15 minutes
  setInterval(() => {
    checkPhoneHomeUpdate(false);
  }, 15 * 60 * 1000);
}

/**
 * ----------------------------------------------------
 * IN-APP PWA INSTALL PROMPT
 * ----------------------------------------------------
 */
let deferredInstallPrompt = null;
const pwaInstallBtn = document.getElementById('pwa-install-btn');

function setupPWAInstall() {
  const isStandalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;

  // If already running in standalone PWA mode, suppress install button
  if (isStandalone) {
    if (pwaInstallBtn) pwaInstallBtn.style.display = 'none';
    return;
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (pwaInstallBtn) {
      pwaInstallBtn.style.display = 'inline-flex';
    }
  });

  if (pwaInstallBtn) {
    pwaInstallBtn.addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      await deferredInstallPrompt.prompt();
      const choice = await deferredInstallPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        pwaInstallBtn.style.display = 'none';
        deferredInstallPrompt = null;
      }
    });
  }

  window.addEventListener('appinstalled', () => {
    if (pwaInstallBtn) pwaInstallBtn.style.display = 'none';
    deferredInstallPrompt = null;
    console.log('[PWA] App successfully installed');
  });
}

// Initialize PWA Lifecycle
registerPWA();
setupPWAInstall();


