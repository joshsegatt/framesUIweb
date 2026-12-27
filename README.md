# FramesUI website

The website of [FramesUI](https://github.com/joshsegatt/FramesUI), AI images and video on your own computer: the landing page and the documentation, at one address.

- **Landing page:** `public/index.html`, `public/styles.css`, `public/main.js`. Static, in English and Portuguese, with no build step of its own.
- **Documentation:** `guide/*.md`, built with [VitePress](https://vitepress.dev). One page per thing the app does; when the app changes, the page changes with it.
- **Shared bar and Product menu:** `.vitepress/theme/SiteHeader.vue` and `menu.ts` (the landing page carries the same menu in `public/main.js`).
- **Cue, the mascot:** `public/cue.js` is built from the mascot of the app with `node scripts/cue/build.mjs <app>/src/renderer`; the clips are in `public/media/cue`.
- **Clips on the landing page:** each one ships as AV1 (`name.av1.mp4`, SVT-AV1 preset 3, CRF 36, 10-bit) and H.264 (`name.mp4`). The five in `public/media/reel` also have a 1120 × 616 cut (`name-s`, CRF 38) for phones and small players, and every scene has a 400 px thumbnail (`name-t.webp`). A new clip needs all of them.
- **Design and claims:** `DESIGN.md` and `PRODUCT.md`.

```powershell
npm install
npm run dev       # http://localhost:5173/ (the landing page), /guide/ for the docs
npm run build     # .vitepress/dist, fails on a broken link
```

Screenshots and clips in `public/media` are recorded in the real app by `scripts/docs-media.mjs` in the app repo.

Every push to `main` goes live at [framesui.org](https://framesui.org) through GitHub Pages (`.github/workflows/deploy.yml`).

Free software under the [GPL-3.0](LICENSE), like the app.
