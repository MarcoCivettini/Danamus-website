## Why

The site is behind the app (favorites, vertical export, light theme), shows broadcast footage, repeats fade reveals on almost every block, offers every platform next to the download button and lacks basic search files. The goal is more downloads.

## What Changes

- Landing page rewritten: hero with the match "cut" animation, how it works in 3 steps, what you can do (favorites, vertical video, editor), free and on-device, restyled comparison, FAQ, final call to action. Short texts, one heading level per role.
- One download button for the visitor's system, one quiet link to a new `/download/` page; phones get "send the link to your computer".
- Light theme following the system.
- Motion reduced to micro-interactions and light scroll movement; GSAP, Lenis, pointer glow and fade reveals removed.
- All ITTF footage replaced by a CC BY match, credited.
- SEO: 404 page, robots.txt, sitemap, structured data, new preview image, x-default to English.
- **BREAKING** (site only): the interactive editor demo in the hero is replaced.

## Capabilities

### Modified Capabilities
- `landing-page`, `beta-downloads`, `site-visual-identity`, `product-media`, `hero-editor-demo`, `landing-comparison`, `site-localization`, `site-publishing`, `pricing-page`

## Impact

Ten language catalogs, all landing components, media, `package.json` (two dependencies removed). The new features ship to visitors only with app release 0.3.0: merge this after it is published.
