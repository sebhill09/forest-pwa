# Forest — personal focus PWA

**Live:** https://sebhill09.github.io/forest-pwa/ — open in Safari on iPhone, then Share → Add to Home Screen.

An unofficial, personal-use clone of the Forest focus timer. Plant a tree, stay in the app while it grows, and build a forest out of finished focus sessions. If you leave, the tree withers.

Built as a static, offline-capable PWA — no build step, no backend, no account.

## Run locally

```bash
cd forest-pwa
python3 -m http.server 8080
# open http://localhost:8080
```

A service worker is used, so open it over `localhost` or HTTPS (not `file://`).

## Install on iPhone

1. Deploy the folder to any HTTPS static host (GitHub Pages, Netlify, Cloudflare Pages, Vercel…).
2. Open the URL in **Safari** on iPhone.
3. Tap **Share** → **Add to Home Screen**.
4. Launch it from the home screen — it runs full-screen, works offline, and keeps your data on-device.

### If a Home Screen install gets stuck after an update

Open `https://sebhill09.github.io/forest-pwa/?repair=1` in Safari once. It clears the old service-worker shell and cache — **not your forest data** — then reloads. Close and reopen the Home Screen app. The launch shell is cache-first, so the installed app opens from cache instead of waiting on a slow network.

### Permanent hosting

The app is a static site. Create a public GitHub repository, upload this folder with `index.html` at the repo root, then go to **Settings → Pages → Deploy from a branch → main / (root)**. No build step is required. Netlify, Cloudflare Pages or Vercel also work with a simple folder deploy.

## Features

- Focus timer with plant-a-tree growth stages, sprout → mature
- 3D isometric grass diorama — a floating grassy island with a thick soil bank, mown bands, flowers, crystals and soft shadows
- Volumetric tree shading, cast shadows and grass tufts; trees sit at their own spot on the island
- Arrange mode — drag trees between isometric plots; drop one onto another tree to swap spots
- Tree footprint grows with focus: 1×1 under 45 min, 2×2 for 45–89 min, 3×3 for 90+ min
- Tree artwork scales with session length, so a 90-minute tree is visibly larger than a 10-minute one
- Packed placement keeps every tree rooted on the grass island; larger trees claim more space
- The grid spans the full grass top and expands with your forest, keeping every tree visible and reachable
- Species change the artwork; tree size is driven only by focus length
- Immersive full-screen focus mode — just the timer, the tree, and a quiet “Give up”
- Leaving the app during a session withers the tree (strict mode kills instantly)
- 12 original tree species, unlockable with coins
- Persistent forest meadow with tappable tree history
- Tags, 7-day chart, streaks, achievements, coin rewards
- Wake-lock support while focusing, soft completion chime
- Offline-first service worker, standalone PWA manifest, safe-area layout
- Local-only data (localStorage), JSON export

## Structure

```
index.html            app shell
css/style.css         design system + layouts
js/trees.js           12 original SVG tree species
js/trees-shade.js     baked radial foliage shading and trunk light
js/scenery.js         grass island, meadow and tuft SVGs
js/app.js             state, timer engine, views, achievements, grid arrangement
manifest.webmanifest  PWA manifest
sw.js                 offline cache
icons/                icon.svg + generated PNGs
```

## Credits & disclaimer

Inspired by [Forest](https://www.forestapp.cc/) by Seekrtech. Not affiliated with, endorsed by, or connected to Seekrtech. No Forest assets are used — all tree artwork is original. This build does not plant real trees.

Focus data stays in the browser on the device. Nothing is uploaded.
