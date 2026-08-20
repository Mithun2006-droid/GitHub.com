# GitHub.com — homepage clone

A production-ready, single-page recreation of the github.com marketing
homepage, built with **Next.js (App Router) + TypeScript + Tailwind CSS**.

## Highlights

- **Pixel-faithful design system** — colors, type scale, spacing, radii,
  breakpoints, and motion curves extracted directly from the live site's CSS
  (Primer Brand tokens). See [`docs/design-reference.md`](docs/design-reference.md).
- **Mona Sans** self-hosted variable font (SIL OFL 1.1) served via
  `next/font/local` — GitHub's brand typeface, with the same weight range
  (400–550) the real site uses.
- **Sections** — hero with email CTA, features carousel (Code / Plan /
  Collaborate / Automate / Secure), customer logo marquee, Copilot story,
  automation accordion, security pillars + stats, collaboration + testimonial,
  customer stories toggle, closing CTA with footnotes, marketing footer.
- **Working interactions** — email signup with validation, header mega-menus
  (keyboard-accessible), mobile drawer, `/`-shortcut search dialog, feature
  carousel autoplay with pause, accordions, and the stories toggle.
- **Accessible** — semantic landmarks, skip links, ARIA tablist/accordion
  patterns, visible focus rings, `prefers-reduced-motion` support.
- **Fast** — zero runtime dependencies beyond React; static prerender; CSS-only
  animations; product "screenshots" are DOM/SVG mocks (no image payload).
- **SEO** — metadata API, Open Graph image, `robots.txt`, `sitemap.xml`,
  semantic heading order.

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
```

Production:

```bash
npm run build
npm start
```

## Structure

```
src/
  app/                 # layout, page, globals.css (design tokens), SEO routes
  components/          # header, hero, carousel, sections, footer, UI primitives
  lib/navigation.ts    # nav/footer content (mirrors github.com)
  fonts/               # Mona Sans variable + license
docs/design-reference.md
```

## License notes

Mona Sans is licensed under the SIL Open Font License 1.1
(`src/fonts/OFL.txt`). GitHub, the GitHub logo, and Octicons are trademarks of
GitHub, Inc. This project is a design study and is not affiliated with GitHub.
