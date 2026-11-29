# Design

## Context

The site is static Astro on Cloudflare Pages (danamus.com, production from `main`, previews per branch). `Base.astro` holds the shared `<head>`. The privacy notice already names Cloudflare as hosting processor and states the US transfer safeguard, so the analytics paragraph can reuse those references. The app's statistics are specified in `add-usage-analytics` (danamus repository).

## Goals / Non-Goals

**Goals:**
- Daily visits and page views per page, in the Cloudflare dashboard.
- Privacy notice that covers both the site statistics and the app statistics.

**Non-Goals:**
- Time on page, funnels or events (Cloudflare Web Analytics does not provide them; revisit with another tool if needed).
- A consent banner.

## Decisions

- **Manual snippet in the repository, not automatic injection.** Cloudflare can inject the beacon on Pages with one click, but then it is invisible in the code, also runs on preview deployments and bypasses review. The snippet goes in `Base.astro`, rendered only when `CF_PAGES_BRANCH === "main"` (read at build time; the Pages build sets it), with the token in `site.config.ts`. The token is public by design (it appears in every page). Alternative: automatic injection, rejected for the reasons above.
- **Beacon from Cloudflare's origin.** The script loads from `static.cloudflareinsights.com` with `defer`, so it does not block rendering or affect the performance targets. Self-hosting the beacon is not supported by Cloudflare and would break updates.
- **Notice texts.** Website: a "Statistiche di visita" paragraph next to the cookie section, rewording "non usa strumenti di analisi" into "non usa cookie; conta le visite in forma aggregata con Cloudflare Web Analytics". App: the "Dati di utilizzo" section rewritten per the legal-pages delta. "In breve", page description and last update date updated. Aptabase retention: written as stated in Aptabase's terms at apply time.

## Risks / Trade-offs

- [EDPB guidelines 2/2023 read the ePrivacy rule broadly, so even cookieless beacons could be argued to need consent] → The beacon collects no identifier and only aggregate data, which the Italian Garante treats as technical; the notice states it and the lawful basis. Revisit if guidance changes.
- [Ad blockers block the beacon] → Numbers are a lower bound; accepted.
- [The notice describes app statistics before the app ships them] → Wording says the app asks before sending; acceptable if the site goes live first, and avoids a gap.

## Migration Plan

Create the Web Analytics site in Cloudflare, add the token, merge to `main`. Rollback: remove the snippet; notice text can stay accurate by reverting the paragraph.
