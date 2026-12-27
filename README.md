# Tekmil

Marketing site for [Tekmil](https://tekmil.dev), a full-stack engineering studio. The app is a static Vite + React + TypeScript build and can be hosted on Cloudflare Workers Static Assets with no server runtime.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The production files are written to `dist`.

## Cloudflare Workers Static Assets

```bash
npm run build
npx wrangler deploy
```

`wrangler.jsonc` uploads `dist` and serves `index.html` for unknown paths (`not_found_handling`: `single-page-application`).

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Assets directory | `dist` |
| Node.js version | `22` |

`public/_redirects` remains in the build output as a fallback for hosts that honor Pages-style redirects.

## Contact form

The inquiry form validates in the browser and opens a pre-filled `mailto:hello@tekmil.dev` draft. There is no backend endpoint.
