# JeStudio

JeStudio — digital studio & brand workshop web experience built with React, TypeScript, Vite, and Three.js `0.160`.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 6**
- **Three.js 0.160** (3D interactive studio lobby, WebGL shaders, CRT terminal view, and footer terrain plume)

## Local Development

```bash
npm install
npm run dev
```

### Other Commands

```bash
npm run typecheck   # Run TypeScript compiler checks (tsc --noEmit)
npm run build       # Type-check and build production bundle to dist/
npm run preview     # Serve the production build locally
```

## Repository Structure

| Path | Purpose |
| :--- | :--- |
| `.github/workflows/deploy.yml` | GitHub Actions workflow to build and deploy to GitHub Pages |
| `index.html` | Application HTML entry point with JeStudio metadata and Open Graph tags |
| `src/` | React application shell and frame wrapper (`App.tsx`, `main.tsx`, `index.css`, `src/shaders/`) |
| `public/landing-pages/jestudio.html` | JeStudio interactive landing page experience (HTML, CSS, Three.js 0.160, shaders, and inlined media) |

## Deployment (GitHub Pages)

This repository includes [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds and deploys `dist/` automatically on every push to `main` (or manually via `workflow_dispatch`).

1. Push the repository to GitHub on the `main` branch.
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.

`actions/configure-pages` automatically supplies `VITE_BASE_PATH` during build so assets and the landing-page frame resolve cleanly on both project subpaths (`/<repo>/`) and custom domains (`/`).

## Contact Placeholders

Replace the placeholder addresses in `public/landing-pages/jestudio.html` when ready:

- `hello@jestudio.example`
- `NEWBIZ@JESTUDIO.EXAMPLE`
- `you@example.com`
