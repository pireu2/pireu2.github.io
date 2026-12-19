# pireu2.github.io

Personal website built with **Astro 7**, **React**, and **TypeScript**, deployed to GitHub Pages via GitHub Actions.

## Development

```sh
npm install
npm run dev      # Start dev server
npm run check    # Type-check Astro and TypeScript files
npm run build    # Build static site into ./dist/
npm run preview  # Preview the production build locally
```

## Deployment

Pushes to `main` automatically build and deploy `./dist` via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).
