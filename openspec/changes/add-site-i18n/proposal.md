# Proposal

## Why

The site is written only in Italian, while Danamus is meant for players across Europe and the US, and the app is being localized at the same time (change `add-i18n` in the app repository). Visitors must read the site in their language, with a way to pick another one.

## What Changes

- The whole site (landing page, pricing, download pages, privacy notice, terms, metadata) is available in Italian, English (US), German, French, Spanish, Portuguese (Brazil), Polish, Japanese, Korean and Simplified Chinese. The list is a starting set the owner can change before implementation.
- Italian stays at the current URLs (`/`, `/prezzi/`, `/privacy/`, …); the other languages live under a prefix: `/en/`, `/de/`, `/fr/`, `/es/`, `/pt/`, `/pl/`, `/ja/`, `/ko/`, `/zh/`, with the same page slugs. No existing link breaks.
- On the first visit to an Italian page, the browser language decides: if the visitor's preferred languages put another supported language before Italian, the site moves to the same page in that language. Unsupported languages go to English.
- The footer gets a language switcher listing the ten languages in their own language. The choice is remembered on the device and wins over the browser language at the next visit.
- Each page declares its language and links its translations (`hreflang`) so search engines show the right version.
- The privacy notice says that the site stores the language choice in the browser (no cookie, no personal data). The legal pages in other languages state that the Italian version prevails.
- Translations are written as part of this change; a native speaker review is recommended, especially for the legal pages.

## Capabilities

### New Capabilities
- `site-localization`: supported languages and URLs, browser-language detection, the footer switcher and remembered choice, per-language metadata and `hreflang`.

### Modified Capabilities
- `landing-page`: "The page is written in Italian" becomes "the page is written in the visitor's language"; the footer requirement adds the language switcher.
- `legal-pages`: the "no cookies" requirement allows storing the language choice in the browser, and the privacy notice describes it; translated legal pages state that the Italian text prevails.

## Impact

- `src/pages`: page bodies move to shared components rendered once per language; new `src/pages/[lang]/…` routes for the prefixed languages.
- New `src/i18n/` (locales, typed message catalogs, helpers); `site.config.ts` keeps facts (links, prices, ids) and loses its Italian labels to the catalogs.
- `Base.astro`: `lang`, `og:locale`, `hreflang` alternates, and a small inline script for the first-visit redirect; `Footer.astro`: the switcher.
- Web Analytics: download pages are counted per language path (`/download/<id>/`, `/en/download/<id>/`, …); totals per platform are the sum of those paths.
- The app links to `/<prefix>/privacy/` for its active language, so this change ships before or with the app change.
