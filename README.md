# NanoXR Website

Official website, documentation and interactive engine demos for NanoXR.

- Website: https://anyelo888ra-ux.github.io/NanoXR-Website/
- Documentation: https://anyelo888ra-ux.github.io/NanoXR-Website/docs/
- Playground: https://anyelo888ra-ux.github.io/NanoXR-Website/playground/
- Engine repository: https://github.com/anyelo888ra-ux/NanoXR
- Current engine release used by the Playground: **v0.2.1**

## Contents

- `index.html`: project landing page.
- `docs/`: current overview, ES-module quick start, architecture, browser support and security guides.
- `playground/`: four interactive 3D scenes rendered by NanoXR's own WebGL2 engine.
- `assets/`: shared styles, site behavior and favicon assets.
- `.github/workflows/pages.yml`: GitHub Pages deployment.

## Playground scenes

The Playground imports the pinned engine build:

`https://cdn.jsdelivr.net/gh/anyelo888ra-ux/NanoXR@v0.2.1/nanoxr.js`

Scenes:
1. DVD Bounce — animated box mesh.
2. NanoXR N — grouped meshes and scene-node transforms.
3. Energy Orb — sphere meshes and orbiting satellites.
4. Mini Room — a small environment built from NanoXR meshes.

These are rendered by NanoXR's WebGL2 scene graph and renderer, not by CSS 3D or an external 3D engine. WebXR entry is shown only when immersive VR is reported as supported. The Playground debug console shortcut is **Ctrl + Shift + F10**.

## Current engine scope

NanoXR v0.2.1 is an early development release. WebGL2 is the implemented renderer. WebXR session and view-matrix integration plus normalized XR input data are foundations; full controller/hand visualization and physical headset validation remain in progress. A complete WebGPU renderer is not shipped.

See the [documentation](https://anyelo888ra-ux.github.io/NanoXR-Website/docs/) for setup, architecture and limitations.

## GitHub Pages

Set **Settings → Pages → Build and deployment → GitHub Actions**. Commits to `main` deploy the site.
