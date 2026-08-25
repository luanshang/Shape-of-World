# Shape of World · Playable Knowledge

An Astro-powered interactive science website. The current focus is an interactive learning experience for the 18 chapters of introductory geology.

> Turn abstract geological concepts into processes you can observe, control, and understand.

[中文 README](./README.md)

## What is included

- An 18-chapter introductory geology atlas
- Full-screen narrative-based interactive experiments
- Earth interior layers, seismic waves, volcanoes, rivers, glaciers, and more
- Interactive parameters such as depth, temperature, pressure, flow speed, viscosity, and volatile content
- Canvas 2D / SVG geological process visualizations
- Responsive layouts and reduced-motion support

## Stack

- Astro 5
- Node.js >= 22.12
- Vanilla JavaScript
- Canvas 2D / SVG
- CSS

## Run locally

```powershell
npm install
npm run dev
```

Open:

```text
http://localhost:4321/
```

## Build and preview

```powershell
npm run build
npm run preview
```

The production output is generated in:

```text
dist/
```

## Push to GitHub and Gitee

Configured remotes:

```text
GitHub: https://github.com/luanshang/Shape-of-World.git
Gitee:  https://gitee.com/luanshangzl/shape-of-world.git
```

The repository includes a `git pushall` alias that pushes the local `main` branch to both remotes:

```powershell
git add -A
git commit -m "Your update message"
git pushall
```

Branch mapping:

```text
Local main → GitHub main
Local main → Gitee master
```

## Project structure

```text
src/
├── data/geology/       Geology concept data
├── pages/geology/      Chapter indexes and interactive detail pages
├── pages/explore/      Standalone immersive experiments
└── styles/             Global and geology-specific styles

public/scripts/geo/     Geological animation and interaction scripts
```

## Example pages

```text
/geology/01-introduction/uniformitarianism/
/geology/02-earth/earth-interior-layers/
/geology/07-earthquake/seismic-wave-discontinuity/
/geology/08-magmatism/volcano-eruption/
/geology/11-fluvial/river-meander/
/geology/13-glacier/u-shaped-valley/
```

## License

This project is for learning, science communication, interaction design, and frontend experimentation. The pages and animations are original implementations based on locally organized study notes.