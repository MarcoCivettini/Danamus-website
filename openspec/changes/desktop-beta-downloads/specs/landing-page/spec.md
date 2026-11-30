## MODIFIED Requirements

### Requirement: Calls to action read their targets from one configuration
The hero and final calls to action SHALL take their link targets and labels from a single site configuration. For macOS and Windows they SHALL use the beta download button (recommended system plus the list of versions). A platform without a configured link SHALL show a non-clickable "In arrivo" state instead of a broken link.

#### Scenario: No download link configured
- **WHEN** the configuration has no link for iOS
- **THEN** the iOS call to action reads "In arrivo" and is not a link

#### Scenario: Link configured
- **WHEN** the configuration sets a download link for macOS
- **THEN** the macOS entry of the download button links to that URL

## ADDED Requirements

### Requirement: The page says the app is a beta
The navigation, the hero and the download section SHALL show a "Beta" label, and the hero caption SHALL read "Beta gratuita per Mac e Windows. iPhone in arrivo."

#### Scenario: Hero
- **WHEN** a visitor opens the home page
- **THEN** the hero shows the "Beta" label and the caption "Beta gratuita per Mac e Windows. iPhone in arrivo."
