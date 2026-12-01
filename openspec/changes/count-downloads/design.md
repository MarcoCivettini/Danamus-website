# Design

## Context

Download buttons (`Cta.astro`) link to `/download/<id>`, a 302 in `public/_redirects` to R2. `DownloadDialog.astro` opens over the home page on click with the first-launch steps. Cloudflare Web Analytics (`Base.astro`, production only) counts page loads only.

## Goals / Non-Goals

**Goals:** downloads per platform per day in the Web Analytics dashboard, with no new provider.

**Non-Goals:** counting direct hits on `/download/<id>` (shared links, the app updater), exact counts for visitors with ad blockers, server-side counting (Workers Analytics Engine: more precise but not visible in the dashboard; owner chose the dashboard).

## Decisions

- **One static page per platform.** `src/pages/scarica/[id].astro` with `getStaticPaths` over `site.downloads.desktop`, on the `TextPage`-like layout with the site nav. It holds the "Il download è partito" heading, the system's steps (moved from the dialog, shown while `signed` is false) and a manual link "Se il download non parte, scaricalo da qui".
- **Starting the download.** An inline script sets `location.href` to `/download/<id>` after the page has rendered; a `<meta http-equiv="refresh" content="1;url=/download/<id>">` covers no-JS. A download navigation does not unload the page, so the beacon reports the view. Alternative: keep the dialog and fake a page view with `history.pushState`, rejected as fragile.
- **Path naming.** `/scarica/<id>/` (Italian, distinct from the redirect path) so the two never collide in Pages routing.
- **Dialog removal.** `DownloadDialog.astro` and its use in `index.astro` go; the FAQ keeps the first-launch answer.
- **noindex.** `Base.astro` gains an optional `noindex` prop rendering `<meta name="robots" content="noindex">`.

## Risks / Trade-offs

- [Ad blockers block the beacon] → Counts are a lower bound, like visits.
- [Visitors who click twice count twice] → Accepted; trend matters more than the exact number.
- [Leaving the home page on download] → The page links back to the home and shows the steps in full, which reads better than the dialog on mobile.
