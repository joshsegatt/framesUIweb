# Product

FramesUI — a desktop app for AI images and video on your own computer. It runs Frames Engine, its own engine built on ComfyUI and kept in step with it, and wraps it in its own interface: a composer (Image and Video tabs) for most people, and a node editor (Workflow tab) for those who want to build their own graph.

Source of truth for every claim on this site: the app repo (`https://github.com/joshsegatt/FramesUI`: `README.md`, `README.pt-BR.md`, `PRODUCT.md`) and the guides in `guide/` here. Releases: `https://github.com/joshsegatt/FramesUI/releases/latest`.

## Platform

web (this repo is the website: the landing page and the docs; the product itself is the desktop app)

## Stack

The landing page is static HTML, CSS and vanilla JS in `public/` (no build step of its own). The docs are VitePress (`guide/`, `.vitepress/`), with the same bar and Product menu.

## Users

People who want to make AI images and video on their own graphics card without the setup and the wiring, plus those who already use ComfyUI and want node-level control in a calmer tool.

## Positioning

Owner, 2026-12-15, updated 2026-12-27 (the app has optional paid models since 0.21, so "no cloud" is no longer true): align with the app's own line. "AI images and video, on your own computer. Local by default, no subscription, no server queue: your graphics card does the work." Simpler than ComfyUI; the nodes stay one click away.

## Claims we can make (from the app's README and docs)

- Windows 10 and 11, 64-bit. NVIDIA GeForce RTX or GTX and AMD Radeon RX 7000 or 9000. About 25 GB free to start.
- Free software, GPL-3.0. Beta.
- Installs the engine on first run; suggests a model that fits the card.
- Video: text to video and image to video with Wan 2.2, or with sound LTX 2.3.
- Any workflow can open as a simple screen; the node editor opens ComfyUI `.json` workflows and saves `.frames`.
- Privacy: the engine only listens on 127.0.0.1; what you make stays on the PC unless you choose a paid model (OpenRouter, your own account).
- 8 interface languages.

Do not claim beyond these: no performance numbers, users, testimonials or a cloud version.

## Brand Commitments

The app's brand: the orange F mark, the "FramesUI" wordmark, the app's graphite materials. See `DESIGN.md`. Must not resemble comfy.org's identity.

## Evidence on Hand

Real screenshots and recordings exist in the app repo (`site/public/media/`). The demos on this site are synthetic and say so.

## Product Principles

- Simplicity is shown, not claimed: the site lets the visitor operate a graph.
- No invented proof.

## Accessibility & Inclusion

WCAG AA contrast, full keyboard access, `prefers-reduced-motion` honored, content visible without JS animation.
