# Landing Page Specification

## Purpose

Defines the content and structure of the Danamus landing page: which sections it shows, in which order, what each one says, how the platforms and calls to action are presented, and the page's language and metadata.

## Requirements

### Requirement: The page presents the product in a fixed sequence of sections
The landing page SHALL show, in this order: navigation bar, hero, problem section, "come funziona" walkthrough, audience section, on-device privacy section, phone-and-computer section, comparison section, pricing teaser, FAQ section, final call to action, footer.

#### Scenario: Visitor scrolls the whole page
- **WHEN** a visitor opens the site root and scrolls to the bottom
- **THEN** the sections appear in the order navigation, hero, problem, come funziona, audience, privacy, phone and computer, comparison, pricing teaser, FAQ, final call to action, footer

### Requirement: The page is written in Italian
All visible text, the page title and the meta description SHALL be in the page's language (defined in the `site-localization` capability), and the document SHALL declare that language. The Italian version, at the current URLs, SHALL declare `lang="it"`. Texts quoted in this specification are the Italian version.

#### Scenario: Language declared
- **WHEN** the page is loaded
- **THEN** the `html` element has `lang="it"` and the title and description are in Italian

#### Scenario: Language declared in another language
- **WHEN** the English page `/en/` is loaded
- **THEN** the `html` element has `lang="en-US"` and the title and description are in English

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

### Requirement: The walkthrough follows the app's real flow
The "come funziona" section SHALL present five steps in the order of the app: choose the video, mark the playing area, automatic AI analysis, manual refinement in the editor, export. Each step SHALL have a short title, one or two sentences and a small illustration drawn by the site (not a capture of the app). The section SHALL NOT contain device frames. The section SHALL say that Danamus does most of the work automatically and that the editor is built for table tennis, so the result can be refined by hand.

#### Scenario: Walkthrough steps
- **WHEN** a visitor reads the "come funziona" section
- **THEN** it shows the five steps in the order video, area di gioco, analisi, rifinitura, export, each with its own title, text and illustration

#### Scenario: Automatic work and manual refinement
- **WHEN** a visitor reads the analysis and editor steps
- **THEN** they say that the analysis finds the rallies on its own and that the editor lets the visitor adjust each rally by hand

#### Scenario: No app captures in the walkthrough
- **WHEN** a visitor looks at the "come funziona" section on any viewport
- **THEN** no device frame, screenshot or recording of the app is shown in it

#### Scenario: Compact on desktop
- **WHEN** the section is viewed in a 1440x900 viewport
- **THEN** all five steps fit within about one and a half viewport heights, with no sticky stage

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

### Requirement: The platforms section shows Windows, macOS and iOS
The phone-and-computer section SHALL state that Danamus works on both a phone and a computer, and name the supported systems (Windows, macOS, iOS). It SHALL show one composition in which a desktop window plays a recording of the editor and a phone shows the editor, overlapping as a single group, and SHALL NOT need a separate capture for every system.

#### Scenario: Three platforms shown
- **WHEN** a visitor reads the phone-and-computer section
- **THEN** it says the app works on phone and computer, names Windows, macOS and iOS, and shows at least one real capture

#### Scenario: Single composition
- **WHEN** the section is viewed in a 1440x900 viewport
- **THEN** the desktop window and the phone appear as one overlapping group, not as two separate items with their own labels

#### Scenario: Composition on a phone
- **WHEN** the section is viewed in a 390x844 viewport
- **THEN** both devices stay visible and legible without horizontal scrolling

### Requirement: Calls to action read their targets from one configuration
The hero and final calls to action SHALL take their link targets and labels from a single site configuration. For macOS and Windows they SHALL use the beta download button (recommended system plus the list of versions). A platform without a configured link SHALL show a non-clickable "In arrivo" state instead of a broken link.

#### Scenario: No download link configured
- **WHEN** the configuration has no link for iOS
- **THEN** the iOS call to action reads "In arrivo" and is not a link

#### Scenario: Link configured
- **WHEN** the configuration sets a download link for macOS
- **THEN** the macOS entry of the download button links to that URL

### Requirement: The page has sharing and search metadata
Every page SHALL provide its own title, meta description and canonical URL, Open Graph and Twitter card tags with a preview image, and the Danamus favicon set and web manifest. The title and description SHALL NOT mention subscriptions.

#### Scenario: Link shared in a chat
- **WHEN** the site URL is pasted in a messaging app that reads Open Graph
- **THEN** the preview shows the Danamus title, description and preview image

#### Scenario: Sub-page metadata
- **WHEN** the pricing or privacy page is loaded
- **THEN** its title, description and canonical URL describe that page, not the landing page

### Requirement: The problem section states the dead time with numbers
The problem section SHALL state that in a typical match about 20 minutes of video hold about 5 minutes of actual play, and that cutting a video by hand takes about an hour. It MAY add that a rally lasts 3–4 seconds on average. Numbers from the author's experience SHALL be worded as typical or approximate, not as measured results.

#### Scenario: Numbers shown
- **WHEN** a visitor reads the problem section
- **THEN** it shows about 20 minutes of video, about 5 minutes of play and about one hour of manual editing, worded as approximate

### Requirement: The problem section explains why replays matter
The problem section SHALL say that rewatching one's own matches helps a player improve, and that what is worth rewatching is the play, not the pauses between rallies.

#### Scenario: Reason to rewatch
- **WHEN** a visitor reads the problem section
- **THEN** it links improving to watching replays and says the pauses are what makes full replays not worth watching

### Requirement: The audience section names who Danamus is for
The audience section SHALL name three groups: creators who promote table tennis, players who record themselves to improve, and people who want to rewatch the play or share it with friends. It SHALL describe the basic use: a phone on a tripod, record, then watch or share only the play. Each group SHALL be shown as a card with its own illustration drawn by the site.

#### Scenario: Three audiences
- **WHEN** a visitor reads the audience section
- **THEN** it names creators, players who want to improve, and people who want to rewatch or share, and mentions recording with a phone on a tripod

#### Scenario: Audience cards
- **WHEN** a visitor looks at the audience section
- **THEN** each of the three groups is a separate card with its own illustration, title and text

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

### Requirement: The problem section shows the dead time as a timeline
The problem section SHALL show a timeline drawn by the site from the rallies of a real analysed match, with a caption naming the match, as rallies separated by pauses, and SHALL show it reduced to the rallies only. With motion allowed, when the timeline comes into view it SHALL play once a short sequence: a playhead runs along the bar, the pauses fade and close up, the original length stays visible as an outline labelled with the removed time, and a counter goes from the video length to the play length. A control SHALL replay the sequence. The page SHALL NOT be locked or pinned. The timeline SHALL have a text alternative stating the numbers.

#### Scenario: Timeline compresses on scroll
- **WHEN** a visitor with motion allowed scrolls the timeline into view
- **THEN** within about four seconds the pauses disappear, the rallies close up into a bar about a quarter as long, the outline of the full length stays visible with the removed time, and the counter shows the play length

#### Scenario: Replay
- **WHEN** the sequence has finished and the visitor activates "Rivedi"
- **THEN** the timeline returns to the full video and the sequence plays again

#### Scenario: Timeline without motion
- **WHEN** the page is opened with reduced motion or without JavaScript
- **THEN** the timeline shows both the full video and the rallies only at once, labelled with their durations, with nothing moving

#### Scenario: Timeline for screen readers
- **WHEN** a screen reader reaches the timeline
- **THEN** it reads a single text giving the match, the video length and the play length

#### Scenario: Real data
- **WHEN** the timeline is compared with the curated project's saved edits
- **THEN** it has the same number of rallies, in the same order and proportions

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
