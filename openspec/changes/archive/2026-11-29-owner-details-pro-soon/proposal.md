# Proposal

## Why

The site moves to `danamus.com` (change `custom-domain`) and the user wants it public without the "Bozza" notice. The owner is a private person with no VAT number and no Pro plan for sale at launch: the legal pages should name him and give the `privacy@danamus.com` contact without a postal address, and the pricing page should not show a Pro price that is not decided (the site says 5 €, the business plan says 6,99 € / 49,99 €).

## What Changes

- Legal pages: controller "Marco Civettini", contact `privacy@danamus.com`, no address and no VAT number, last update 29 novembre 2026, draft flag cleared (no "Bozza" notice).
- The postal address becomes optional in the site configuration, like the VAT number: when empty, the pages show name and email only, and the legal check accepts it.
- Pricing page: a plan without a price shows no amount, only its "In arrivo" label. The Pro plan has no price; its features stay listed. The meta description no longer mentions 5 €.

## Capabilities

### New Capabilities
- none

### Modified Capabilities
- `pricing-page`: Pro is shown with no price and the "In arrivo" label; a price is optional per plan.
- `legal-pages`: the controller address is optional; the pages show it only when set.

## Impact

- `src/site.config.ts` (legal details, Pro `price: null`, `Plan.price` nullable), `src/pages/prezzi.astro`, `src/pages/privacy.astro`, `src/pages/termini.astro`, `scripts/check-legal.mjs`.
- No new dependencies.
