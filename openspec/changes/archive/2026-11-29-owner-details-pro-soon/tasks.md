# Tasks

## 1. Legal details

- [x] 1.1 Make `address` optional like `vat` in `scripts/check-legal.mjs`, and in `privacy.astro` and `termini.astro` show `{controller}` followed by the address and VAT only when set. Verify: with `address: ""` and `vat: ""`, `pnpm check:legal` reports no missing field for them, and the built `/privacy/` and `/termini/` show "Marco Civettini." with no stray comma.
- [x] 1.2 Set `controller: "Marco Civettini"`, `address: ""`, `vat: ""`, `updated: "29 novembre 2026"`, `draft: false` in `src/site.config.ts`. Verify: `pnpm check:legal` prints "legal details filled in, not a draft" and the built pages have no "Bozza" notice.

## 2. Pro without a price

- [x] 2.1 Make `Plan.price` nullable; in `prezzi.astro` omit the amount and period when `price` is `null` (the plan's "In arrivo" label already shows); set Pro to `price: null, period: null`; remove "da 5 € al mese" from the page description. Verify: the built `/prezzi/` shows "0 €" for Free, Pro with its "In arrivo" label and no amount, and no "5 €" anywhere in `dist/`.
