# Tasks

## 1. Cloudflare project (user, outside the repository)

- [ ] 1.1 (User) In Cloudflare → Workers & Pages → Create → Pages → Connect to Git, authorize the Cloudflare GitHub app on `MarcoCivettini/Danamus-website` only, production branch `main`, build command `pnpm check:media-rights && pnpm check:legal && pnpm build`, output `dist`, env `SITE_BASE=/`, `SITE_URL=https://danamus.com`, `NODE_VERSION=22`. Verify: the first build of `main` succeeds and the `*.pages.dev` URL shows the site with styles and media.
- [ ] 1.2 (User) In the Pages project → Settings → enable the access policy for preview deployments, allowing only your email. Verify: opening a preview URL in a private window shows the Cloudflare Access sign-in.

## 2. Repository changes

- [ ] 2.1 In `astro.config.mjs` default `site` to `https://danamus.com` and update the base-path comment. Verify: `pnpm build` writes `<link rel="canonical" href="https://danamus.com/">` in `dist/index.html` and `https://danamus.com/prezzi/` in `dist/prezzi/index.html`.
- [ ] 2.2 Add `public/_redirects` with a comment that explains the Cloudflare Pages format. Verify: `pnpm build` copies it to `dist/_redirects`.
- [ ] 2.3 Update the hosting part of `src/pages/privacy.astro` to Cloudflare, Inc. (logs, purpose, retention as stated by Cloudflare, transfer to the US with DPF and SCCs), with the sources checked on Cloudflare's privacy policy and listed in the header comment. Verify: the built `/privacy/` names Cloudflare and no longer mentions GitHub.
- [ ] 2.4 Check the sub-path build still works. Verify: `SITE_BASE=/Danamus-website/ pnpm build` emits asset URLs prefixed with `/Danamus-website/`, and `pnpm build:preview` still succeeds.
- [ ] 2.5 Update the README publishing section: Cloudflare Pages, build settings, custom domain, `www` rule, preview access, the `_redirects` file. Verify: the section no longer describes GitHub Pages as the host.
- [ ] 2.6 (User) On the PR of these changes, open the Cloudflare preview link. Verify: the preview loads after sign-in and shows the Cloudflare privacy text.

## 3. Switch to danamus.com (user, after merge)

- [ ] 3.1 (User) In the Pages project → Custom domains add `danamus.com`; in the zone add a proxied `www` record and the "Redirect from WWW to root" rule; turn on "Always Use HTTPS". Verify: `https://danamus.com/` serves the site with a valid certificate and `http://www.danamus.com/prezzi/` ends on `https://danamus.com/prezzi/`.
- [ ] 3.2 Verify the redirect file: deploy a temporary line `/prova-redirect /prezzi/ 302`, check `curl -sI https://danamus.com/prova-redirect` answers 302 with `location: /prezzi/`, then remove the line.

## 4. Retire GitHub Pages

- [ ] 4.1 Delete `.github/workflows/deploy.yml` once 3.1 passes. Verify: no workflow deploys to Pages on the next push to `main`, and `danamus.com` still updates from Cloudflare.
- [ ] 4.2 (User) In the repository Settings → Pages, unpublish the site. Verify: `https://marcocivettini.github.io/Danamus-website/` answers 404.
