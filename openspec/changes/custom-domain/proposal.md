# Proposal

## Why

The user bought `danamus.com` on Cloudflare (29 Nov 2026). The site is published at `https://marcocivettini.github.io/Danamus-website/`, an address that is hard to share and that cannot be printed on the app stores, in the legal pages or in the desktop app. The domain is also the stable address the desktop app will use for downloads and update checks, so the site has to answer there before the desktop launch.

## What Changes

- The public site is served at `https://danamus.com/` (domain root), over HTTPS. `www.danamus.com` and the old `marcocivettini.github.io/Danamus-website/` address redirect to it.
- The deploy workflow builds for the domain root (`SITE_BASE=/`, `SITE_URL=https://danamus.com`), so canonical links, Open Graph URLs and the share image point to `danamus.com`.
- The default `site` in `astro.config.mjs` becomes `https://danamus.com`, so a local build produces the same absolute URLs as the deploy.
- README: the GitHub Pages section documents the custom domain, the DNS records on Cloudflare and the one-time GitHub settings.
- The build keeps working under a sub-path (needed by the private preview and by any future move), but that is no longer the published address.

Out of scope: the email addresses on the domain, the contact details in the legal pages (still drafts), the download links and the update file for the desktop app. Those arrive with later changes.

## Capabilities

### New Capabilities
- none

### Modified Capabilities
- `site-publishing`: the published address becomes `https://danamus.com/` at the domain root, with HTTPS and redirects from `www` and from the old GitHub Pages address; the sub-path requirement stays as a build capability but no longer describes the public URL.

## Impact

- `.github/workflows/deploy.yml` (build env), `astro.config.mjs` (default `site`), README.
- Outside the repository, done by the user once: Cloudflare DNS records, domain verification in the GitHub account, custom domain and "Enforce HTTPS" in the repository's Pages settings.
- Search engines and anyone with the old link are redirected by GitHub Pages; no content changes.
