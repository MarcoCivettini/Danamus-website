# Proposal

## Why

The user bought `danamus.com` on Cloudflare (29 Nov 2026) and chose to move the site from GitHub Pages to Cloudflare Pages. The site is published at `https://marcocivettini.github.io/Danamus-website/`, an address that cannot be printed on the app stores, in the legal pages or in the desktop app. The desktop launch needs a stable domain with real HTTP redirects (fixed download links that point to the latest release) and a per-PR preview, which GitHub Pages does not offer. GitHub Pages' terms also exclude use as hosting for a commercial business, and subscriptions are coming.

## What Changes

- **BREAKING (site-publishing)**: the site is built and served by Cloudflare Pages at `https://danamus.com/` (domain root, HTTPS). `www.danamus.com` and plain HTTP redirect to it. GitHub Pages is switched off and the old `marcocivettini.github.io/Danamus-website/` address is retired (the site is not launched, so no inbound links need keeping).
- Cloudflare Pages builds from the GitHub repository: every push to `main` deploys production, every pull request gets its own preview deployment, reachable only by the owner. A failed build (including the media-rights and legal checks) leaves the previous deployment online.
- The GitHub Actions workflow `deploy.yml` is removed; the checks move into the Cloudflare build command.
- The site can declare HTTP redirects in a versioned file in the repository, ready for the download links and the desktop update file of later changes (no redirects are added in this change besides what hosting needs).
- The default `site` in `astro.config.mjs` becomes `https://danamus.com`.
- Privacy notice: the hosting provider becomes Cloudflare, Inc., with its server logs and the transfer to the United States.
- README: the publishing section describes Cloudflare Pages, the one-time setup and the preview links.

Out of scope: email on the domain, the controller details in the legal pages (still drafts), the download links and the update file for the desktop app.

## Capabilities

### New Capabilities
- none

### Modified Capabilities
- `site-publishing`: deployment moves from GitHub Pages to Cloudflare Pages at `https://danamus.com/`, with HTTPS, `www` redirect, a versioned redirect file, and per-PR previews protected so only the owner can open them.
- `legal-pages`: the website section of the privacy notice names Cloudflare instead of GitHub as hosting provider.

## Impact

- Removed: `.github/workflows/deploy.yml`. Changed: `astro.config.mjs`, `src/pages/privacy.astro`, README. Added: `public/_redirects` (initially only comments).
- Outside the repository, done by the user once: Cloudflare Pages project connected to the GitHub repository, custom domain, `www` redirect rule, Cloudflare Access on preview deployments, GitHub Pages switched off.
- No new npm dependencies.
