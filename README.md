# Mohammad Gulfam — Audited Portfolio

This is an isolated public GitHub Pages deployment repository, copied from the audited frontend in `nEW-pORTFOLIO` (branch `mINT`) without changing the source repository.

Includes the revised hero, three concept case studies, services, portfolio gallery, contact section, project images and automated smoke tests.

## Live site
https://mohdtalibrazvi01-ai.github.io/gulfam-portfolio-live/

**Status:** GitHub Pages must be enabled in **Settings → Pages → Source → GitHub Actions**. Once enabled, the `Test, build and deploy portfolio to GitHub Pages` workflow on `main` installs dependencies, checks the portfolio, builds the website and deploys the output.

## Local build

```sh
cd frontend
npm install --legacy-peer-deps
node scripts/portfolio-smoke.cjs
npm run build
```

The original repository and Netlify site are not touched by this deployment.
