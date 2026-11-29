# Tasks

## 1. Domain setup (user, outside the repository)

- [ ] 1.1 (User) In GitHub → account Settings → Pages → "Add a domain", add `danamus.com` and create the TXT record it shows in Cloudflare DNS. Verify: GitHub lists the domain as verified.
- [ ] 1.2 (User) In Cloudflare DNS add the four apex `A` records (185.199.108.153, .109.153, .110.153, .111.153) and `CNAME www → marcocivettini.github.io`, all "DNS only". Verify: `dig +short danamus.com` returns the four addresses and `dig +short www.danamus.com` returns `marcocivettini.github.io.`.
- [ ] 1.3 (User) In the repository Settings → Pages set the custom domain to `danamus.com`, wait for the DNS check and the certificate, then tick "Enforce HTTPS". Verify: Settings → Pages shows "DNS check successful" and the HTTPS option is enabled.

## 2. Build configuration

- [ ] 2.1 In `.github/workflows/deploy.yml` set the build env to `SITE_BASE: /` and `SITE_URL: https://danamus.com`. Verify: the workflow YAML passes `actionlint` (or a YAML parse) and the build step shows the new values.
- [ ] 2.2 In `astro.config.mjs` default `site` to `https://danamus.com` and update the base-path comment. Verify: `pnpm build` writes `<link rel="canonical" href="https://danamus.com/">` in `dist/index.html` and `https://danamus.com/prezzi/` in `dist/prezzi/index.html`.
- [ ] 2.3 Check the sub-path build still works. Verify: `SITE_BASE=/Danamus-website/ pnpm build` emits asset URLs prefixed with `/Danamus-website/`, and `pnpm build:preview` still produces the private preview.

## 3. Documentation

- [ ] 3.1 Update the README "Pubblicazione su GitHub Pages" section: published address `https://danamus.com/`, the DNS records, domain verification and HTTPS steps, and the order (settings before merge). Verify: the section names the domain and no longer gives the github.io address as the public one.

## 4. Verification after deploy

- [ ] 4.1 (User, after merge) Open `https://danamus.com/`, `http://www.danamus.com/prezzi/` and `https://marcocivettini.github.io/Danamus-website/`. Verify: all three end on `https://danamus.com/...` with a valid certificate and no missing styles or images.
