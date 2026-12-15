# Team ChemEca, IIT Bombay — 2026–27 site

Website for Team ChemEca, IIT Bombay's student team for sustainable chemical engineering.

**Live site:** https://mmniranjan07.github.io/ChemEca-2026/

Built with React, Vite, Tailwind CSS and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

## Publish

Every push to `main` builds the site and publishes it to the `gh-pages` branch
(see `.github/workflows/deploy.yml`). GitHub Pages serves that branch.

To publish by hand instead, run `npm run deploy`.

If the repository is renamed, update `base` in `vite.config.js` to match the new name.
