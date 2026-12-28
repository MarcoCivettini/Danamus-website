# legal-pages Specification

## Purpose
Defines the site's privacy notice and terms of service, what they must state about the website and the Danamus app, and the data-protection baseline the website must keep (no cookies, trackers or third-party requests) so that it stays compliant with the GDPR without a consent banner.

## Requirements

### Requirement: The site has a privacy notice
The site SHALL have a privacy notice at `/privacy`, in Italian, covering both the website and the Danamus app, written in plain language as required by GDPR articles 12 and 13.

#### Scenario: Privacy notice reachable
- **WHEN** a visitor activates "Privacy" in the footer of any page
- **THEN** the privacy notice opens

### Requirement: The privacy notice states the GDPR article 13 information
The privacy notice SHALL state: the controller's identity and contact; for each processing, the data, the purpose, the lawful basis and the retention period; the recipients and processors, with any transfer outside the EEA and its safeguard; the data subject's rights; the right to lodge a complaint with the Garante per la protezione dei dati personali; and the date of the last update.

#### Scenario: Required sections present
- **WHEN** a reviewer reads the privacy notice
- **THEN** it has sections for controller, data and purposes, lawful basis, retention, recipients and transfers, rights, complaint, and last update date

### Requirement: The privacy notice describes the website's processing
For the website, the privacy notice SHALL say that the site sets no cookies and uses no analytics or tracking, and that the hosting provider (Cloudflare Pages, by Cloudflare, Inc.) processes visitors' IP addresses and request data in its server logs to deliver and secure the site, with the provider named as recipient and the transfer to the United States and its safeguard stated.

#### Scenario: Website section
- **WHEN** a reviewer reads the website part of the privacy notice
- **THEN** it says there are no cookies and no analytics, names Cloudflare as hosting provider, and explains the server logs and the transfer to the United States

### Requirement: The privacy notice describes the app's processing
For the app, the privacy notice SHALL say that videos and analysis results are processed and stored only on the user's device and are not sent to the controller, and that the app sends no usage data or telemetry. It SHALL say that the notice will be updated before features that send data (accounts, payments, YouTube upload, automatic updates) are released.

#### Scenario: App section
- **WHEN** a reviewer reads the app part of the privacy notice
- **THEN** it says videos stay on the device, no telemetry is collected, and the notice will change before data-sending features ship

### Requirement: The site has terms of service
The site SHALL have terms of service at `/termini`, in Italian, covering: who provides the service, the licence to use the app, acceptable use, the user's responsibility for the videos they record and share (including consent of the people filmed), that paid plans will have their own conditions when available, limitation of liability within the limits of the law, changes to the terms, governing law, and the last update date.

#### Scenario: Terms reachable and complete
- **WHEN** a visitor activates "Termini" in the footer and reads the page
- **THEN** it covers provider, licence, acceptable use, user content and consent, paid plans, liability, changes, governing law and last update date

### Requirement: Legal pages show unfilled controller details as placeholders
The controller's name, contact email, optional postal address, optional VAT number and the last update date SHALL come from one site configuration. Until they are filled in, they SHALL appear on the page as visible placeholders in square brackets, and the pages SHALL show a notice that the text is a draft. An optional field left empty SHALL be omitted from the pages.

#### Scenario: Details not yet provided
- **WHEN** the configuration still holds placeholder values
- **THEN** the legal pages show the bracketed placeholders and a draft notice

#### Scenario: Details provided
- **WHEN** the controller details are set in the configuration and the draft flag is cleared
- **THEN** the legal pages show the real details and no draft notice, without changes to the page code

#### Scenario: No postal address
- **WHEN** the address and the VAT number are empty and the other details are set
- **THEN** the legal pages show the controller's name and email with no empty separators, and the public deployment does not report them as missing

### Requirement: The public deployment refuses draft legal pages
The public deployment SHALL fail while the legal pages still contain placeholders or the draft flag is set, naming what is missing. Private previews SHALL still build.

#### Scenario: Deploy with placeholders
- **WHEN** the public deployment runs and the controller email is still a placeholder
- **THEN** the deployment fails and names the missing field

#### Scenario: Preview with placeholders
- **WHEN** a private preview is built with placeholders
- **THEN** the build succeeds and the pages show the draft notice

### Requirement: The website sets no cookies and loads no third-party resources
The website SHALL NOT set cookies, SHALL NOT store personal data in browser storage, SHALL NOT load analytics, tracking pixels or embeds, and SHALL NOT request resources from third-party origins. It SHALL therefore show no consent banner. The only value the site MAY keep in browser storage is the visitor's language choice, saved only when the visitor picks a language in the footer.

#### Scenario: First visit
- **WHEN** a visitor loads any page with an empty browser profile
- **THEN** no cookie is set, every request goes to the site's own origin, and no consent banner is shown

#### Scenario: Adding a third-party service
- **WHEN** a third-party script, embed or analytics tool is proposed for the site
- **THEN** it requires a change that updates the privacy notice and, if it needs consent, adds a consent mechanism before it loads

#### Scenario: Language chosen
- **WHEN** a visitor picks a language in the footer
- **THEN** only the language code is stored in the browser, no cookie is set and nothing is sent to a server

### Requirement: The privacy notice describes the update check
The app section of the privacy notice SHALL say that the desktop app checks for new versions and downloads them from `downloads.danamus.com`, served by Cloudflare, that each check sends the device's IP address, the app version and the operating system, why (to offer updates), the legal basis, and that no video or project data is sent.

#### Scenario: Update check described
- **WHEN** a reviewer reads the app part of the privacy notice
- **THEN** it names the update check, Cloudflare as provider, the data sent, the purpose and the legal basis

### Requirement: The privacy notice describes the app feedback
The privacy notice SHALL say that the app sometimes asks how a session went, that answering is optional, what a feedback contains (rating, optional comment, trigger, app version, operating system) and does not contain (videos, projects, identifiers, IP address), that it is stored on Cloudflare D1 as processor, the lawful basis, the retention, and that comments should not include personal data.

#### Scenario: Feedback paragraph
- **WHEN** a reviewer reads the app part of the privacy notice
- **THEN** it explains the feedback request, what is and is not sent, names Cloudflare, and states lawful basis and retention

### Requirement: The privacy notice describes the language choice
The privacy notice SHALL state that the site saves the language chosen in the footer in the browser's local storage, that it contains only the language code, is not sent to anyone, and can be removed by clearing the site data.

#### Scenario: Reading the notice
- **WHEN** a visitor reads the privacy notice
- **THEN** it explains the stored language choice

### Requirement: Translated legal pages refer to the Italian text
The privacy notice and the terms in languages other than Italian SHALL state at the top that they are translations and that the Italian version prevails, with a link to it.

#### Scenario: English terms
- **WHEN** a visitor opens `/en/termini/`
- **THEN** the page states that it is a translation and links to the Italian terms, which prevail

### Requirement: The notice lists what usage statistics contain
The privacy notice SHALL say, in every language, that the optional statistics include the type of device (model, not an identifier), how imports, analyses, edits and exports go, and a range of the number of analyses completed on the device; that edit counts stay on the device until sent; and that codes identifying the device are never sent.

#### Scenario: Reading the notice
- **WHEN** a visitor opens the privacy notice in any supported language
- **THEN** it lists these data and states that no code identifying the device is sent

### Requirement: Configuration request disclosed

The privacy notice SHALL describe the app's read of the configuration file and what is processed.

#### Scenario: Reader of the privacy notice
- **WHEN** a visitor opens the privacy notice in any site language
- **THEN** it describes what is sent with the request
