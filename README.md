# Mahdi Mamashli — Personal Site

A minimal, card-based portfolio and writing site built with [Astro](https://astro.build).

The site brings together selected software projects, open-source work, technical writing, books, and links to the wider publishing ecosystem.

## Local development

Requirements: Node.js 22 and pnpm 9.

```sh
git clone https://github.com/m-mdy-m/m-mdy-m.github.io.git
cd m-mdy-m.github.io
pnpm install
pnpm dev
```

Create a production build:

```sh
pnpm build
pnpm preview
```

## Structure

- `src/pages/index.astro` — home page and selected work.
- `src/pages/projects/index.astro` — curated project catalogue.
- `src/pages/about/index.astro` and `src/pages/contact/index.astro` — profile and contact pages.
- `src/content/` — books, papers, articles, and notes.
- `src/layouts/Layout.astro` — shared site shell.
- `src/styles/global.css` — design tokens and responsive styles.

## Design

The interface is intentionally lightweight: semantic HTML, responsive CSS, no client-side framework, no remote font dependency, and no decorative terminal effects. Project cards are curated rather than generated from every repository, so forks and experiments are not presented as equivalent to maintained work.

## Deployment

GitHub Actions builds the static site and deploys the `dist/` directory to GitHub Pages when changes are pushed to `main`.
