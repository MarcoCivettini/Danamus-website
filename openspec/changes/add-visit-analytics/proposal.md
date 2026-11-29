# Proposal

## Why

The owner wants to know how many people visit danamus.com each day and which pages they read, without cookies, without a consent banner and at no cost. The site is already served by Cloudflare Pages, so Cloudflare Web Analytics adds no new provider. The app is getting consent-based usage statistics (Aptabase, change `add-usage-analytics` in `danamus`), and the privacy notice must describe both before either goes live.

## What Changes

- **BREAKING (legal-pages)**: the site may load one third-party resource, the Cloudflare Web Analytics beacon, on production builds only. It still sets no cookies, stores nothing in the browser and shows no consent banner.
- The base layout includes the Cloudflare Web Analytics snippet with the site's public token, only when building for production (`main` on Cloudflare Pages), so previews and local builds send nothing.
- The privacy notice says the site uses Cloudflare Web Analytics (no cookies, no identification, aggregate visit counts), with Cloudflare as processor, legitimate interest as lawful basis and the transfer safeguard.
- The privacy notice describes the app's optional usage statistics: asked at first launch, Aptabase on EU servers as processor, the data sent and not sent, consent as lawful basis, withdrawal from the logo menu.
- The "In breve" summary, the page description and the last update date change accordingly.

## Capabilities

### New Capabilities
- `site-analytics`: aggregate, cookieless visit statistics for the public site and where they are collected.

### Modified Capabilities
- `legal-pages`: the website section names Cloudflare Web Analytics; the app section describes the consent-based usage statistics; the no-third-party rule allows the analytics beacon only.

## Impact

- `src/layouts/Base.astro` (snippet), `src/site.config.ts` (public token), `src/pages/privacy.astro` (texts and date).
- Outside the repo: create the Web Analytics site for danamus.com in the Cloudflare dashboard (manual snippet, automatic injection off) and copy its token.
- Should go live before, or together with, the app release that sends statistics.
