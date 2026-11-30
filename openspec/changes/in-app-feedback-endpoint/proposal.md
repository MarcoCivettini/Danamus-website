# Proposal

## Why

The app is getting an anonymous in-app feedback bar (Good / Fine / Bad with an optional comment, change `in-app-feedback` in the Danamus repo). Those feedbacks need one place where the owner can read them all, free and inside the Cloudflare account that already hosts the site and the downloads.

## What Changes

- A Cloudflare Pages Function at `POST https://danamus.com/api/feedback` validates the feedback and saves it as one row in a Cloudflare D1 database (`danamus-feedback`). No IP address, user agent or identifier is saved.
- The owner reads the feedbacks in Cloudflare → Storage & databases → D1 → `danamus-feedback` → Explore data. The README explains how, with a few ready SQL queries.
- A rate limiting rule on `/api/feedback` limits abuse.
- The privacy notice gets a "Feedback dall'app" paragraph.
- The site stays static: the function is the only server code and serves only that path.

## Capabilities

### New Capabilities
- `app-feedback-endpoint`: the endpoint that receives app feedback, what it accepts and what it stores.

### Modified Capabilities
- `site-publishing`: "The site builds to static files" allows the one feedback function.
- `legal-pages`: the privacy notice describes the app feedback (added requirement).

## Impact

- New `functions/api/feedback.ts` and `db/feedback.sql`; no new runtime dependency (types only, `@cloudflare/workers-types` as dev dependency).
- Cloudflare setup by the owner: D1 database, binding `FEEDBACK_DB` on the Pages project, rate limiting rule.
- `src/pages/privacy.astro` and README.
