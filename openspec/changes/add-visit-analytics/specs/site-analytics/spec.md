# Spec Delta

## Purpose

Counts visits and page views on the public site, per day and per page, with a cookieless analytics service, so the owner can see how the site is used without asking visitors for consent.

## ADDED Requirements

### Requirement: The production site collects aggregate visit statistics
Pages served at danamus.com SHALL load the Cloudflare Web Analytics beacon, which reports visits and page views per page without cookies, browser storage or a persistent visitor identifier.

#### Scenario: Visit on production
- **WHEN** a visitor opens a page on danamus.com
- **THEN** the beacon loads, no cookie or browser storage entry is created, and the visit appears in the Cloudflare Web Analytics dashboard

### Requirement: Previews and local builds send no statistics
Builds that are not the production deployment of `main` (local builds, `pnpm dev`, Cloudflare preview deployments, the private preview) SHALL NOT include the beacon.

#### Scenario: Preview deployment
- **WHEN** a visitor opens a Cloudflare Pages preview of a branch
- **THEN** the page makes no request to Cloudflare Web Analytics
