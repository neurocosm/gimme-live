# Gimme-TV

A standalone, 100% original procedural **3-Layer WebGL Generative Art Broadcast** engineered for **24/7 YouTube Live / Twitch / OBS broadcasting** and pure full-frame ambient displays.

## Procedural 3-Layer Engine

- **Layer 1 — 28 Procedural GLSL Canvases:** Fractals, mandalas, stained glass, nebulae, caustics, aurora, liquid oil, prism geode, mycelium, canopy, cloudscape, silk fire, storm lightning, dunes, sumi ink wash, cathedral beams, watercolors, impasto sky, kintsugi lacquer, ukiyo-e waves, peeled paint, mainframe bokeh (`Relay`), and 4 Paint-Splatter Black Hole Vortex themes (**New England Autumn**, **Independence Day**, **Cinco de Mayo**, **Arizona Dusk**).
- **Layer 2 — 13 Atmospheric Middle Layers:** Warp stars, underwater, forest, snow, rain, embers, comets, mist, pollen, glyph dust, gold leaf, pond ripples, and wireframe Earth `globeGrid`.
- **Layer 3 — 23 Translucent 3D Subjects:** Sacred geometry tunnel, exoplanet, biolum reef, singularity, orrery, open vista, mushrooms, willow, icicles, galaxy, pulse, constellations, eclipse, manta, melody, glass fish, dandelion, seashells, woodland, arcana, raptors, sky lanterns, and growing wireframe Earth (`Terra`).
- **Polyrhythmic 4-Clock Shuffle Engine:** Asynchronous deck-based crossfades, 12 cosine color palettes, dynamic resolution tiering, and automatic `webglcontextlost`/`webglcontextrestored` recovery.

## URL Query Parameters (OBS & Display Controls)

| Parameter | Example | Effect |
| --- | --- | --- |
| `clean` | `?clean=1` | Hides all text overlays for 100% pure unobstructed visuals |
| `caption` | `?caption=0` | Hides the lower-left mood caption specifically |
| `watermark` | `?watermark=Gimme-TV` | Displays a subtle translucent bottom-right corner label |
| `dpr` | `?dpr=1` | Locks device pixel ratio (`0.5`–`2.0`); `1` is ideal for crisp 1080p OBS capture |
| `tempo` | `?tempo=0.8` | Scales overall animation speed (`0.2`–`2.5`, default `1.0`) |
| `autoreload` | `?autoreload=1` | Opt-in silent reload when `/version.json` updates (off by default) |

## Operator Keyboard Shortcuts

- **`ArrowRight`** or **`Space`** — Smoothly nudge to the next visual transition
- **`H`** — Toggle lower-left mood caption visibility
- **`F`** — Toggle fullscreen

The mouse cursor automatically hides after 3 seconds of inactivity.

## OBS Studio → YouTube Live Quick-Start

1. **OBS Scene Setup:**
   - Canvas & Output Resolution: **`1920×1080`**
   - Frame Rate: **`30 fps`** (lush and rock-solid for slow ambient visuals) or **`60 fps`** with GPU headroom.
2. **Add a Browser Source:**
   - **URL:** Your deployed Gimme-TV URL (append `?dpr=1` for 1080p efficiency, `?dpr=1&clean=1` for zero text overlays, or `?dpr=1&watermark=Gimme-TV` for a corner label).
   - **Width:** `1920` · **Height:** `1080`
   - **Check:** *"Use custom frame rate"* → match your OBS FPS (`30` or `60`).
   - **Uncheck:** *"Shutdown source when not visible"* (prevents WebGL reloads when switching scenes).
3. **Add Ambient Audio (Optional):**
   - Add a **Media Source** or **VLC Video Source** in OBS looping your own or royalty-free ambient / lo-fi / space-drone tracks.
4. **YouTube Live Output Settings:**
   - Encoder: Hardware (`NVENC`, `Apple VideoToolbox`, or `QuickSync`)
   - Rate Control: **`CBR`**
   - Bitrate: **`6,000–8,000 kbps`** (1080p30) or **`9,000–12,000 kbps`** (1080p60)
   - Keyframe Interval: **`2s`**
