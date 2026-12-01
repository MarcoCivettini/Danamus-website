# Proposal

## Why

The owner wants to see how many people download the desktop beta, per platform, in the same Cloudflare Web Analytics dashboard used for visits. Today a download button links to `/download/<platform>`, a 302 straight to the installer on R2: no page loads, so Web Analytics never sees it.

## What Changes

- Download buttons and the versions dropdown link to a new page per platform, `/download/macos-arm64/` and `/download/windows-x64/`. The page loads like any other (with the Web Analytics beacon on production), starts the download at once through the redirect, now at `/download/<platform>/file`, and shows the first-launch steps for that system while the builds are unsigned.
- Each download then appears in Web Analytics as a page view of its `/download/<id>/` path, per day, with country and referrer.
- **BREAKING (beta-downloads)**: the first-launch dialog on the home page is removed; its content moves to the download page. Without JavaScript the page still starts the download (meta refresh) and offers a manual link.
- **BREAKING (beta-downloads)**: the installer redirect moves from `/download/<platform>` to `/download/<platform>/file`; old links to `/download/<platform>` now open the download page, so they are counted too.
- The home anchor `#scarica` becomes `#download`: paths and anchors are in English.
- The download pages are excluded from search engines.
- The privacy notice lists the app's new usage events (first launch, analysis started, completed or failed, video exported) from the app change `track-usage-funnel`.

## Capabilities

### New Capabilities

### Modified Capabilities
- `beta-downloads`: buttons link to a download page that starts the download and holds the first-launch help; downloads are counted as page views.

## Impact

- New `src/pages/download/[id].astro`; `src/components/Cta.astro` and `src/site.config.ts` (links); `src/components/DownloadDialog.astro` removed and dropped from `index.astro`.
- No new provider, cookie or third-party request: the privacy notice already covers Web Analytics page views. `public/_redirects` moves the installer rules to `/download/<id>/file`; `Nav`, `FinalCta` and `prezzi` use the `#download` anchor.
- Ordering: the unarchived change `beta-feedback-site` also modifies "First-launch help is shown while builds are unsigned"; archive it before this one.
