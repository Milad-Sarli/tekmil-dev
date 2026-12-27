# Tekmil

Marketing site for [Tekmil](https://tekmil.dev), a full-stack engineering studio. The app is a static Vite + React + TypeScript build and can be hosted on Cloudflare Pages with no server runtime.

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

## Cloudflare Pages

| Setting | Value |
| --- | --- |
| Framework preset | None / Vite |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | `/` |
| Node.js version | `22` |

`public/_redirects` sends unknown paths to `index.html` so client-side routing stays intact if it is added later.

## Contact form

The inquiry form validates in the browser and opens a pre-filled `mailto:hello@tekmil.dev` draft. There is no backend endpoint.
