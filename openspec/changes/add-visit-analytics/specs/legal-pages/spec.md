# Spec Delta

## MODIFIED Requirements

### Requirement: The privacy notice describes the website's processing
For the website, the privacy notice SHALL say that the site sets no cookies and no tracking, and that the hosting provider (Cloudflare Pages, by Cloudflare, Inc.) processes visitors' IP addresses and request data in its server logs to deliver and secure the site, with the provider named as recipient and the transfer to the United States and its safeguard stated.

#### Scenario: Website section
- **WHEN** a reviewer reads the website part of the privacy notice
- **THEN** it says there are no cookies and no tracking, names Cloudflare as hosting provider, and explains the server logs and the transfer to the United States

### Requirement: The privacy notice describes the app's processing
For the app, the privacy notice SHALL say that videos and analysis results are processed and stored only on the user's device and are not sent to the controller, and that the app sends usage statistics only with the user's consent. It SHALL say that the notice will be updated before other features that send data (accounts, payments, YouTube upload, automatic updates) are released.

#### Scenario: App section
- **WHEN** a reviewer reads the app part of the privacy notice
- **THEN** it says videos stay on the device, usage statistics are sent only with consent, and the notice will change before other data-sending features ship

### Requirement: The website sets no cookies and loads no third-party resources
The website SHALL NOT set cookies, SHALL NOT store personal data in browser storage, SHALL NOT load tracking pixels or embeds, and SHALL NOT request resources from third-party origins, with one exception: the Cloudflare Web Analytics beacon on the production site (site-analytics). It SHALL therefore show no consent banner.

#### Scenario: First visit
- **WHEN** a visitor loads any page with an empty browser profile
- **THEN** no cookie is set, every request goes to the site's own origin or to Cloudflare Web Analytics, and no consent banner is shown

#### Scenario: Adding a third-party service
- **WHEN** another third-party script, embed or analytics tool is proposed for the site
- **THEN** it requires a change that updates the privacy notice and, if it needs consent, adds a consent mechanism before it loads

## ADDED Requirements

### Requirement: The privacy notice describes the site's visit statistics
The privacy notice SHALL say that the site counts visits and page views with Cloudflare Web Analytics, without cookies, identification or tracking across sites, name Cloudflare as processor, state legitimate interest as lawful basis and the transfer safeguard.

#### Scenario: Visit statistics paragraph
- **WHEN** a reviewer reads the website part of the privacy notice
- **THEN** it explains the Cloudflare Web Analytics statistics, names Cloudflare as processor and states the lawful basis and transfer safeguard

### Requirement: The privacy notice describes the app's usage statistics
The privacy notice SHALL say that the app asks at first launch whether to send anonymous usage statistics and that the choice can be changed from the logo menu. It SHALL list what is sent (app start, screens and time spent, app version, operating system, locale) and never sent (videos, file names, projects, device identifiers), name Aptabase with EU servers as processor, and state consent as lawful basis.

#### Scenario: App statistics paragraph
- **WHEN** a reviewer reads the app part of the privacy notice
- **THEN** it explains the consent question and the logo-menu switch, lists what is and is not sent, names Aptabase and the EU servers, and states consent as lawful basis

