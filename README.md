# Portfolio 2026

Source for Putra Andara's portfolio site (React + Vite).

## Run it

```
npm install      # first time only
npm run dev      # local preview at http://localhost:5173
npm run build    # production build into dist/
```

Vercel runs `npm run build` and publishes `dist/` (see `vercel.json`).

## Where things are

- `src/data/site.js` — all text content: services, work items, jobs, links.
- `src/pages/` — one file per page (Home, UI/UX, Contact, Not Found).
- `src/components/` — the building blocks of those pages.
- `src/styles/overrides.css` — styles added on top of the template.
- `public/assets/` — template styles, fonts and images, served as-is.
- `archive/html-v1/` — the previous plain-HTML version of the site.
