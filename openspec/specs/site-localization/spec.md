# site-localization Specification

## Purpose

Serves the Danamus website in the visitor's language: ten languages at stable URLs, a first-visit choice based on the browser, a language switcher in the footer and metadata that lets search engines show the right version.

## Requirements

### Requirement: Supported languages and URLs
Every page SHALL exist in Italian, English (US), German, French, Spanish, Portuguese (Brazil), Polish, Japanese, Korean and Simplified Chinese. Italian pages SHALL keep their current URLs; the other languages SHALL use the same page path under the prefixes `/en/`, `/de/`, `/fr/`, `/es/`, `/pt/`, `/pl/`, `/ja/`, `/ko/` and `/zh/`.

#### Scenario: Pricing in German
- **WHEN** a visitor opens `https://danamus.com/de/prezzi/`
- **THEN** the pricing page is shown entirely in German

#### Scenario: Existing Italian link
- **WHEN** a visitor opens `https://danamus.com/privacy/`
- **THEN** the Italian privacy notice is shown, as before this change

### Requirement: Complete translations
Every visible text, title, description and image alternative text SHALL exist in every supported language, and the build SHALL fail when a translation is missing.

#### Scenario: Missing translation
- **WHEN** a new Italian text is added without its English version
- **THEN** the build fails and names the missing text

### Requirement: First visit follows the browser language
On an Italian page, when the visitor has no saved language choice and comes from outside the site, the page SHALL move to the same page in the first supported language among the browser's preferred languages, or in English when none is supported. It SHALL stay in Italian when Italian comes first. Prefixed pages SHALL never redirect on their own.

#### Scenario: Spanish browser on the home page
- **WHEN** a visitor whose browser prefers Spanish opens `https://danamus.com/` for the first time
- **THEN** the Spanish home page `/es/` is shown

#### Scenario: Unsupported language
- **WHEN** a visitor whose browser prefers only Swedish opens `https://danamus.com/prezzi/`
- **THEN** the English pricing page `/en/prezzi/` is shown

#### Scenario: Shared link in another language
- **WHEN** a visitor with an Italian browser opens a link to `/fr/`
- **THEN** the French page is shown and no redirect happens

#### Scenario: Search engine crawler
- **WHEN** an automated crawler loads an Italian page
- **THEN** it is not redirected

### Requirement: Language switcher in the footer
The footer of every page SHALL list the ten languages, each written in its own language (Italiano, English, Deutsch, Français, Español, Português, Polski, 日本語, 한국어, 简体中文), mark the current one, and link each to the same page in that language. The links SHALL work without JavaScript.

#### Scenario: Switch from the footer
- **WHEN** a visitor on `/en/prezzi/` selects "Deutsch" in the footer
- **THEN** `/de/prezzi/` opens

### Requirement: The language choice is remembered
A language chosen in the footer SHALL be kept in the browser and SHALL take precedence over the browser language: opening an Italian page with a saved non-Italian choice moves to that language, and a saved Italian choice disables the automatic move.

#### Scenario: Return visit after choosing Italian
- **WHEN** a visitor with an English browser chose "Italiano" in the footer and later opens `https://danamus.com/`
- **THEN** the Italian home page is shown

#### Scenario: Return visit after choosing French
- **WHEN** a visitor with an Italian browser chose "Français" and later opens `https://danamus.com/`
- **THEN** the French home page `/fr/` is shown

### Requirement: Language metadata
Every page SHALL declare its language on the document and in `og:locale`, have a canonical URL of its own language version, and list all its language versions as `hreflang` alternates, with the Italian page as `x-default`.

#### Scenario: English home metadata
- **WHEN** `/en/` is loaded
- **THEN** the document language is `en-US`, `og:locale` is `en_US`, the canonical URL is `https://danamus.com/en/`, and alternates point to the ten language versions

### Requirement: Prices and dates follow the language
Prices and dates on the site SHALL be formatted for the page language.

#### Scenario: Price in English
- **WHEN** the English pricing page shows the Free plan
- **THEN** the price is written in English format (for example "€0")

### Requirement: The default language version is English for search engines
The `x-default` alternate of every indexed page SHALL point to the English version.

#### Scenario: Unsupported language
- **WHEN** a search engine reads the alternates of a page
- **THEN** `x-default` is the `/en/` URL
