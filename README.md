# NanoXR Website

Official website and documentation for NanoXR.
- Website: https://anyelo888ra-ux.github.io/NanoXR-Website/
- Docs: https://anyelo888ra-ux.github.io/NanoXR-Website/docs/
- Playground: https://anyelo888ra-ux.github.io/NanoXR-Website/playground/

## Contents
- `index.html`: landing page
- `docs/`: overview, quick start, architecture, browser support and security guides
- `playground/`: DVD Bounce, NanoXR N, Energy Orb and Mini Room rendered by NanoXR v0.2.0
- `assets/`: shared CSS/JS and PNG/ICO favicon pair
- `.github/workflows/pages.yml`: GitHub Pages deployment

## Favicon
`assets/favicon.png` is primary; `assets/favicon.ico` is the compatibility fallback. Both use the same NanoXR monogram. The previous SVG remains as an unused legacy asset.

## GitHub Pages
Set **Settings → Pages → Build and deployment → GitHub Actions**. Pushes to `main` deploy the site.

## Demo status
The current gallery uses CSS 3D prototypes. It is not yet powered by the NanoXR engine and does not start WebXR sessions. Engine source: https://github.com/anyelo888ra-ux/NanoXR
