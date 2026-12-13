# React Three.js Portfolio Website

## Install, Run & Build

Make sure you have nodejs and npm installed. Install dependencies with:

```bash
npm install
```

Once it's done start up a local server with:

```bash
npm start
```

To create a production build:

```bash
npm run build
```

## Algorithm — 3D portfolio experience

```
CRA / Vite app boot (src/index.js)
  → App routes pages (Home, Project, …)
  → Three.js / WebGL scene components under src/components
  → Scroll / Framer Motion drive camera & section transitions
  → MDX / project data → case-study pages
  → Optional Cloud Function / puppeteer-script for previews
```

1. User lands on the hero 3D scene.
2. Scroll and motion hooks update scene state (camera, materials, overlays).
3. Project pages load content from `src/pages` + assets.
4. Build outputs a static site (`npm run build`).

This repo is the **Maroo / ShatterFly** working tree (local version). It previously tracked `Portfolio-shutter-fly` but diverged — published here as its own GitHub repo.
