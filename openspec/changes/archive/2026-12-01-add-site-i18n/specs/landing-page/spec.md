# Spec Delta

## MODIFIED Requirements

### Requirement: The page is written in Italian
All visible text, the page title and the meta description SHALL be in the page's language (defined in the `site-localization` capability), and the document SHALL declare that language. The Italian version, at the current URLs, SHALL declare `lang="it"`. Texts quoted in this specification are the Italian version.

#### Scenario: Language declared
- **WHEN** the page is loaded
- **THEN** the `html` element has `lang="it"` and the title and description are in Italian

#### Scenario: Language declared in another language
- **WHEN** the English page `/en/` is loaded
- **THEN** the `html` element has `lang="en-US"` and the title and description are in English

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
