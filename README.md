# Sebastian Duică (`pireu2.github.io`)

Personal website and engineering portfolio of **Sebastian Duică**, Software Engineer Intern on the Wireless Data Science team at Apple in Munich and M.Sc. Data Engineering & Analytics student at TUM. Built with **Astro 7**, **React 19**, **TypeScript 6**, and **Vanilla CSS**, deployed to GitHub Pages.

- **Live Site:** [https://pireu2.github.io/](https://pireu2.github.io/)
- **Projects:** [https://pireu2.github.io/projects/](https://pireu2.github.io/projects/)
- **Personal:** [https://pireu2.github.io/personal/](https://pireu2.github.io/personal/)
- **LinkedIn:** [https://www.linkedin.com/in/duica-sebastian/](https://www.linkedin.com/in/duica-sebastian/)

## Routes & Highlights

- `/` (`src/pages/index.astro`): Hero, Selected Work (2x2 + lead card), The Route timeline across Târgoviște, Cluj-Napoca, and Munich, and Honours & Credentials.
- `/projects/` (`src/pages/projects.astro`): Filterable atlas of 13 public projects across Quant & Data, Applied AI & Agents, Full-Stack & GIS, and Graphics & Systems.
- `/personal/` (`src/pages/personal.astro`): Motorcycling gallery with inline onboard video, bodybuilding diptych, and favorite RPG & grand strategy games.
- `/404.html` (`src/pages/404.astro`): Custom `noindex, nofollow` fallback page.
- **Visual & SEO Stack:** WebGL2 depth-map parallax footer (`src/lib/depth.ts`), archival engravings layer, Schema.org JSON-LD (`Person`, `ProfilePage`, `CollectionPage`, `SoftwareSourceCode`, `VideoObject`), priority-weighted XML sitemap, and `public/llms.txt`.

## Development

```sh
npm install
npm run dev      # Start Astro dev server
npm run check    # Type-check Astro and TypeScript files
npm run build    # Build static site + sitemap into ./dist/
npm run preview  # Preview the production build locally
```

## Deployment

Pushes to `main` automatically build and deploy `./dist` to GitHub Pages via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

## License & Attribution

- Source code in this repository is licensed under the [MIT License](LICENSE).
- Archival engravings and Bruegel's *Landscape with the Fall of Icarus* are public domain.
- Custom pointer cursors are from the EU4 cursor set (`d0reo` / Paradox, CC-BY-NC).
- Personal photographs remain all rights reserved.
