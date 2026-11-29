# Design

## Context

The site is deployed by `.github/workflows/deploy.yml` with GitHub Actions as the Pages source, building with `SITE_BASE=/<repo>/` and `SITE_URL=https://<owner>.github.io`. `astro.config.mjs` reads both, defaulting `site` to `https://marcocivettini.github.io`. `Base.astro` derives canonical and Open Graph URLs from `Astro.site`, and every internal link goes through `withBase`, so only configuration changes are needed. The domain `danamus.com` is registered on Cloudflare, which also hosts its DNS.

## Goals / Non-Goals

**Goals:**
- `https://danamus.com/` serves the site with a GitHub-issued certificate.
- Old links keep working through redirects.

**Non-Goals:**
- Moving hosting to Cloudflare Pages.
- Email routing, legal details, download links, desktop update file.

## Decisions

### Apex domain as canonical, `www` redirects
`danamus.com` is shorter and is what will be printed in the app and on the stores. GitHub Pages redirects `www` to the apex automatically when the custom domain is the apex and a `www` CNAME exists. Alternative: `www` as canonical (easier CDN setups), not needed with GitHub Pages.

### Keep GitHub Pages, DNS only on Cloudflare
DNS records: four `A` records on the apex to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (optionally the matching `AAAA` records `2606:50c0:8000::153` to `8003::153`), and `CNAME www → marcocivettini.github.io`. Proxy off ("DNS only", grey cloud), so GitHub can issue and renew the Let's Encrypt certificate and "Enforce HTTPS" works. Alternative: Cloudflare proxy in front of Pages, which breaks certificate renewal unless SSL mode is tuned; no benefit for a static site today.

### Custom domain set in the repository settings, no `CNAME` file
With GitHub Actions as the Pages source, GitHub ignores a `CNAME` file in the artifact; the domain lives in Settings → Pages. Adding the file would suggest a setting that does nothing. The domain is also verified in the account's Pages settings (TXT record) to prevent takeover by another repository.

### Domain in the workflow env, not hard-coded in pages
The workflow sets `SITE_BASE=/` and `SITE_URL=https://danamus.com`; `astro.config.mjs` defaults `site` to the same value so local builds match. Pages stay free of the domain string, keeping the sub-path build working.

## Risks / Trade-offs

- [DNS propagation or certificate issuance takes minutes to hours] → deploy the config change only after the custom domain shows "DNS check successful" in Settings → Pages; until then the old address keeps working.
- [Deploying the workflow before the domain is set breaks asset paths on the github.io address (built for `/`)] → order in tasks: settings and DNS first, then merge.
- [Rollback] → remove the custom domain in Settings → Pages and revert the workflow commit; the github.io address serves again.
