# Studio Compound 360

Portfolio demonstration built with React, Vite and TypeScript. The project pages feature studio photography. The opening interiors, room study, furniture model and proposed design process are concepts. See the [credits](src/main.tsx) and the individual source links in the project pages.

## Local preview

Use Node.js 24 and npm. From the project root, run the following commands.

```powershell
npm ci
npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

Open [the preview](http://127.0.0.1:4173/). For development, use `npm run dev`. This source-only snapshot omits the original image, font-mark and 3D runtime assets, so the portfolio will not render as intended until those files are restored under `public/`. The normal build does not require Blender or network access to Instagram.

## Verification

The original QA scripts and capture files are not included in this source-only snapshot.

## Cloudflare Pages

Use `npm run build` with output directory `dist` and Node.js 24. The build generates a static HTML entry per route and a sitemap. Set `SITE_URL` to the intended origin for an approved custom domain. Without it the build uses `CF_PAGES_URL`, then the local preview origin.

Keep the preview local until publication is approved. The site ships with search indexing disabled. Those directives do not restrict access. A hosted private preview would need access controls. Keep the research files, source assets, reference and QA captures outside the deployed directory.

Before launch, confirm project photography permissions, attribution and contact details with the studio. The enquiry form only generates a downloadable draft. It has no delivery endpoint.
