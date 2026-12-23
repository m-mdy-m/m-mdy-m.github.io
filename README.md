# Mahdi Mamashli — Personal Site

A minimal portfolio for selected open-source projects, books, research papers, and technical articles.

## Design

- Deep charcoal background with a subtle white grid.
- Monochrome palette: soft white, grey, and restrained contrast.
- Sticky responsive navigation.
- Small hover and page-transition animations, with reduced-motion support.
- Dedicated repository pages that display each project's upstream README.

## Pages

- Home
- Projects and repository details
- Books
- Papers and individual paper pages
- Articles from DEV and Medium
- About

## Development

Requirements: Node.js 22 and pnpm 9.

```sh
pnpm install
pnpm dev
pnpm build
pnpm preview
```

## Content

- `src/data/projects.ts` — selected repositories.
- `src/content/books` — book records and descriptions.
- `src/content/papers` — research paper records.
- `src/services/articles.service.ts` — DEV and Medium article feeds.
- `src/styles/global.css` — theme, grid background, and responsive layouts.

## Deployment

GitHub Pages is built and deployed through GitHub Actions.
