# Tasks

## 1. i18n foundation

- [x] 1.1 Add `src/i18n/` (locales, tags, `localeOf`, `localePath`, `messages`, formatting helpers) and verify `pnpm build` still produces the Italian site unchanged
- [x] 1.2 Move every Italian string from components, pages and `site.config.ts` labels into `src/i18n/messages/it.ts` and verify a diff of the built Italian HTML before and after shows only markup-neutral changes

## 2. Routes and layout

- [x] 2.1 Move page bodies to `src/views/` and add `src/pages/[lang]/` routes (home, prezzi, privacy, termini, download/[id]) and verify the build outputs all pages under `/en/ /de/ /fr/ /es/ /pt/ /pl/ /ja/ /ko/ /zh/`
- [x] 2.2 Update `Base.astro` (lang, og:locale, canonical, hreflang, x-default) and make all internal links locale-aware; verify on `/es/` that nav, footer and CTA links stay in Spanish and the head has the ten alternates plus x-default
- [x] 2.3 Add the first-visit inline script and verify in the browser with Accept-Language es, pl and it, with a saved choice, with an internal referrer, and with `navigator.webdriver` set

## 3. Footer switcher

- [x] 3.1 Add the language switcher to `Footer.astro` with the saved-choice click handler and verify it switches the current page, marks the active language, works without JavaScript and is usable at 360 px

## 4. Translations

- [x] 4.1 Write `en.ts`, `de.ts`, `fr.ts`, `es.ts`, `pt.ts`, `pl.ts`, `ja.ts`, `ko.ts`, `zh.ts` for all page copy and verify the build type-checks every catalog as complete
- [x] 4.2 Write the translated privacy notice and terms with the "Italian prevails" notice, and add the language-choice paragraph to all ten privacy notices; verify `scripts/check-legal.mjs` still passes
- [x] 4.3 Review every page in German at phone and desktop widths and fix overflowing text; verify with screenshots

## 5. Docs and integration

- [x] 5.1 Update the README (languages, how to add a text, download counts across language paths) and verify the instructions match the code
- [x] 5.2 Run `pnpm build`, check no third-party request and no cookie on a first visit, and run the security review in guidance mode required before push

## Workflow follow-up

- The owner checks the site in Italian and at least one other language on the Cloudflare preview.
- Archive after verification; deploy before or with the app change `add-i18n`.
