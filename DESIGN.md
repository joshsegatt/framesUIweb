# Design

The landing page is one continuous shot. A picture the visitor changes becomes a film, the film turns out to be the face of Cue, and inside that face are the pictures the app made. Every movement says something the product does; nothing moves only to move. Chosen by the owner on 2026-12-27, from references studied for principle, not copied.

The docs under `/guide/` keep their own dark, quiet look (`.vitepress/theme`) and share the brand, the bar and the fonts.

## Brand
- Name: FramesUI, "UI" in weight 380. Mark: the F whose middle arm is a loose frame, in the text colour on the page, orange `#ff6200` in the icon.
- Cue is the glass robot: red-orange glass body, gold ring, cream screen, black glossy eyes, amber arms and feet. Never redraw him by hand; new pictures come from FLUX.2 Klein with his reference.
- The page speaks the app's language: the same tall Anton capitals as the app's home screen, the same orange.

## Colour
Colour owns whole sections, so the scroll has a rhythm: picture, orange, black, orange, dark brown, paper, dark brown, orange.
- Orange `#ff6a1a`, lit to `#ff9a52` and burnt to `#ef5205` in a radial gradient. Words on it are cream `#fff6ec` when large and ink `#1c0a02` when small.
- Ink brown `#120d0a` (Cue's demo, requirements, footer), tunnel black `#050506`, paper `#efece6` (graph and app).
- Buttons: download is `#ff7d33` on pictures and ink on orange. Pressed chips are white.

## Type
- Anton for `h1` and `h2` only, uppercase, line height 1.06 to 1.26 (Portuguese capitals carry accents and cedillas: check them at every size).
- Geist for everything else (`ss01`, `cv11`). Geist Mono only for file names.
- No small label above a heading, no numbered sections.

## The page
1. **Four scenes** (`#topo`): the same car and Cue by day, by night, in snow and in the desert. A chip opens the next scene in a circle from itself. They change on their own until someone touches them.
2. **The camera** (same pinned section, 560svh): the scene returns to day, the still becomes the film it is the first frame of, the camera pulls back until the film is the screen of Cue's face, then goes in through it to the tunnel. Drawn on a 2D canvas (orange with a hole, `cue-oco.webp` on top) over one `<video>`.
3. **The tunnel**: 99 pictures on a cylinder, WebGL2, one atlas (`tunel.webp`, 4 × 6). The owner's favourite: keep it.
4. **X-ray** (`#cue`): two aligned pictures of Cue; the pointer or finger wipes one into the other, and the trail fades. Runs by itself until touched.
5. **Ask Cue** (`#ask`): the request types itself, the plan lands, each result comes out of a blur. The paper boat is a real run; the other two say they are examples.
6. **Every shot is a graph** (`#how`, 260svh): the film fills the screen and shrinks into the last node of the workflow that made it.
7. **The app** (`#app`): real screens, per language. **Will it run?** (`#local`), **Download** (`#download`) with what happens after the click, including the Windows warning.

## Motion
- One loop in `main.js`; it reads `scrollY` and runs only the section on screen. No libraries.
- Scroll drives the camera and the graph. Time drives only the tunnel, the X-ray's own path, Cue's demo and the film.
- Easing: `cubic-bezier(.16,1,.3,1)` for arrivals, a quintic smoothstep for the camera, in log scale so the zoom feels even.
- The pause button in the bar stops everything. `prefers-reduced-motion` replaces the zooms with cuts and shows the X-ray half and half and the graph complete.

## Weight
First load stays near 1 MB: one hero picture, two fonts, no video. The film, the tunnel and Cue load as the visitor gets close. Clips ship in AV1 with H.264 behind; phones and data-saver get the `-s` files.

## Words
`public/textos.js` holds both languages. `index.html` carries the English ones, and the build writes `/pt-BR/` and fails if they disagree. Every claim comes from the app's README or `guide/`; demonstrations say what is real and what is an example.
