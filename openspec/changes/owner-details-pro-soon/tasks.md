# Tasks

## 1. Legal details

- [ ] 1.1 Make `address` optional like `vat` in `scripts/check-legal.mjs`, and in `privacy.astro` and `termini.astro` show `{controller}` followed by the address and VAT only when set. Verify: with `address: ""` and `vat: ""`, `pnpm check:legal` reports no missing field for them, and the built `/privacy/` and `/termini/` show "Marco Civettini." with no stray comma.
- [ ] 1.2 Set `controller: "Marco Civettini"`, `address: ""`, `vat: ""`, `updated: "29 novembre 2026"`, `draft: false` in `src/site.config.ts`. Verify: `pnpm check:legal` prints "legal details filled in, not a draft" and the built pages have no "Bozza" notice.

## 2. Pro without a price

- [ ] 2.1 Make `Plan.price` nullable; in `prezzi.astro` show `site.comingSoonLabel` in place of the amount and period when `price` is `null`; set Pro to `price: null, period: null`; remove "da 5 € al mese" from the page description. Verify: the built `/prezzi/` shows "0 €" for Free, "In arrivo" for Pro, and no "5 €" anywhere in `dist/`.
