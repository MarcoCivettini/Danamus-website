# Tasks

## 1. Cloudflare setup (owner, guided step by step)

- [ ] 1.1 (User) In Cloudflare → Storage & databases → D1 create `danamus-feedback` (location: Western Europe) and run `db/feedback.sql` in its Console. Verify: Explore data shows the empty `feedback` table.
- [ ] 1.2 (User) In Workers & Pages → the site's project → Settings → Bindings add a D1 binding `FEEDBACK_DB` → `danamus-feedback`, for Production only. Verify: the binding is listed under Production.
- [ ] 1.3 (User) In the `danamus.com` zone → Security → WAF → Rate limiting rules add the rule for `/api/feedback` (5 per 10 s per IP, block 10 s). Verify: the rule is listed as active.

## 2. Endpoint

- [ ] 2.1 Add `db/feedback.sql` and `functions/api/feedback.ts` (POST + OPTIONS, CORS for the app origins, validation, insert, 204/400/405/503), and `@cloudflare/workers-types` as dev dependency. Verify: `pnpm build` passes and `npx wrangler pages dev dist --d1 FEEDBACK_DB` answers 204 to a valid body, 400 to an unknown field, 405 to GET.
- [ ] 2.2 Document in the README the setup of group 1, the `curl` check and the reading queries. Verify: after deploy, the README `curl` returns 204 and the row appears in Explore data.

## 3. Privacy notice

- [ ] 3.1 Add the "Feedback dall'app" paragraph to `src/pages/privacy.astro` (what, what not, Cloudflare D1, consent, 24 months, no personal data in comments) and update the date. Verify: `pnpm check:legal` and `pnpm build` pass and the paragraph reads correctly on the page.

## Workflow follow-up

- Archive after the owner checked the endpoint and the privacy page by hand.
