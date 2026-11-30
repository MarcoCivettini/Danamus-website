# Design

## Context

Landing page sections are Astro components in `src/components/sections/`, ordered in `src/pages/index.astro`. `Cta.astro` renders the download split button (inline script, no dependencies) and, in the final section, the first-launch note (`site.downloads.signed`). The site loads no third-party resources.

## Decisions

### Indicative times in a native popover
An info button (`popovertarget`) next to the analysis note opens a `popover` element with the three examples and the sentence "Tempi indicativi: dipendono anche dalla durata e dalla risoluzione del video." Native popover: light dismiss, Escape, top layer, no script. Browsers without popover support (old Safari) show the button only; the note itself already says speed depends on the device. Values live in `site.analysisTimes` so they can be updated without touching the markup.

### Comparison as a semantic table
A `<table>` with a caption, row headers for each criterion and two columns ("Danamus", "Servizi di analisi online"). On phones the table keeps two narrow columns (short cell texts) instead of scrolling. Danamus cells use the accent check icon; the other column uses muted text. Wording describes what each option does, without naming competitors and without negation claims about costs (pricing-page rule).

### FAQ with `<details>`
Each question is a `<details>`/`<summary>`: accessible, works without JavaScript, animatable with `::details-content` where supported. Answers reuse config values (price "Gratis", platforms) where they exist.

### Download dialog
`Cta.astro` adds `data-dl-os` ("macos" or "windows") to each download link. A click handler (same inline script) lets the navigation start the download (no `preventDefault`) and opens a native `<dialog>` (`showModal`) with the steps for that system, while `site.downloads.signed` is false. The dialog has a title ("Il download è partito"), a sentence saying that the warning appears because the beta is not yet signed by Apple/Microsoft, the steps, and a "Ho capito" button; Escape and the button close it and focus returns to the link. Without JavaScript nothing opens and the FAQ "L'app non si apre" covers it.

### Section order
hero, problem, come funziona, audience, privacy, platforms, comparison, pricing teaser, FAQ, final call to action. The nav gains no new links (it stays short); the footer links FAQ (`#faq`).

## Risks / Trade-offs

- [Indicative times read as a promise] → labelled "indicativi" and tied to the device; the walkthrough note keeps "dipende dal dispositivo".
- [Comparison claims about other services] → generic category, describes the common model (upload, server processing, per-minute pricing) without naming anyone.
