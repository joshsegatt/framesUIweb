# Design

Category-standard dark tool site, chosen by the owner. The page proves "simpler" by letting the visitor operate a graph.

**Source of truth (owner, 2026-12-15): the site must look like the FramesUI app itself.** Brand, tokens, materials and node anatomy come from the app repo ([joshsegatt/FramesUI](https://github.com/joshsegatt/FramesUI)) (`DESIGN.md`, `brand/`, `src/renderer/styles.css`, `src/renderer/flow/flow.css`, wire colours in `FlowEditor.tsx`). When the app changes, follow it.

## Brand
- Name: FramesUI, "UI" in weight 380 and muted. Mark: the orange F (`#ff6200`) whose middle arm is a loose frame (`brand/frames-mark.svg`). Favicon from `brand/frames-icon-small.svg`.

## Color
- Near-black ground `#0a0a0c`, the app's own `--bg`, on the landing page and the docs alike. The hero floor follows buzzy.now (owner, 2026-12-15): a lifted field `#0e0e11` masked by `radial-gradient(82% 78% at 50% 48%)`, a 13 px grid of 2 px white dots at 25% that part around the pointer on springs (and ripple out when a render lands), and a vignette `radial-gradient(60% 55% at 50% 46%)` darkening to 66% at the edges.
- Media: the hero and the carousel show only real FramesUI output (four scenes from the app's `assets/vitrine`, Z-Image stills and LTX 2.3 clips, in `media/`). Never put synthetic art where a render is expected.
- Text `#f4f4f6`, muted `#a6a6ae`, faint `#86868f`. Lines are white at 7%.
- One accent, orange `#ff6a1a`: focus, progress, filled share of a slider, the output-node dot, wires of the close section and the handwritten notes. **Download is the one orange fill** (owner, 2026-12-15, to own a brand colour the way comfy.org owns its yellow): `linear-gradient(180deg, #ff7d33, #ff6a1a)` with ink `#140700` (about 7:1), a 30% top light and an orange-tinted drop shadow, in the bar, the hero and the close, on the site and the docs. Every other button stays graphite or white.
- Secondary text is the app's `#a6a6ae` and faint `#86868f` on both the landing page and the docs.
- Wire colours by data type, as the app's Workflow editor draws them: model `#f2a65a`, conditioning `#e8b99a`, latent `#e48fc6`, image `#62b8f0`. Error `#ff7b72`.

## Materials (from the app)
- Raised: `linear-gradient(180deg, #2d2d32, #28282d)` with a 6% top light and a short three-layer shadow. Nodes, the pressed half of a segmented control, small buttons.
- Well: `#0c0c0f` with an inner shadow. Text fields, segmented tracks.
- Track: white at 5%. Language toggle.

## Type
- Geist everywhere (`ss01`, `cv11`), headings 650 at -0.045em. Tabular numerals for every number. Handwritten notes: Caveat 600 in orange.
- No eyebrow labels above headings.

## Components
- Node: the app's Workflow node. Raised graphite, 14px radius, 13.5px/650 title, port rows with lowercase type names (`model`, `conditioning`, `latent`, `image`), a darker field floor below with sunken inputs, the app's segmented control and slider (white thumb, orange fill). Output nodes carry a 7px orange dot before the title. Running: 1.5px orange ring with a short glow.
- Port: 12px dot in the type colour with a dark ring, on the node edge at its row.
- Wire: 2.5px solid in the type colour, a faint white dash flow on top, one-shot comet when a value changes.
- Hero composition (desktop, laid out in `fitHero()`): copy top left with a two-line headline that never wraps further (sized by `min(4.4vw, 8.4svh)`); the output node on the right page margin, 33–40rem wide, centred on the whole composition; the graph in a band under the copy reading left to right into it. On short screens the prompt shortens to three lines so the graph stays in the first view. The note first says "pick a scene, press play"; after the visitor's first run it redraws as "now drag a node". The prompt well is a button that steps to the next scene; its caret shows only while it types. Run is a labelled raised button under the seed.
- Render light: the Save node lights the hero floor. A blurred 32px thumbnail of the current scene (`media/amb/`) sits under the node in screen blend, follows it when dragged, dims while a run renders and crossfades to the new scene when the render lands.
- The local statement sits on the real whale clip (`media/baleia.mp4`), dimmed and faded into the page on every edge, with a mono caption naming the scene and the models. The clip loads two screens early, plays only on screen and eases in scale with scroll.
- Product menu (bar, "Product"): one slab panel under the bar, opened on hover (90ms intent, 240ms grace) or click, closed by Escape, a click outside or tabbing out. Left, a card with a real screen of the app; hovering or focusing an entry crossfades that entry's screen in (cropped to the part it is about, `MENU` in main.js) with its one-line description. Right, four columns (Create, Change, Build, Manage), each entry a docs guide, and a Resources row. It reveals with a clip-path wipe and the entries settle in one after another. Below 1200px the same panel becomes the whole phone menu (sections first, then the columns), opened by the menu button.
- The site and the docs are one repo and one address: `public/` holds the landing page and the VitePress docs live under `/guide/` with the same bar and Product menu (`SiteHeader.vue`, `menu.ts`), a search field in the bar, a row of docs tabs (Get started, Create, Workflows, Manage, Help), a sidebar per tab with Phosphor icons and an orange pill for the current page, and a docs front page with three real screens to start from and every guide listed by tab.
- Spec sheet (`#specs`, before the close): eight facts from the app README in a hairline grid (4 columns, 2 on tablets, 1 on phones). Each cell has a mono index and key, one large value (Geist, or Geist Mono for `.json` and `127.0.0.1`) and one muted line. Cells rise in one after another the first time the grid is seen and the figures count up; an orange hairline draws across the top of a cell on hover.
- The app section (`#app`, after the untangle): real captures of the desktop app in a window with a Windows title bar (`media/app/en|pt-BR`, copied from the app repo's `site/public/media`; they swap with the language). Three steps: the generation recording (`generate.mp4`), the Video tab with LTX 2.3 as a simple form, the Workflow tab. At 1024px and up, with at least 600px of height, the section pins and scroll picks the step; the window tilts flat as it arrives. Stacked, the steps cycle on their own until one is tapped, and on phones the screen zooms on the area the step is about. An orange ring marks that area (prompt box, simple form, Workflow tab), and a blurred thumbnail of the screen's content lights the floor behind the window.
- Button: pills. One white pill per screen for the action (`#fff` to `#efeff2`, black text); everything else is raised graphite.

## Motion
- One loop in `main.js` drives everything; easing `cubic-bezier(.16,1,.3,1)`.
- The pointer is a light over the hero: nodes tilt to face it, shift by a per-node depth, cast their shadow away from it and catch a sheen plus a hot orange edge. Wires stay glued to ports.
- Nodes drag on a spring (fixed 60 Hz steps) and move with arrow keys when the header is focused.
- A render run speeds the wire flow, raises the wire glow and ends with a pulse on the Frame node.
- Engine rule: section positions are measured on layout change only; the frame loop reads `scrollY`, and per-frame writes are transform, clip-path and canvas.
- Entrance: nav drops, headline lines rise out of a blur, nodes settle in, the handwritten note draws itself.
- Curved carousel: ten portrait frames on a cylinder curve (clip-path quads recomputed per frame), auto-drifting left, draggable with momentum.
- Scroll-scrubbed untangle (12 nodes to 4): HTML nodes on a fixed design canvas (1200 × 560, stacked 430 × 720) scaled to fit. The tangle is a ComfyUI default graph with its port rows and wires in the app editor's type colours (two reroutes, a LoRA Loader marked missing); the extra nodes shrink into the node that replaces them, the four that stay become the hero's FramesUI nodes, the Sampler bar runs to 8/8 and Save image develops the real desert render, then lights up orange.
- Velocity-skewed marquee, word-by-word statement, dashed ring and converging wires on the download button.
- `prefers-reduced-motion` removes all of it; content is never hidden behind motion.

## Layout
- Desktop graph is absolutely positioned by fractions of the stage (>=1100px); below that it stacks into a grid with vertical wires.
