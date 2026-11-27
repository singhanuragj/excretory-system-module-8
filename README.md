# Excretory System Module 8 — hosting package

This folder is ready to deploy as a static website.

## Quick local test

From this folder, run either:

- `npx serve .`
- `python -m http.server 8080`

Then open the printed localhost URL. Do not open `index.html` directly with `file://`; the binary mesh and service worker require HTTP(S).

## Deploy

- **Netlify:** drag this entire folder into Netlify Drop, or connect it as the publish directory.
- **Vercel:** deploy this folder as a static project; `vercel.json` supplies cache headers.
- **GitHub Pages:** publish this folder. The included `.nojekyll` file prevents Jekyll processing.
- **Other static hosts:** upload every file while preserving the `assets/` directory. Enable Brotli or gzip compression.

## Performance changes

- Three.js, application code, CSS and the head mesh are separate content-hashed assets with immutable caching.
- The 216 KB inline Base64 mesh is now a binary file with precomputed normals.
- Google Fonts were removed from the critical path in favor of system fonts.
- Mobile rendering is capped at 1.5 device pixels and multisample antialiasing is disabled on mobile.
- Touch devices begin at a steady 30 fps; hidden tabs stop rendering and paused scenes are throttled.
- The all-world blocking warm-up was replaced by one-world-at-a-time idle warm-up after the first usable frame.
- Samsung Tab S9 FE/FE+ devices use a dedicated 24 fps, low-memory profile; background world uploads and HD mode are disabled to prevent WebGL graphics resets.
- Add `?perf=1` to the URL to force the same low-memory profile on another Android device.
- Fine-grained startup yields were reduced to coarse checkpoints.
- A service worker precaches the complete lesson for fast repeat visits and offline use.

## Important

Use HTTPS in production so the service worker can install. The original source file was not modified.
