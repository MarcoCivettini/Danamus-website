# Site Visual Identity Specification

## Purpose

Defines how the website applies the Danamus brand and the app's design language: logo usage, colours, typography, layout, glass surfaces and motion, so that the site looks like the same product as the app.

## Requirements

### Requirement: The site uses the official Danamus logo files
The site SHALL show the Danamus logo only from the official logo kit of the Danamus repository (symbol, horizontal and wordmark, reversed versions on dark backgrounds), unmodified, with clear space of at least the ball's diameter, and the symbol-only version below 96px of width.

#### Scenario: Logo in the navigation bar
- **WHEN** the navigation bar is shown on the dark background
- **THEN** it shows the reversed horizontal logo from the kit, or the reversed symbol when the space is narrower than 96px

#### Scenario: Favicon
- **WHEN** the site is opened in a browser tab
- **THEN** the tab shows the Danamus favicon from the kit

### Requirement: The site uses the app's colour palette
The site SHALL use the app's dark or light palette according to the system colour scheme, with the matching logo files. Video surfaces and device frames stay dark.

#### Scenario: Light system
- **WHEN** the system uses the light scheme
- **THEN** the page is light and text meets contrast minimums

### Requirement: Text meets contrast and size minimums
Body text SHALL have a contrast ratio of at least 4.5:1 against its background, and no text SHALL be smaller than 12px.

#### Scenario: Secondary text
- **WHEN** secondary text is shown on the page background
- **THEN** its contrast ratio is at least 4.5:1

### Requirement: The site uses Inter
Body text SHALL use Inter, self-hosted; headings SHALL use Barlow Condensed, self-hosted, falling back to system fonts for scripts it does not cover.

#### Scenario: Fonts
- **WHEN** the page loads
- **THEN** no font is requested from another origin

### Requirement: Layout separates content with space, not boxes
Sections and content groups SHALL be separated mainly by whitespace, as in the app's design system. Borders and boxed cards SHALL be limited to device frames, glass surfaces, full-width section bands, and filled cards for the audience groups and the pricing plans. Filled cards SHALL use the app's elevated surface colours, with at most a hairline border.

#### Scenario: Feature list
- **WHEN** a section lists several benefits
- **THEN** they are separated by spacing, not by bordered boxes

#### Scenario: Audience cards
- **WHEN** the audience section is shown
- **THEN** its cards use an elevated surface colour from the app palette and no border thicker than a hairline

### Requirement: The navigation bar is a glass surface
The navigation bar SHALL stay at the top of the viewport and use the app's glass effect (translucent dark background with blur and a 10%-white hairline border).

#### Scenario: Scrolling over media
- **WHEN** the page scrolls under the navigation bar
- **THEN** the bar stays fixed and the content behind it shows blurred

### Requirement: Motion is subtle and tied to scrolling
Motion SHALL be limited to micro-interactions on controls, the editor demo, the walkthrough video, a sideways row of feature tags, and light movement of media while scrolling. Text and content SHALL NOT fade or blur in. Scrolling SHALL be native.

#### Scenario: Scrolling
- **WHEN** a visitor scrolls the page
- **THEN** all text is already fully visible as it enters the view

### Requirement: Reduced motion and no-JavaScript show static content
When the visitor's system requests reduced motion, or JavaScript is unavailable, the site SHALL show all content in its final state without scroll-driven, entry or pointer-following animations, and page scrolling SHALL be the browser's native scrolling. If the motion script fails to run, all content SHALL become visible within 3 seconds.

#### Scenario: Reduced motion
- **WHEN** the page is opened with `prefers-reduced-motion: reduce`
- **THEN** all sections and media are visible in their final state, nothing moves on scroll and scrolling is not smoothed

#### Scenario: JavaScript disabled
- **WHEN** the page is opened with JavaScript disabled
- **THEN** all text and media are visible and readable

#### Scenario: Motion script fails
- **WHEN** the motion script does not load or throws before initialising
- **THEN** all content is visible in its final state within 3 seconds

### Requirement: Sections vary in layout and rhythm
Consecutive sections of the landing page SHALL NOT all share the same layout. The page SHALL include at least two full-width bands on an elevated surface colour, SHALL alternate centered and left-aligned section headers, and SHALL keep the largest headline size for the hero and the problem section only, with other section headlines one step smaller.

#### Scenario: Bands
- **WHEN** a visitor scrolls the whole landing page
- **THEN** at least two sections span the full viewport width on a surface colour different from the page background

#### Scenario: Alignment
- **WHEN** the section headers are compared from top to bottom
- **THEN** no more than two consecutive sections use the same alignment

#### Scenario: Headline sizes
- **WHEN** the section headlines are compared
- **THEN** only the hero and the problem section use the largest size; the other sections use a smaller one
