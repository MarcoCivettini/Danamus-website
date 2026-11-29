# Tasks

## 1. Analytics snippet

- [ ] 1.1 Add the public Web Analytics token to `src/site.config.ts` (owner creates the site in the Cloudflare dashboard with automatic injection off); verify the value matches the dashboard
- [ ] 1.2 Render the Cloudflare Web Analytics snippet in `src/layouts/Base.astro` only when `CF_PAGES_BRANCH` is `main`; verify `pnpm build` locally produces pages without `cloudflareinsights` and a build with `CF_PAGES_BRANCH=main` includes it once per page

## 2. Privacy notice

- [ ] 2.1 Update the website section of `src/pages/privacy.astro` (cookie paragraph, new "Statistiche di visita" paragraph with processor, lawful basis, transfer); verify against the legal-pages website scenario
- [ ] 2.2 Rewrite the app "Dati di utilizzo" section for the optional Aptabase statistics and add the withdrawal sentence to the rights section; verify against the legal-pages app scenario
- [ ] 2.3 Update "In breve", the page description and the last update date; verify `pnpm check:legal` and `pnpm build` pass

## 3. Verification

- [ ] 3.1 After deploy, open danamus.com with an empty profile and verify no cookie or storage entry is set, the only third-party request is Cloudflare Web Analytics, and the visit shows in the dashboard

## Workflow follow-up

- Archive after the owner checks the live site and the dashboard.
