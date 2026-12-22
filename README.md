# NanoXR Website

Official website for the NanoXR web XR engine project. The website is intentionally separate from the engine repository.

## What's inside
- `index.html` — project landing page
- `docs/` — architecture, setup, compatibility notes and roadmap
- `playground/` — interactive gallery: DVD Bounce, NanoXR Cube, Energy Orb and Mini Room
- `assets/` — shared styles, site script and favicon
- `.github/workflows/pages.yml` — GitHub Pages deployment

## Publish with GitHub Pages
1. Open **Settings → Pages**.
2. Set **Build and deployment** to **GitHub Actions**.
3. Pushes to `main` deploy the static website automatically.

Expected URL: https://anyelo888ra-ux.github.io/NanoXR-Website/

## Important technical note
The current gallery is a collection of CSS 3D visual prototypes. It is not yet powered by the NanoXR engine and does not start WebXR sessions. This is intentional: the engine still needs its real scene graph and production renderer before these demos can honestly be described as engine-powered.

Engine source: https://github.com/anyelo888ra-ux/NanoXR
