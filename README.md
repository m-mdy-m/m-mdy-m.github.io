# Genix — Personal Site

A dark, retro-terminal-inspired portfolio built with Astro.

## Interface

- Compact dashboard homepage with repository tiles and profile links.
- Monospace typography, muted green accents, subtle borders, and restrained motion.
- Dedicated project pages with repository metadata and the upstream README rendered at build time.
- Books, papers, and articles are sourced from content collections and author feeds.
- Responsive layout and reduced-motion support.

## Development

Requirements: Node.js 22 and pnpm 9.

```sh
pnpm install
pnpm dev
pnpm build
pnpm preview
```

## Content

- `src/data/projects.ts` — curated repository index.
- `src/pages/projects/[slug].astro` — repository detail page and README rendering.
- `src/content/books` — book records and long-form descriptions.
- `src/content/papers` — research papers.
- `src/services/articles.service.ts` — DEV and Medium article feed.
- `src/styles/global.css` — terminal theme and responsive layout.

The homepage is intentionally compact. Longer lists and repository documentation live on their own pages and use a restrained scroll area.

## Deployment

GitHub Pages is built and deployed through GitHub Actions.
