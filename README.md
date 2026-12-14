# Mohammad Gulfam — Portfolio

Professional graphic design, brand identity, packaging and 3D retail display portfolio.

This is the **public deployment repository** copied from the audited `mohdtalibrazvi01-ai/nEW-pORTFOLIO` frontend. The original repositories remain unchanged.

## Development

```bash
cd frontend
npm install --legacy-peer-deps
npm start
```

## Deployment

The portfolio is built from `frontend/`. GitHub Actions checks the site and publishes the production build to `gh-pages`. For a project repository named `gulfam-portfolio-live`, the expected GitHub Pages URL, once enabled, is:

`https://mohdtalibrazvi01-ai.github.io/gulfam-portfolio-live/`

Open **Settings → Pages** to configure Pages using the `gh-pages` branch and `/(root)` if GitHub Pages has not been enabled yet.

The portfolio's existing visual assets are in `frontend/public/works/`. Unverified client metrics and endorsements are not presented as confirmed work.

**Note:** A static GitHub Pages deployment cannot run the Python backend. The contact form uses an email draft as a fallback when no backend URL is configured.
