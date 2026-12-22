# NanoXR Website

Official website concept for NanoXR, kept separate from the engine repository.

## Structure
- `index.html` — landing page
- `docs/` — project documentation and current limitations
- `playground/` — interactive standalone visual preview
- `assets/` — shared styles, site script and favicon
- `.github/workflows/pages.yml` — GitHub Pages deployment

## Publish with GitHub Pages
1. Create the repository `anyelo888ra-ux/NanoXR-Website`.
2. Upload these files to the repository root on `main`.
3. In GitHub, open **Settings → Pages** and set **Build and deployment** to **GitHub Actions**.
4. The workflow deploys the static site. The expected URL is `https://anyelo888ra-ux.github.io/NanoXR-Website/`.

The preview is not yet the NanoXR engine itself. It is an interactive visual placeholder; engine integration should follow once the runtime's scene and renderer APIs are ready.
