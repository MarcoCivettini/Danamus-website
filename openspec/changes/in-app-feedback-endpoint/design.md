# Design

## Context

The site is Astro static output deployed by Cloudflare Pages from `main`. Pages runs files in a root `functions/` folder as Functions next to the static build, with no adapter and no change to the Astro build. See the app change `in-app-feedback` for the client side and for why D1 was chosen over Aptabase, a form service or GitHub issues.

## Goals / Non-Goals

**Goals:** one free place to read every feedback; strict input; no identifying data stored.
**Non-Goals:** an admin page on the site, email notifications, charts.

## Decisions

**Pages Function + D1** (`functions/api/feedback.ts`, binding `FEEDBACK_DB`). Same project, same domain, deployed with the site, free tier far above the expected volume. A separate Worker would need its own deploy and route for no gain.

**Table** (`db/feedback.sql`):
`feedback(id INTEGER PRIMARY KEY, created_at TEXT NOT NULL DEFAULT (datetime('now')), rating TEXT NOT NULL, text TEXT, trigger TEXT NOT NULL, version TEXT NOT NULL, os TEXT NOT NULL)` with a CHECK on rating, trigger and os.

**Validation in the function** by hand (a few fields, no library): size check before parsing, exact key set, enums, lengths, text trimmed and empty text stored as NULL. Prepared statement with bound values.

**Reading**: Cloudflare dashboard → D1 → `danamus-feedback` → Explore data, or the Console with queries kept in the README (latest 50, only `bad` with text, counts per rating per week). Export as CSV from Explore data if needed.

**Abuse**: Cloudflare Security → WAF → Rate limiting rule (the free plan includes one): path equals `/api/feedback`, 5 requests per 10 seconds per IP, action Block for 10 seconds. The IP is used by Cloudflare for the rule but never stored by us.

**Retention**: 24 months; the README holds a delete query the owner runs once a year. Stated in the privacy notice.

**Lawful basis**: the user's choice to send (consent, art. 6.1.a), withdrawn simply by not answering; since rows have no identifier, they cannot be linked back to a person, which the notice says.

## Risks / Trade-offs

- [Preview deploys share the binding] → bind the D1 database only to Production in the Pages settings; previews answer 503.
- [Comment contains personal data] → notice asks not to; the owner deletes rows on request from the console.

## Migration Plan

1. Owner, guided: create D1 `danamus-feedback`, run `db/feedback.sql` in its Console, add binding `FEEDBACK_DB` (Production) to the Pages project, add the rate limiting rule.
2. Merge; Pages deploys. Check with `curl` (README).
Rollback: remove the binding; the endpoint answers 503 and the app keeps feedbacks in its retry queue.
