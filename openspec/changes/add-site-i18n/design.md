# Design

## Context

Astro static site on Cloudflare Pages, ~2,800 lines of `.astro`/`.ts`, all copy hard-coded in Italian in the section components, the five pages and `site.config.ts` (labels, plans, analysis times). `Base.astro` sets `lang="it"` and `og:locale` from `site.locale`. The only runtime function is `/api/feedback`; pages must stay static (`site-publishing`). The app change `add-i18n` links to `https://danamus.com/<prefix>/privacy/` (see proposal.md).

## Goals / Non-Goals

**Goals:**
- One typed catalog per language, completeness checked at build.
- No change to the Italian URLs or their content.

**Non-Goals:**
- Translated URL slugs (`/en/pricing/`): slugs stay as they are in every language, to keep one route per page and avoid redirects. Can be revisited later with redirects.
- A server-side redirect on `Accept-Language` (would add runtime code to every page request).
- A sitemap (none exists today).

## Decisions

### Routing by URL prefix, Italian unprefixed
No Astro `i18n` config: the routes are explicit and the locale is read from the URL. URL prefixes are the bare language (`/en/`, `/pt/`), while the declared language tags are `en-US`, `pt-BR`, `pl-PL`, `ja-JP`, `ko-KR` and `zh-CN` (Simplified), listed in `src/i18n/locales.ts`. Each page body moves to a component in `src/views/`; `src/pages/<page>.astro` renders it for `it` and `src/pages/[lang]/<page>.astro` renders it for the nine others through `getStaticPaths`. `download/[id]` becomes `[lang]/download/[id]` the same way. Every component calls `localeOf(Astro.url)`, so the locale is not passed down as a prop.

Alternatives: Astro's built-in `i18n` routing (adds little over explicit routes here, and its helpers would still need wrapping for `withBase`); duplicating pages per language folder (ten copies of layout code to keep in sync).

### Typed catalogs
`src/i18n/messages/it.ts` is the source catalog (nested object, strings and small functions for interpolation); `en.ts`, `de.ts`, `fr.ts`, `es.ts`, `pt.ts`, `pl.ts`, `ja.ts`, `ko.ts`, `zh.ts` are typed `Messages`, so the type checker flags a missing key, and `src/i18n/index.ts` compares every catalog's structure with Italian at build time and fails the build with "Incomplete translations" (a few keys, such as the hero headline words, may differ in length). Short rich texts (a link inside a sentence) are split into parts in the catalog rather than raw HTML. `site.config.ts` keeps facts only (ids, hrefs, prices, legal details); its Italian labels (CTA labels, plans, analysis times, "In arrivo") move to the catalogs. `messages(locale)`, `localeOf(url)` and `localePath(locale, path)` (on top of `withBase`) are the helpers every component uses.

The privacy notice and the terms are long, structured texts: they get one content component per language (`src/legal/privacy/<lang>.astro`, `src/legal/terms/<lang>.astro`) sharing the facts from `site.legal`, with the "translation, the Italian version prevails" notice at the top of the non-Italian ones. The legal date check (`scripts/check-legal.mjs`) keeps reading `site.legal`.

### First-visit redirect in an inline head script
A small inline script at the top of `<head>`, only on Italian pages, runs before paint:
1. read `localStorage["danamus.locale"]` (in try/catch); if set to a non-Italian locale, `location.replace` to the same path under its prefix; if `it`, stop;
2. otherwise stop if `document.referrer` is on the same origin (the visitor moved inside the site, for example from the footer), or if `navigator.webdriver` is true or the user agent looks like a bot;
3. walk `navigator.languages`, take the first supported primary subtag; if it is `it`, stop; if none is supported, use `en`; then `location.replace` to that prefix, keeping hash and query.

Prefixed pages never redirect, so shared links and search results in a language are respected. The script is a few hundred bytes and inline, so no extra request and no flash in practice.

Alternative: a Cloudflare Pages middleware reading `Accept-Language`. Rejected for now: adds a runtime function on every request, against the static-site principle, and the browser list is equally good.

### Footer switcher as plain links
The footer shows a compact list (or a native `<details>` menu on small screens) of ten links to `localePath(lang, currentPath)`, with `hreflang` and `lang` attributes and `aria-current` on the active one. A delegated click handler saves the chosen code in `localStorage["danamus.locale"]` before navigation. Plain links work without JavaScript and are crawlable; without JavaScript the choice is simply not remembered.

### Metadata
`Base.astro` takes `locale` and the page path: `<html lang>`, `og:locale` (`it_IT`, `en_US`, `de_DE`, `fr_FR`, `es_ES`, `pt_BR`, `pl_PL`, `ja_JP`, `ko_KR`, `zh_CN`) with the others as `og:locale:alternate`, canonical of the current version, `<link rel="alternate" hreflang>` for the ten plus `x-default` → Italian. The OG image stays the same (the app capture has no text to translate beyond the UI).

### Formatting
`formatPrice(locale, euro)` and dates (`site.legal.updated` becomes an ISO date formatted per locale) use `Intl` with the locale tag.

### Download counts
Each language has its own download page path, so Web Analytics counts `/download/<id>/` and `/<lang>/download/<id>/` separately. The README's dashboard instructions are updated to filter by path ending in `/download/<id>/`. The `/download/<id>/file` redirects in `_redirects` stay unique.

### Fonts for Chinese, Japanese and Korean
Inter covers Latin scripts only. The font stacks get system CJK fonts after Inter (`"PingFang SC", "Hiragino Sans", "Apple SD Gothic Neo", "Microsoft YaHei", "Yu Gothic", "Malgun Gothic", "Noto Sans CJK"`), and `:lang(ja)`, `:lang(ko)`, `:lang(zh)` put the right one first so shared Han characters use the regional shapes. Nothing is downloaded, so bundle size and the no-CDN rule are unchanged.

## Risks / Trade-offs

- [Machine-quality translations, especially legal text] → Italian prevails and is stated on each translated legal page; the owner or a native speaker reviews before promoting the site abroad.
- [Search engines treating the redirect as cloaking] → crawlers are not redirected, every version has its own URL, canonical and `hreflang`.
- [Long German/French strings break the hero and navigation] → review every page in German at 360 px and desktop widths.
- [Strings left in Italian] → grep for accented letters and common Italian words in components after the migration.

## Migration Plan

Italian URLs and content are unchanged, so existing links and search results keep working. Ship this change before or together with the app's `add-i18n`. Rollback: revert; the prefixed URLs disappear.
