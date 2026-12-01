# Spec Delta

## MODIFIED Requirements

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

## ADDED Requirements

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
