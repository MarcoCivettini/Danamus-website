## MODIFIED Requirements

### Requirement: The page presents the product in a fixed sequence of sections
The landing page SHALL show, in this order: navigation bar, hero, "come funziona", what you can do, free and on-device, comparison, FAQ, final call to action, footer. The page SHALL have one `h1`, one `h2` per section and `h3` for items inside a section.

#### Scenario: Visitor scrolls the whole page
- **WHEN** a visitor opens the site root and scrolls to the bottom
- **THEN** the sections appear in that order and heading levels are not skipped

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

### Requirement: Calls to action read their targets from one configuration
Every download button SHALL take its targets from the site configuration and behave as defined in `beta-downloads`. A platform without a download SHALL be shown only on the `/download/` page and in the FAQ, as "In arrivo".

#### Scenario: iPhone
- **WHEN** the configuration has no iOS link
- **THEN** the `/download/` page shows iPhone as "In arrivo" without a link

## ADDED Requirements

### Requirement: The page shows what you can do with the match
A section SHALL present saving the best rallies as favorites, exporting a vertical video for social networks and refining rallies in the editor, saying that favorites and vertical export are free during the beta. It SHALL NOT claim the app shares directly to social networks.

#### Scenario: Features
- **WHEN** a visitor reads the section
- **THEN** favorites, vertical export and editor are each named with one short line

## REMOVED Requirements

### Requirement: The platforms section shows Windows, macOS and iOS
**Reason**: merged into the download page and final call to action.
**Migration**: none.

### Requirement: The problem section states the dead time with numbers
**Reason**: the numbers move to the hero.
**Migration**: none.

### Requirement: The problem section explains why replays matter
**Reason**: section removed to keep texts short.
**Migration**: none.

### Requirement: The problem section shows the dead time as a timeline
**Reason**: replaced by the hero timeline.
**Migration**: none.

### Requirement: The audience section names who Danamus is for
**Reason**: replaced by the features section.
**Migration**: none.
