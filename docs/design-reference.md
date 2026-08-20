# Design reference — github.com homepage (extracted 2026-08-20)

Tokens below were extracted from the live github.com homepage CSS
(`home-*.css`, `primer-react-brand-css`, `primer-primitives`, marketing header/footer modules)
and from `@primer/react-brand` (published by GitHub). The implementation maps them 1:1.

## Canvas & color (dark, `[data-color-mode="dark"]`)

| Token | Value |
| --- | --- |
| Page canvas (`--base-color-scale-black-0`) | `#000000` |
| Text default (`--brand-color-text-default`) | `#ffffff` |
| Text muted (`--brand-color-text-muted`, gray-2) | `#a4aea6` |
| Hairline divider (lp-Home override) | `#21262d` |
| Border default (gray-5) | `#353d37` |
| Link accent (`--brand-Link-color-accent`, blue-2) | `#78bafe` |
| Accent green (footer rule, button accent base green-5) | `#5fed83` / `#08872b` |
| Focus ring (blue-3) | `#3094ff` |
| Accent purple (accordion chevron) | `#a371f7` |
| Hero top gradient | `linear-gradient(to bottom, #000240, #000 117%)` |
| CTA pill (light island) | `linear-gradient(90deg,#fffffff2,#ffffff91)`, 1px `#fff` border, 8px radius, 3px padding |
| Secondary button (dark) | bg `#1f232866`, border `#fff`, radius 8px |

## Type — Mona Sans (variable, weights 400–550)

| Brand size | ≤767px | ≥768px | ≥1012px | line-height |
| --- | --- | --- | --- | --- |
| 1000 (display, hero h1) | 40px | 56px | 64px | 1.1 / 1.08 / 1.08, ls −0.035em @1012 |
| 800 (section h2) | 32px | 40px | 48px | 1.2 |
| 600 (section hero h3) | 24px | 28px | 34px | 1.3 |
| 400 (accordion h3) | 20px | 20px | 22px | 1.4 |
| 300 (body/description) | 18px | 18px | 18px | 1.5 |
| 200 (UI/buttons/nav) | 16px | 16px | 16px | 1.5 |
| 100 (footer list/meta) | 14px | 14px | 14px | 1.5 |

Heading weights (variable font): h1 ≈ 425–440, h2 ≈ 440, h3 ≈ 460–480, buttons/labels ≈ 500–550.

## Layout

- Section container max-width: **1280px** (`--brand-Section-container-maxWidth: 80rem`)
- Page gutter: 24px (≥768: 32px, section content ≥1012: 48px)
- Brand grid: 12 cols, gap 16 / 32 / 48
- Breakpoints: 34 / 48 / 63.25 / 80 / 87.5 rem (544 / 768 / 1012 / 1280 / 1400 px)
- Border radius (brand): small 4, medium 8, large 16, xlarge 24, full pill
- Section rhythm: `lp-Spacer` 96–156px; section grid padding 64px block, hairline `#21262d` dividers between grid cells

## Components

- **Buttons** (brand): radius 8px; medium 48px tall, padding 6px 28px; focus ring 4px `#3094ff` offset 2.
  Primary (dark) = white bg / black text, hover `#d2d9d4`. Accent = `#08872b` / white text.
  Secondary (dark) = transparent, 1px `#ffffff29` border → `#ffffff52` hover.
- **Links** (brand `Link`): colored `#78bafe`, animated underline `scaleX(0→1)` on hover, arrow `→`.
- **CTA email form**: white pill w/ floating label (`#24292fe6`), input 260px, black 48px submit button;
  secondary glass button 56px.
- **Accordion**: hairline rows, heading muted → white when open/hover, purple `#a371f7` chevron,
  `grid-template-rows 0fr→1fr` 0.4s `cubic-bezier(.5,.16,.1,1)`.
- **Marquee (LogoSuite)**: gap 96px, 30s linear infinite, edge fade mask, pause on hover.
- **Stats**: 40px heading (32px mobile), `Mona Sans` w≈460.
- **Header**: black, bottom hairline, 16px block padding, dropdown panels: black, radius 8px,
  shadow, 28–32px padding, column groups w/ uppercase monospace titles; mobile: full-screen menu
  with static accordion groups.
- **Footer**: bg `#0f1511` (canvas-subtle), 2px `#5fed83` top rule; newsletter block + 4 link columns
  (2 on mobile); subfooter: monospace 12px uppercase legal + social icons.

## Motion

- Reveal on scroll: opacity 0→1 + translateY(24px→0), 0.8s `cubic-bezier(.2,.4,.2,1)`, 0.1s stagger.
- Easing tokens: `--ease-in-out: cubic-bezier(.5,.16,.1,1)`, `--ease-out: cubic-bezier(.12,.62,.12,.95)`.
- All animation disabled under `prefers-reduced-motion: reduce`.
