# Tasks

## 1. Download page

- [x] 1.1 Add an optional `noindex` prop to `Base.astro`; verify the meta tag appears only where set
- [x] 1.2 Create `src/pages/download/[id].astro` with the started-download text, the per-system steps while unsigned, the manual link, auto start (script + meta refresh) and `noindex`; verify `pnpm build` produces both pages and opening one starts the download

## 2. Links and dialog

- [x] 2.1 Point the download buttons and dropdown items to `/download/<id>/` (`site.config.ts`, `Cta.astro`); verify every download link in `dist` targets a `/download/<id>/` page
- [x] 2.2 Remove `DownloadDialog.astro` and its use in `index.astro`; verify the home page builds and no dialog markup remains

## 3. Privacy notice

- [x] 3.1 Add the app's new usage events to "Cosa inviamo" in `privacy.astro` and update the date; verify `pnpm check:legal` and `pnpm build` pass

## 4. Verification

- [ ] 4.1 After deploy, download from danamus.com and verify the `/download/<id>/` view shows in Cloudflare Web Analytics

## Workflow follow-up

- Archive `beta-feedback-site` and `add-visit-analytics` before this change.
