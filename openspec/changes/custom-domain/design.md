# Design

## Context

The site is a static Astro build (`dist/`). Today `.github/workflows/deploy.yml` runs `pnpm check:media-rights`, `pnpm check:legal` and `pnpm build` with `SITE_BASE=/<repo>/` and deploys to GitHub Pages. `astro.config.mjs` reads `SITE_BASE` and `SITE_URL`; `Base.astro` derives canonical and Open Graph URLs from `Astro.site`; internal links go through `withBase`. `danamus.com` is registered on Cloudflare, which hosts its DNS. The package manager is pinned with `packageManager: pnpm@…` in `package.json`.

## Goals / Non-Goals

**Goals:**
- Production at `https://danamus.com/` from `main`, previews per PR visible only to the owner.
- A redirect file in the repository for later download and update links.

**Non-Goals:**
- Keeping the github.io address alive.
- Cloudflare Web Analytics or any tracking (the privacy notice promises none).
- Hosting app installers (they exceed the per-file limit of Pages; they go to a separate store in a later change).

## Decisions

### Cloudflare's Git integration, not GitHub Actions + wrangler
Cloudflare Pages connects to the repository through its GitHub app, builds `main` as production and every PR branch as a preview, and posts the preview link on the PR. No API token is stored in GitHub secrets, and nothing deploys from a workflow (which also keeps the pre-push security hook's scope unchanged). Alternative: keep a workflow that builds and deploys with `wrangler pages deploy`; it needs a Cloudflare API token as a GitHub secret and reimplements previews. Rejected for more moving parts.

Build settings: framework preset none, build command `pnpm check:media-rights && pnpm check:legal && pnpm build`, output `dist`, env `SITE_BASE=/`, `SITE_URL=https://danamus.com`, `NODE_VERSION` matching the version used today in the workflow (22). pnpm comes from the `packageManager` field; if the build image does not pick it up, the build command starts with `corepack enable`.

Preview builds use the same command, so a PR with uncleared media or an inconsistent legal config fails in preview first.

### Previews protected with Cloudflare Access
`*.pages.dev` preview URLs are public by default. Pages' "Enable access policy" on preview deployments puts Cloudflare Access (free tier) in front of them, with a policy that allows only the owner's email (one-time PIN login). Previews also send `X-Robots-Tag: noindex` by default on `pages.dev`. The project's production `*.pages.dev` URL stays reachable, with the same public content as `danamus.com`.

### Apex as canonical; `www` by a Cloudflare redirect rule
The apex `danamus.com` is added as the Pages custom domain (Cloudflare creates the CNAME-flattened record). `www.danamus.com` gets a proxied DNS record and a "Redirect from WWW to root" rule (301, keeping path and query). HTTP to HTTPS via "Always Use HTTPS".

### `public/_redirects` for future redirects
Cloudflare Pages reads `_redirects` from the output folder; Astro copies `public/_redirects` into `dist/`. This change adds the file with only a comment that explains the format, so later changes (download links, update file) just add lines. A temporary test line is used during verification and removed.

### Retire GitHub Pages
`deploy.yml` is deleted and Pages is disabled in the repository settings after `danamus.com` serves the site. The github.io address then returns 404; acceptable before launch.

### Privacy notice
The hosting paragraph names Cloudflare, Inc. (United States), the request data in its logs for delivery and security, the transfer to the United States under the EU-U.S. Data Privacy Framework and standard contractual clauses, with links to Cloudflare's privacy policy. Wording is checked against Cloudflare's current privacy policy page at implementation time; the source links go in the file's header comment as today.

## Risks / Trade-offs

- [Build image differs from the Actions runner (pnpm, Node, `sharp`)] → first build on a preview branch before switching DNS; pin `NODE_VERSION`.
- [Downtime while switching] → GitHub Pages stays as is until `danamus.com` serves the Cloudflare build; only then delete the workflow and disable Pages.
- [Cloudflare Access misconfigured, previews public] → verify with a private window as a task.
- [Rollback] → restore `deploy.yml` from git and re-enable GitHub Pages; the domain can stay on Cloudflare DNS.
