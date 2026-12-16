# Standalone Dreamscape Live Broadcast — Spin-Off Plan

This document is the complete blueprint for spinning off the 100% original procedural **3-Layer WebGL Dreamscape** from **Gimme TV** into its own dedicated repository designed for **24/7 YouTube Live / Twitch / OBS broadcasting** and pure ambient display.

> **Core Principle:** Keep everything original we built together (`src/dreamscape.js` — all procedural GLSL shaders, atmospheres, and 3D worlds) and cleanly remove all third-party museum/photography feeds, bundled art assets, personal location/weather widgets, and clock HUD overlays.

---

## 1. Before You Run This Plan (Manual Copy Step)

Keep the original **Gimme TV** repository intact for personal Smart TV use, then create a clean copy for the broadcast project:

1. **Duplicate the project** using either method:
   - **GitHub:** Push/export Gimme TV to GitHub → create a new repository (e.g., `dreamscape-live`) populated with a copy of these files → import the new repo into a fresh AI Studio project.
   - **AI Studio:** Download/copy this project into a brand-new AI Studio applet.
2. Open the new repository/project and tell the AI assistant:
   > *"Execute `DREAMSCAPE_BROADCAST_PLAN.md`."* (Include your chosen channel/app name if you have one ready!)

---

## 2. What Stays vs. What Gets Removed

### Keep (100% Original Generative Engine)
- **`src/dreamscape.js`** — Core procedural Three.js + GLSL 3-layer engine:
  - **Layer 1 (28 Procedural GLSL Canvases):** Fractals, mandalas, stained glass, nebulae, caustics, aurora, liquid oil, prism geode, mycelium, canopy, cloudscape, silk fire, storm lightning, dunes, sumi ink wash, cathedral beams, watercolors, impasto sky, mellowed antique-gold kintsugi lacquer, ukiyo-e waves, peeled paint, mid-century thinking mainframe bokeh (`Relay`), and the 4 dedicated Paint-Splatter Black Hole Vortex themes (**New England Autumn**, **Independence Day**, **Cinco de Mayo**, **Arizona Dusk**).
  - **Layer 2 (13 Atmospheric Middle Layers):** Warp stars, underwater, forest, snow, rain, embers, comets, mist, pollen, glyph dust, gold leaf, pond ripples, and growing wireframe Earth `globeGrid`.
  - **Layer 3 (23 Translucent 3D Subjects):** Sacred geometry tunnel, planets, biolum reef, singularity, orrery, open vista, mushrooms, willow, icicles, galaxy, pulse, constellations, eclipse, manta, melody, glass fish, dandelion, seashells, woodland, arcana, raptors, sky lanterns, and growing wireframe Earth `Terra`.
  - **Polyrhythmic 4-Clock Shuffle Engine:** Asynchronous deck-based transitions, dynamic resolution/quality tiering, and `webglcontextlost`/`webglcontextrestored` auto-recovery.
- **`vite.config.js`** — Clean Vite build config (keep `hmr: false`, port `3000`).
- **`public/icons/` & `public/apple-touch-icon.png` & `public/favicon.ico`** — Update/replace later with custom channel branding if desired.

### Remove Completely (Third-Party Art, Personal Weather & Clock)
- **Delete files & folders:**
  - `local_art_manifest.json`
  - `src/assets/images/` (all bundled third-party art/photography images)
  - `public/assets/aistudio/` (development reference screenshots/attachments)
  - `project_specification_architecture_guide.md` (Gimme TV art/weather architecture spec)
- **Remove from code:**
  - All 13 Art Theater providers (Met, Art Institute of Chicago, Cleveland Museum, Rijksmuseum, Wikimedia Commons, V&A, Library of Congress, NASA, ESO, Botanical/Natural History, Wikimedia Featured Photography, Smithsonian, and local fallback deck).
  - Dual-buffer `#layer-a` / `#layer-b` image crossfade stage and Ken Burns CSS.
  - All weather, Open-Meteo API calls, IP/browser geolocation, temperature, humidity, UV, barometric pressure, and clock/date HUD code.
  - `/api/smithsonian` route and `SMITHSONIAN_UNITS` in `server.ts`.
  - Unused `SMITHSONIAN_API_KEY` from `.env.example` (and `dotenv` from `package.json` if no env vars are needed).

---

## 3. Broadcast-Ready Code Changes to Execute in the New Repo

### A. Unlock Full-Frame Widescreen Composition in `src/dreamscape.js`
In Gimme TV, the composition was intentionally shifted left and darkened on the right edge to keep the clock/weather panel readable. With the weather HUD removed, restore full symmetric 16:9 edge-to-edge beauty:
1. **Remove the right-side HUD darkening mask** in `BACKDROP_FRAGMENT_SHADER` (`hudMask` lines near the end of `main()`).
2. **Center the camera look target:** Change `this.camera.lookAt(-1.1, 0, -4.0)` to `this.camera.lookAt(0.0, 0.0, -4.0)`.
3. **Expand `SUBJECT_GALLERY_ZONES` symmetrically** across both left and right halves of the 16:9 screen (`xMin/xMax` balanced around `0`, still avoiding rigid dead-center parking so subjects glide cinematically across the full canvas).
4. **Expand `BG_FOCAL_ZONES` symmetrically** across left, center, and right regions.
5. **Center `renderSplatterVortex`:** Change the horizontal center offset from `-0.14` to `0.0` (retaining its gentle organic orbital drift).

### B. Minimalist Broadcast Shell (`index.html` & `style.css`)
- Single full-viewport `#dreamscape-stage` container on a `#040613` obsidian canvas (`100vw × 100vh`, `overflow: hidden`).
- Optional, ultra-clean lower-left caption (`#dreamscape-caption`) showing the current generative mood (e.g., `LUCID · Arizona Dusk · Terra`) with soft fade transitions on title change.
- Optional subtle corner watermark slot (`#stream-watermark`) hidden by default unless enabled via URL param or config.
- Auto-hide the mouse cursor (`cursor: none`) after 3 seconds of mouse inactivity so OBS never captures a stray pointer.
- Zero modals, zero settings drawers, zero telemetry/status badges in the stream view.

### C. Clean Entry Bootstrapper (`src/main.js`)
Replace the Gimme TV art/weather controller with a lean, fault-tolerant broadcast launcher:
- Instantiate and start `DreamscapeEngine` immediately on page load (no toggle button required).
- Support clean URL query parameters for OBS Studio / display flexibility:
  - `?clean=1` — Hide all text overlays (100% pure unobstructed visuals).
  - `?caption=0` — Hide lower-left mood caption specifically.
  - `?watermark=Your+Channel` — Display an optional translucent corner label.
  - `?dpr=1` — Lock device pixel ratio to `1.0` (recommended for silky-smooth 1080p OBS encoding without overworking GPU fill-rate).
  - `?tempo=0.8` (optional) — Allow slight gentle speed scaling if desired.
- Operator keyboard shortcuts (for local previewing / directing, invisible on screen):
  - `ArrowRight` or `Space` — Smoothly nudge to the next Dreamscape transition (`engine.nudgeNext()`).
  - `H` — Toggle lower-left caption visibility.
  - `F` — Toggle fullscreen.
- Retain silent periodic `/version.json` update check (optional auto-reload only if explicitly opted in via `?autoreload=1`, so an unattended live stream never flashes mid-broadcast unless desired).

### D. Streamlined Server (`server.ts`) & Project Identity
- Keep `server.ts` as a super-lightweight Express server serving port `3000` (dev static/ESM with Three.js import map, prod `dist/` static with `no-store` on HTML/SW/version).
- Remove `/api/smithsonian`, `cleanSmithsonianCreator`, and `local_art_manifest.json` routes.
- Update `metadata.json`, `index.html` (`<title>`, `<meta name="description">`, `og:*`), `package.json` (`name`), `public/manifest.json`, and `public/sw.js` with the new standalone project name and a fresh Eastern Time build stamp (`v1.MMDDYYYY.HHmm`).

---

## 4. OBS Studio → YouTube Live Quick-Start Setup

Once the standalone repo is deployed (or running locally):

1. **OBS Scene Setup:**
   - Canvas & Output Resolution: **`1920×1080`**
   - Frame Rate: **`30 fps`** (super lush and rock-solid for slow ambient visuals) or **`60 fps`** if your GPU has headroom.
2. **Add a Browser Source:**
   - **URL:** Your deployed standalone Dreamscape URL (append `?dpr=1` for crisp 1080p efficiency, or `?dpr=1&clean=1` for zero text overlays).
   - **Width:** `1920` · **Height:** `1080`
   - **Check:** *"Use custom frame rate"* → match your OBS FPS (`30` or `60`).
   - **Uncheck:** *"Shutdown source when not visible"* (prevents WebGL reloads when switching scenes).
3. **Add Ambient Audio (Optional):**
   - Add a **Media Source** or **VLC Video Source** in OBS looping your own or royalty-free ambient / lo-fi / space-drone tracks.
4. **YouTube Live Output Settings:**
   - Encoder: Hardware (`NVENC`, `Apple VideoToolbox`, or `QuickSync`)
   - Rate Control: **`CBR`**
   - Bitrate: **`6,000–8,000 kbps`** (1080p30) or **`9,000–12,000 kbps`** (1080p60) — soft painterly gradients and starfields look dramatically cleaner on YouTube with slightly higher bitrate.
   - Keyframe Interval: **`2s`**

---

## 5. Verification Checklist for the New Repo

After executing this plan in the new repository, verify:
- [ ] Zero references to weather, Open-Meteo, geolocation, clock/date HUD, Smithsonian, Wikimedia, Met, AIC, NASA, ESO, V&A, or LOC remain anywhere in the codebase.
- [ ] `local_art_manifest.json`, `src/assets/images/`, and `public/assets/aistudio/` are deleted.
- [ ] App boots immediately into full-screen 3-layer Dreamscape with symmetric centered 16:9 framing.
- [ ] `?clean=1`, `?watermark=...`, and `?dpr=1` query params work cleanly.
- [ ] `npm run build` and `npm run lint` both pass with zero errors, and the dev server serves `HTTP 200` on port `3000`.
- [ ] Remove this `DREAMSCAPE_BROADCAST_PLAN.md` file (or move it into `README.md`) once the spin-off is complete.
