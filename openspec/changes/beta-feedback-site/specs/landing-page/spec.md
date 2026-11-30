## MODIFIED Requirements

### Requirement: The page presents the product in a fixed sequence of sections
The landing page SHALL show, in this order: navigation bar, hero, problem section, "come funziona" walkthrough, audience section, on-device privacy section, phone-and-computer section, comparison section, pricing teaser, FAQ section, final call to action, footer.

#### Scenario: Visitor scrolls the whole page
- **WHEN** a visitor opens the site root and scrolls to the bottom
- **THEN** the sections appear in the order navigation, hero, problem, come funziona, audience, privacy, phone and computer, comparison, pricing teaser, FAQ, final call to action, footer

### Requirement: The hero states what Danamus does
The hero SHALL show a headline saying that Danamus lets the visitor rewatch only the play of a table-tennis match, a subhead naming the use case (a phone on a tripod records the match and Danamus removes the pauses automatically), the primary call to action, a caption on the platforms and the beta, and the interactive editor demo inside a phone frame (see capability `hero-editor-demo`). The hero SHALL NOT show an eyebrow line above the headline.

#### Scenario: First screen on desktop
- **WHEN** the page is opened in a 1440x900 viewport
- **THEN** the headline, the subhead, the primary call to action and the top of the editor demo are visible without scrolling

#### Scenario: First screen on a phone
- **WHEN** the page is opened in a 390x844 viewport
- **THEN** the headline and the primary call to action are visible without scrolling

#### Scenario: No eyebrow
- **WHEN** a visitor opens the home page
- **THEN** the headline is the first text of the hero

### Requirement: The page warns that analysis time depends on the device
The page SHALL state, near the analysis step, that the analysis runs on the visitor's device and that its speed depends on the device's power. An info control next to that note SHALL open a popover with indicative analysis times relative to the video length: iPhone 13 about half, Mac mini M4 about a third, a Windows PC with an NVIDIA GTX 1660 Super less than half. The popover SHALL say the times are indicative. The page SHALL NOT promise a fixed analysis duration elsewhere.

#### Scenario: Analysis time note
- **WHEN** a visitor reads the analysis step
- **THEN** a short note says the analysis runs on the device and its speed depends on the device

#### Scenario: Indicative times
- **WHEN** the visitor activates the info control next to the note, with a click or the keyboard
- **THEN** a popover lists the three devices with their indicative times, and Escape closes it

### Requirement: Price is stated only as free
The landing page SHALL state the price only as "Gratis" and SHALL NOT mention subscriptions, renewals or the absence of paid plans. The pricing teaser SHALL say that analyses are unlimited and that analysis, editor and export of the full video are free, and SHALL link to the pricing page.

#### Scenario: Pricing teaser
- **WHEN** a visitor reads the pricing teaser
- **THEN** it says Danamus is free with unlimited analyses, lists analysis, editor and full-video export, and links to the pricing page

#### Scenario: No subscription wording
- **WHEN** the landing page text is searched for "abbonament"
- **THEN** no match is found

### Requirement: The page says the app is a beta
The navigation and the download section SHALL show a "Beta" label, and the hero caption SHALL read "Beta gratuita per Mac e Windows. iPhone in arrivo."

#### Scenario: Hero
- **WHEN** a visitor opens the home page
- **THEN** the hero caption reads "Beta gratuita per Mac e Windows. iPhone in arrivo."
