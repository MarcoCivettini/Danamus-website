# Tasks

## 1. Downloads

- [ ] 1.1 Remove the Mac Intel entry from `site.platforms`; close backlog item 043 in the app repository as discarded. Verify: the built home page has no "Mac Intel".
- [ ] 1.2 Add the download dialog (`DownloadDialog.astro`, opened by the Cta script on click, per OS), and remove the inline first-launch note. Verify (preview): clicking "Scarica per Mac" starts the download and opens the Mac steps; Escape closes it with focus back on the link; with `signed: true` no dialog opens.

## 2. Hero and walkthrough

- [ ] 2.1 Remove the eyebrow above the headline. Verify: the hero starts with the headline; the caption still says "Beta gratuita per Mac e Windows. iPhone in arrivo."
- [ ] 2.2 Rewrite the analysis note and add the info popover with `site.analysisTimes`. Verify: the popover opens with click and keyboard, closes with Escape, and lists the three devices.

## 3. New sections

- [ ] 3.1 Add `Comparison.astro` (table) after the platforms section. Verify: the table has a caption, five rows and two columns, and fits a 390px viewport without horizontal scroll.
- [ ] 3.2 Add `Faq.astro` after the pricing teaser, with the questions on price, analysis time, first launch, iPhone and Android; link it from the footer. Verify: every answer opens without JavaScript.

## 4. Pricing

- [ ] 4.1 Add "Analisi illimitate" as the first Free feature and mention unlimited analyses in the pricing teaser. Verify: `/prezzi/` and the home page show it.

## 5. Check

- [ ] 5.1 `pnpm build` and the legal check pass; screenshots at 1280 and 390 px reviewed.
