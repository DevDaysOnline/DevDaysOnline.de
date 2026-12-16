# DevDays Online website

Static site built with [vite-ssg](https://github.com/antfu-collective/vite-ssg) (Vue 3, Vite) and deployed by Netlify.

- Content lives in `blog/`, `content/session/`, `content/speakers/` and `content/sponsor/` as markdown with frontmatter. `build/content-plugin.js` reads it at build time and exposes it as the `virtual:content` module.
- Pages live in `src/pages/`, detail templates in `src/templates/`, shared pieces in `src/layouts/` and `src/components/`.
- Files in `static/` are copied to the site root.

## Commands

- `npm install`
- `npm run dev` starts the dev server
- `npm run build` writes the static site to `dist/` (Netlify publish directory)
- `npm run preview` serves `dist/` locally

Node 24 (see `.nvmrc`).
