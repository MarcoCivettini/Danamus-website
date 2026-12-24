# Landing Page Specification

## Purpose

Defines the content and structure of the Danamus landing page: which sections it shows, in which order, what each one says, how the platforms and calls to action are presented, and the page's language and metadata.

## Requirements

### Requirement: The page presents the product in a fixed sequence of sections
The landing page SHALL show, in this order: navigation bar, hero, "come funziona", what you can do, free and on-device, comparison, FAQ, final call to action, footer. The page SHALL have one `h1`, one `h2` per section and `h3` for items inside a section.

#### Scenario: Visitor scrolls the whole page
- **WHEN** a visitor opens the site root and scrolls to the bottom
- **THEN** the sections appear in that order and heading levels are not skipped

### Requirement: The page is written in Italian
All visible text, the page title and the meta description SHALL be in the page's language (defined in the `site-localization` capability), and the document SHALL declare that language. The Italian version, at the current URLs, SHALL declare `lang="it"`. Texts quoted in this specification are the Italian version.

#### Scenario: Language declared
- **WHEN** the page is loaded
- **THEN** the `html` element has `lang="it"` and the title and description are in Italian

#### Scenario: Language declared in another language
- **WHEN** the English page `/en/` is loaded
- **THEN** the `html` element has `lang="en-US"` and the title and description are in English

### Requirement: The hero states what Danamus does
The hero SHALL show a short headline, one line saying the match is cut automatically, for free and on the visitor's device, the download button and the interactive editor demo in a phone frame (`hero-editor-demo`).

#### Scenario: First screen on desktop
- **WHEN** the page is opened at 1440x900
- **THEN** the headline, the download button and the editor demo are visible without scrolling

#### Scenario: First screen on a phone
- **WHEN** the page is opened at 390x844
- **THEN** the headline and the download button are visible without scrolling

### Requirement: The walkthrough follows the app's real flow
The "come funziona" section SHALL show a short muted video of the real app going from choosing the video to the rallies found, beside three steps; the step on screen is highlighted and pressing a step jumps to it.

#### Scenario: Walkthrough steps
- **WHEN** a visitor watches the section
- **THEN** the highlighted step follows the video

### Requirement: The privacy section states that videos never leave the device
The privacy section SHALL state that the analysis runs entirely on the user's device and that the video leaves the device only when the user chooses to share or export it elsewhere. It SHALL NOT claim certifications or guarantees beyond that, and SHALL NOT show the app's analysis log. It SHALL illustrate the claim with a diagram drawn by the site, in which the video, the analysis and the cut video stay inside the device and nothing goes to a server, instead of a capture of the app.

#### Scenario: Privacy claim
- **WHEN** a visitor reads the privacy section
- **THEN** it says that the AI runs on the device and that the video is not sent anywhere unless the user shares it

#### Scenario: No analysis log
- **WHEN** a visitor looks at the privacy section
- **THEN** no capture of the analysis log is shown

#### Scenario: Privacy diagram
- **WHEN** a visitor looks at the privacy section
- **THEN** a diagram shows video, analysis and cut video inside a boundary labelled as the visitor's device, no app capture is shown, and the diagram has a text alternative stating the same claim

### Requirement: Calls to action read their targets from one configuration
Every download button SHALL take its targets from the site configuration and behave as defined in `beta-downloads`. A platform without a download SHALL be shown only on the `/download/` page and in the FAQ, as "In arrivo".

#### Scenario: iPhone
- **WHEN** the configuration has no iOS link
- **THEN** the `/download/` page shows iPhone as "In arrivo" without a link

### Requirement: The page has sharing and search metadata
Every page SHALL provide its own title, meta description and canonical URL, Open Graph and Twitter card tags with a preview image, and the Danamus favicon set and web manifest. The title and description SHALL NOT mention subscriptions.

#### Scenario: Link shared in a chat
- **WHEN** the site URL is pasted in a messaging app that reads Open Graph
- **THEN** the preview shows the Danamus title, description and preview image

#### Scenario: Sub-page metadata
- **WHEN** the pricing or privacy page is loaded
- **THEN** its title, description and canonical URL describe that page, not the landing page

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

### Requirement: Navigation and footer link the site's pages
The navigation bar SHALL link to the landing page's sections and to the pricing page, and the footer SHALL link to the pricing page, the privacy notice and the terms of service, and show the language switcher (defined in the `site-localization` capability). Links to landing-page sections SHALL work from every page, and every link SHALL stay in the current page's language.

#### Scenario: Section link from a sub-page
- **WHEN** a visitor on the pricing page activates "Come funziona" in the navigation
- **THEN** the landing page opens at the "come funziona" section

#### Scenario: Footer legal links
- **WHEN** a visitor looks at the footer on any page
- **THEN** it shows links to Prezzi, Privacy and Termini, and the language switcher

#### Scenario: Links keep the language
- **WHEN** a visitor on `/es/` activates the pricing link
- **THEN** `/es/prezzi/` opens

### Requirement: The landing page shows few app captures
The landing page SHALL show at most three device frames: one in the hero and at most two in the phone-and-computer section. Other sections SHALL illustrate their content with typography or graphics drawn by the site.

#### Scenario: Counting device frames
- **WHEN** the landing page markup is inspected at any viewport
- **THEN** it contains at most three device frames, located in the hero and the phone-and-computer section

### Requirement: The page says the app is a beta
The navigation and the download section SHALL show a "Beta" label, and the hero caption SHALL read "Beta gratuita per Mac e Windows. iPhone in arrivo."

#### Scenario: Hero
- **WHEN** a visitor opens the home page
- **THEN** the hero caption reads "Beta gratuita per Mac e Windows. iPhone in arrivo."

### Requirement: The page shows what you can do with the match
A section SHALL present saving the best rallies as favorites, exporting a vertical video for social networks and refining rallies in the editor, saying that favorites and vertical export are free during the beta. It SHALL NOT claim the app shares directly to social networks.

#### Scenario: Features
- **WHEN** a visitor reads the section
- **THEN** favorites, vertical export and editor are each named with one short line
