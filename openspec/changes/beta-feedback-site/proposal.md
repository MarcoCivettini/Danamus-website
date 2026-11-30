# Proposal

## Why

The desktop beta 0.1.0 is live. Marco tried it (Windows works; on macOS the unsigned-app warning appears) and asked for changes to the site: drop the Intel Mac (there will not be one), explain that analysis runs on the device so its speed depends on the hardware (with indicative times), show how Danamus compares with online analysis services, state "Analisi illimitate" in the pricing, remove the "Per il ping pong · Beta" eyebrow above the headline, add FAQs, and show the first-launch instructions in a dialog when the download starts, saying the warning comes from the beta.

## What Changes

- **No Intel Mac.** The "Mac Intel · In arrivo" entry is removed; Macs get only the Apple silicon download. Backlog item 043 (app repository) is closed as discarded.
- **Hero.** The eyebrow "Per il ping pong · Beta" above the headline is removed. The caption "Beta gratuita per Mac e Windows. iPhone in arrivo." stays, so the hero still says it is a beta.
- **Analysis on the device, with indicative times.** The analysis-step note becomes "L'analisi avviene sul tuo dispositivo: la velocità dipende dalla sua potenza." with an info button that opens a popover of indicative times: iPhone 13 about half the video length; Mac mini M4 about a third; Windows PC with NVIDIA GTX 1660 Super less than half. The popover says the times are indicative.
- **Comparison table.** A new section compares Danamus with online analysis services: analyses (unlimited and free vs paid per minute), upload time (none vs uploading the whole video), where the analysis runs (on the device vs on their servers), waiting (starts at once vs queue and upload), and editor (built in, made for table tennis vs generic or none). Competitors are not named.
- **Pricing.** The Free plan lists "Analisi illimitate" first; the pricing teaser on the home page says analyses are unlimited.
- **FAQ.** A new section with questions on price, analysis time, the first launch (Mac and Windows warnings), and iPhone and Android availability. Built as disclosure items that work without JavaScript.
- **Download dialog.** Clicking a download link starts the download and opens a dialog with the first-launch steps for that system, explaining that the warning appears because the beta is not yet signed. The inline note under the buttons is removed; without JavaScript the FAQ covers it.

## Capabilities

### Modified Capabilities
- `beta-downloads`: no Intel entry; first-launch help moves into a dialog shown at download time.
- `landing-page`: section order with comparison and FAQ; hero without the eyebrow; analysis note with indicative times; pricing teaser mentions unlimited analyses; beta label in nav, hero caption and download section.
- `pricing-page`: the Free plan lists unlimited analyses.

### New Capabilities
- `landing-faq`: the FAQ section and its questions.
- `landing-comparison`: the comparison table with online analysis services.

## Impact

- `src/site.config.ts`, `Cta.astro`, `Hero.astro`, `HowItWorks.astro`, `PricingTeaser.astro`, new `Comparison.astro`, `Faq.astro`, `DownloadDialog.astro`, `index.astro`, `src/pages/prezzi.astro` (via config).
- No new dependencies; the popover and dialog use the native `popover` attribute and `<dialog>`.
- App repository: close backlog item 043.
